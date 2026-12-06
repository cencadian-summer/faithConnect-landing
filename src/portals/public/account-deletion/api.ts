import { env } from '#/lib/env'
import {
  accountDeletionSchema,
  deletionResultSchema,
  signInResultSchema,
} from './schemas'
import type { AccountDeletionInput } from './schemas'

const errors: Record<string, string> = {
  INVALID_CREDENTIALS: 'The email or password is incorrect.',
  INVALID_EMAIL_OR_PASSWORD: 'The email or password is incorrect.',
  EMAIL_NOT_VERIFIED:
    'Finish verifying your GraceNexa account before deleting it.',
  SOLE_CHURCH_OWNER:
    'Assign another active owner to each church you solely own before deleting your account.',
}

async function request(path: string, body: object, token?: string) {
  const response = await fetch(
    new URL('/api/v1/auth/' + path, env.VITE_GRACENEXA_API_URL),
    {
      method: 'POST',
      credentials: 'omit',
      cache: 'no-store',
      redirect: 'error',
      signal: AbortSignal.timeout(15_000),
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
      body: JSON.stringify(body),
    },
  )
  const result: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const code =
      result &&
      typeof result === 'object' &&
      'code' in result &&
      typeof result.code === 'string'
        ? result.code
        : ''
    if (response.status === 429)
      throw new Error('Too many attempts. Wait a minute and try again.')
    throw new Error(
      errors[code] ||
        'We could not confirm account deletion. Please try again.',
    )
  }
  return result
}

export async function deleteAccount(input: AccountDeletionInput) {
  const { email, password, confirmDeletion } =
    accountDeletionSchema.parse(input)
  const { token } = signInResultSchema.parse(
    await request('sign-in/email', { email, password, rememberMe: false }),
  )
  try {
    deletionResultSchema.parse(
      await request('delete-account', { password, confirmDeletion }, token),
    )
  } catch (error) {
    await request('sign-out', {}, token).catch(() => undefined)
    throw error
  }
}
