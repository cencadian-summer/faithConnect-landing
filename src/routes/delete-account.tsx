import { createFileRoute } from '@tanstack/react-router'
import { AccountDeletionForm } from './-components/account-deletion-page/account-deletion-form'

export const Route = createFileRoute('/delete-account')({
  component: DeleteAccountPage,
  head: () => ({
    meta: [
      { title: 'Delete your account | GraceNexa' },
      {
        name: 'description',
        content: 'Verify your identity and delete your GraceNexa account.',
      },
    ],
  }),
})

function DeleteAccountPage() {
  return (
    <div className="mx-auto w-full max-w-2xl px-5 pt-32 pb-20 sm:px-8">
      <AccountDeletionForm />
    </div>
  )
}
