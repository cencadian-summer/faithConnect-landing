import { describe, expect, it } from 'vitest'

import {
  contactFaqs,
  contactOptions,
} from '../../src/routes/-components/contact-page/contact-data'

describe('contact page company information', () => {
  it('provides contact paths for sales, support, and partnerships', () => {
    expect(contactOptions.map((option) => option.title)).toEqual([
      'Talk to sales',
      'Product support',
      'Partnerships',
    ])
  })

  it('uses the same GraceNexa inbox for every contact path', () => {
    contactOptions.forEach((option) => {
      expect(option.email).toBe('admin@cencadian.ca')
    })
  })

  it('provides guidance for common company inquiries', () => {
    expect(contactFaqs).toHaveLength(4)
    contactFaqs.forEach((item) => {
      expect(item.question.length).toBeGreaterThan(10)
      expect(item.answer.length).toBeGreaterThan(40)
    })
  })
})
