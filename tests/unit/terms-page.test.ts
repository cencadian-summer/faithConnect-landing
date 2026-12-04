import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'

import { LegalDocument } from '../../src/components/legal-document'
import {
  privacyDocument,
  privacySections,
} from '../../src/routes/-components/privacy-page/privacy-data'
import {
  termsDocument,
  termsSections,
} from '../../src/routes/-components/terms-page/terms-data'

describe('GraceNexa legal documents', () => {
  it('renders the terms with the privacy and contact links', () => {
    const html = renderToStaticMarkup(
      createElement(LegalDocument, {
        ...termsDocument,
        sections: termsSections,
      }),
    )

    expect(html).toContain('Terms of Service</h1>')
    expect(html).toContain('Events and Volunteer Activities</h2>')
    expect(html).toContain('Donations and Paid Services</h2>')
    expect(html).toContain('href="/privacy"')
    expect(html).toContain('href="mailto:admin@cencadian.ca"')
  })

  it('renders the privacy disclosures and links to the account deletion section', () => {
    const html = renderToStaticMarkup(
      createElement(LegalDocument, {
        ...privacyDocument,
        sections: privacySections,
      }),
    )

    expect(html).toContain('Privacy Policy</h1>')
    expect(html).toContain('Google Analytics')
    expect(html).toContain('Firebase Analytics')
    expect(html).toContain('Google Tag Manager')
    expect(html).toContain('href="#account-deletion"')
    expect(html).toContain('id="account-deletion"')
    expect(html).toContain(
      'href="mailto:admin@cencadian.ca?subject=GraceNexa%20account%20deletion"',
    )
  })
})
