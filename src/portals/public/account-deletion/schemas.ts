import { z } from 'zod'

export const accountDeletionSchema = z.object({
  email: z.email('Enter the email address for your GraceNexa account.'),
  password: z
    .string()
    .min(1, 'Enter your current password.')
    .max(128, 'Enter a password of 128 characters or fewer.'),
  confirmDeletion: z.literal(
    true,
    'Confirm that you want to delete your account.',
  ),
})

export type AccountDeletionInput = z.infer<typeof accountDeletionSchema>

export const signInResultSchema = z.object({ token: z.string().min(1) })
export const deletionResultSchema = z.object({ status: z.literal(true) })
