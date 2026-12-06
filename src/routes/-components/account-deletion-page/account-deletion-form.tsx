import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useDeleteAccountMutation } from '#/portals/public/account-deletion/mutations'
import { accountDeletionSchema } from '#/portals/public/account-deletion/schemas'

const fieldClass =
  'mt-2 min-h-11 w-full rounded-lg border border-input bg-background px-3 text-base focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring'

export function AccountDeletionForm() {
  const [ready, setReady] = useState(false)
  const [deleted, setDeleted] = useState(false)
  const [error, setError] = useState<string>()
  const submitting = useRef(false)
  const resultHeading = useRef<HTMLHeadingElement>(null)
  const mutation = useDeleteAccountMutation()

  useEffect(() => setReady(true), [])
  useEffect(() => {
    if (deleted) resultHeading.current?.focus()
  }, [deleted])

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!ready || submitting.current) return

    const form = event.currentTarget
    const fields = new FormData(form)
    const parsed = accountDeletionSchema.safeParse({
      email: String(fields.get('email') ?? '').trim(),
      password: fields.get('password'),
      confirmDeletion: fields.get('confirmDeletion') === 'on',
    })
    if (!parsed.success) {
      const issue = parsed.error.issues[0]
      setError(issue.message)
      const invalidField = form.elements.namedItem(String(issue.path[0]))
      if (invalidField instanceof HTMLElement) invalidField.focus()
      return
    }

    submitting.current = true
    setError(undefined)
    try {
      await mutation.mutateAsync(parsed.data)
      form.reset()
      setDeleted(true)
    } catch (cause) {
      setError(
        cause instanceof Error && cause.name === 'Error'
          ? cause.message
          : 'We could not confirm account deletion. Check your connection and try again.',
      )
    } finally {
      const password = form.elements.namedItem('password')
      if (password instanceof HTMLInputElement) password.value = ''
      submitting.current = false
      mutation.reset()
    }
  }

  if (deleted) {
    return (
      <section className="space-y-4">
        <h1
          ref={resultHeading}
          tabIndex={-1}
          className="text-3xl font-extrabold"
        >
          Account deleted
        </h1>
        <p>
          Your GraceNexa account and personal profile have been deleted. You’ve
          been signed out on all devices.
        </p>
        <a
          href="/"
          className="inline-flex min-h-11 items-center font-semibold text-brand-blue underline"
        >
          Return to GraceNexa
        </a>
      </section>
    )
  }

  return (
    <section>
      <h1 className="text-3xl font-extrabold text-balance sm:text-4xl">
        Delete your GraceNexa account
      </h1>
      <p className="mt-4 leading-7 text-muted-foreground">
        Verify your identity using your GraceNexa email and password. Once you
        confirm, your account and personal profile will be permanently deleted,
        and you’ll be signed out on all devices.
      </p>
      <p className="mt-3 leading-7 text-muted-foreground">
        Church posts, payments, receipts, and church records will be kept. See
        our{' '}
        <a
          className="font-semibold text-brand-blue underline"
          href="/privacy#account-deletion"
        >
          privacy policy
        </a>
        .
      </p>
      <form className="mt-7 space-y-5" method="post" onSubmit={submit}>
        <fieldset className="space-y-5" disabled={!ready || mutation.isPending}>
          <label className="block font-semibold">
            GraceNexa email
            <input
              className={fieldClass}
              autoComplete="username"
              name="email"
              required
              type="email"
            />
          </label>
          <label className="block font-semibold">
            Current password
            <input
              className={fieldClass}
              autoComplete="current-password"
              maxLength={128}
              name="password"
              required
              type="password"
            />
          </label>
          <label className="flex min-h-11 cursor-pointer items-center gap-3">
            <input
              className="size-5 shrink-0 accent-brand-blue"
              name="confirmDeletion"
              required
              type="checkbox"
            />
            <span>I confirm permanent account deletion</span>
          </label>
        </fieldset>
        {error ? (
          <p role="alert" className="text-sm font-semibold text-destructive">
            {error}
          </p>
        ) : null}
        <button
          aria-busy={mutation.isPending}
          className="min-h-11 w-full rounded-lg bg-destructive px-4 py-3 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-destructive disabled:opacity-60"
          disabled={!ready || mutation.isPending}
          type="submit"
        >
          {mutation.isPending
            ? 'Deleting account…'
            : 'Permanently delete account'}
        </button>
      </form>
    </section>
  )
}
