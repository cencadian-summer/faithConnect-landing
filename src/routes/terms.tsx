import { createFileRoute } from '@tanstack/react-router'

import { LegalDocument } from '#/components/legal-document'
import {
  termsDocument,
  termsSections,
} from './-components/terms-page/terms-data'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
  head: () => ({
    meta: [
      { title: `${termsDocument.title} | GraceNexa` },
      {
        name: 'description',
        content:
          'Review the GraceNexa terms for church accounts, events, donations, user content, and acceptable use.',
      },
    ],
  }),
})

function TermsPage() {
  return <LegalDocument {...termsDocument} sections={termsSections} />
}
