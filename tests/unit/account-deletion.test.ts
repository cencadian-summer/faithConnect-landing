import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import { accountDeletionSchema } from '../../src/portals/public/account-deletion/schemas'
import { privacySections } from '../../src/routes/-components/privacy-page/privacy-data'

describe('public account deletion', () => {
  it('requires a valid account email, current password, and explicit confirmation', () => {
    const valid = {
      email: 'member@example.com',
      password: 'password',
      confirmDeletion: true,
    }
    expect(accountDeletionSchema.safeParse(valid).success).toBe(true)
    expect(
      accountDeletionSchema.safeParse({ ...valid, email: 'member' }).success,
    ).toBe(false)
    expect(
      accountDeletionSchema.safeParse({ ...valid, password: '' }).success,
    ).toBe(false)
    expect(
      accountDeletionSchema.safeParse({ ...valid, confirmDeletion: false })
        .success,
    ).toBe(false)
  })

  it('links from the public privacy policy to the deletion form', () => {
    const section = privacySections.find(({ id }) => id === 'account-deletion')
    const markup = renderToStaticMarkup(section?.body)
    expect(markup).toContain('href="/delete-account"')
    expect(markup).not.toContain('mailto:')
  })
})
