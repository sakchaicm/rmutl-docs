import { expect, it } from 'vitest'
import { shellRoutes } from '../../scripts/catalog.ts'
import { readMarkdown } from '../../scripts/metadata.ts'
import { robots, sitemap } from '../../scripts/stage.ts'
import { article } from '../fixtures/publication.ts'

function published(overrides: Record<string, unknown>, route: string) {
  return { metadata: readMarkdown(article(overrides), 'fixture.md').metadata, route, body: '' }
}

it('lists every shell page and published article once', () => {
  const xml = sitemap([published({}, '/account/sample-fixture')])
  const locations = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  expect(locations).toHaveLength(shellRoutes.length + 1)
  expect(new Set(locations).size).toBe(locations.length)
  expect(locations).toContain('https://docs.rmutl.ac.th/en/support/')
  expect(xml).toContain('<lastmod>2026-12-04</lastmod>')
})

it('links Thai and English versions only when both exist', () => {
  const thaiOnly = sitemap([published({}, '/account/sample-fixture')])
  expect(thaiOnly).not.toContain('href="https://docs.rmutl.ac.th/en/account/sample-fixture"')
  const pair = sitemap([
    published({}, '/account/sample-fixture'),
    published({ lang: 'en', translated_from_version: '1.0.0' }, '/en/account/sample-fixture'),
  ])
  expect(pair.match(/hreflang="en" href="https:\/\/docs\.rmutl\.ac\.th\/en\/account\/sample-fixture"/g)).toHaveLength(2)
})

it('points crawlers at the sitemap', () => {
  expect(robots()).toBe('User-agent: *\nAllow: /\n\nSitemap: https://docs.rmutl.ac.th/sitemap.xml\n')
})
