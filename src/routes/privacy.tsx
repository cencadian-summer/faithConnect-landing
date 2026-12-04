import { createFileRoute } from '@tanstack/react-router'

import { LegalDocument } from '#/components/legal-document'
import {
  privacyDocument,
  privacySections,
} from './-components/privacy-page/privacy-data'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
  head: () => ({
    meta: [
      { title: `${privacyDocument.title} | GraceNexa` },
      {
        name: 'description',
        content:
          'Learn how GraceNexa handles personal information and how to request access, correction, or account deletion.',
      },
    ],
  }),
})

function PrivacyPage() {
  return <LegalDocument {...privacyDocument} sections={privacySections} />
}
