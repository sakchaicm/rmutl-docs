import { expect, it } from 'vitest'
import { canonicalLocation, measurementId, sanitizeReferrer } from '../../docs/.vitepress/theme/analytics.ts'

it('is disabled when the build does not define a measurement ID', () => {
  expect(measurementId).toBe('')
})

it('strips query strings and fragments from page locations', () => {
  expect(canonicalLocation('https://docs.rmutl.ac.th/account/reset?email=a%40b.c#step-2'))
    .toBe('https://docs.rmutl.ac.th/account/reset')
})

it('keeps same-site referrer paths and reduces other sites to their origin', () => {
  const origin = 'https://docs.rmutl.ac.th'
  expect(sanitizeReferrer('https://docs.rmutl.ac.th/network/?q=vpn#top', origin)).toBe('https://docs.rmutl.ac.th/network/')
  expect(sanitizeReferrer('https://www.google.com/search?q=rmutl+vpn', origin)).toBe('https://www.google.com')
  expect(sanitizeReferrer('', origin)).toBe('')
  expect(sanitizeReferrer('not a url', origin)).toBe('')
})
