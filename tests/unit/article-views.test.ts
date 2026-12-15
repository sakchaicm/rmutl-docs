import { generateKeyPairSync, verify } from 'node:crypto'
import { expect, it, vi } from 'vitest'
import { readArticleViews } from '../../scripts/article-views.ts'
import { readMarkdown } from '../../scripts/metadata.ts'
import { article } from '../fixtures/publication.ts'

const id = 'DOCS-ACC-KB-901'
const unreadId = 'DOCS-ACC-KB-902'

function published(route: string, overrides: Record<string, unknown> = {}) {
  return { route, metadata: readMarkdown(article(overrides), 'fixture.md').metadata, body: '' }
}

const articles = [
  published('/account/sample-fixture'),
  published('/en/account/sample-fixture', { lang: 'en', translated_from_version: '1.0.0' }),
  published('/account/unread', { doc_id: unreadId, slug: 'unread' }),
]

const { privateKey, publicKey } = generateKeyPairSync('rsa', { modulusLength: 2048 })
const email = 'analytics-reader@example.invalid'
const env = {
  VERCEL_ENV: 'production',
  DOCS_GA4_PROPERTY_ID: '123456',
  DOCS_GA4_SERVICE_ACCOUNT_JSON: JSON.stringify({
    client_email: email,
    private_key: privateKey.export({ format: 'pem', type: 'pkcs8' }),
  }),
}
const tokenResponse = () => Response.json({ access_token: 'fixture-token' })
const reportHeaders = {
  dimensionHeaders: [{ name: 'pagePath' }],
  metricHeaders: [{ name: 'screenPageViews' }],
}

it('reads production views from GA4 and combines both locales by document ID', async () => {
  const request = vi.fn<typeof fetch>()
    .mockImplementationOnce(async (url, options) => {
      expect(url).toBe('https://oauth2.googleapis.com/token')
      const body = options?.body as URLSearchParams
      expect(body.get('grant_type')).toBe('urn:ietf:params:oauth:grant-type:jwt-bearer')
      const [header, claims, signature] = body.get('assertion')!.split('.')
      expect(JSON.parse(Buffer.from(claims, 'base64url').toString('utf8'))).toMatchObject({
        iss: email,
        scope: 'https://www.googleapis.com/auth/analytics.readonly',
        aud: url,
      })
      expect(verify('RSA-SHA256', Buffer.from(header + '.' + claims), publicKey, Buffer.from(signature, 'base64url'))).toBe(true)
      return tokenResponse()
    })
    .mockImplementationOnce(async (url, options) => {
      expect(url).toBe('https://analyticsdata.googleapis.com/v1beta/properties/123456:runReport')
      expect(options?.headers).toMatchObject({ Authorization: 'Bearer fixture-token' })
      expect(JSON.parse(options?.body as string)).toMatchObject({
        dimensions: [{ name: 'pagePath' }],
        metrics: [{ name: 'screenPageViews' }],
        dimensionFilter: {
          andGroup: {
            expressions: [
              { filter: { fieldName: 'hostName', stringFilter: { matchType: 'EXACT', value: 'docs.rmutl.ac.th' } } },
              { filter: { fieldName: 'pagePath', inListFilter: { values: [
                '/account/sample-fixture', '/account/sample-fixture/', '/account/sample-fixture.html',
                '/en/account/sample-fixture', '/en/account/sample-fixture/', '/en/account/sample-fixture.html',
                '/account/unread', '/account/unread/', '/account/unread.html',
              ] } } },
            ],
          },
        },
      })
      return Response.json({
        ...reportHeaders,
        rowCount: 3,
        rows: [
          { dimensionValues: [{ value: '/account/sample-fixture' }], metricValues: [{ value: '20' }] },
          { dimensionValues: [{ value: '/en/account/sample-fixture/' }], metricValues: [{ value: '3' }] },
          { dimensionValues: [{ value: '/account/sample-fixture.html' }], metricValues: [{ value: '1' }] },
        ],
      })
    })

  expect(await readArticleViews(articles, env, request)).toEqual(new Map([[id, 24], [unreadId, 0]]))
  expect(request).toHaveBeenCalledTimes(2)
})

it('does not fetch analytics in preview or use a measurement ID as a property ID', async () => {
  const request = vi.fn<typeof fetch>()
  expect(await readArticleViews(articles, { ...env, VERCEL_ENV: 'preview' }, request)).toBeUndefined()
  await expect(readArticleViews(articles, { ...env, DOCS_GA4_PROPERTY_ID: 'G-FIXTURE' }, request)).rejects.toThrow('DOCS_GA4_PROPERTY_ID')
  expect(request).not.toHaveBeenCalled()
})

it('withholds counts when a report omits rows or is subject to thresholds', async () => {
  for (const report of [
    { ...reportHeaders, rowCount: 1 },
    { ...reportHeaders, metadata: { subjectToThresholding: true } },
  ]) {
    const request = vi.fn<typeof fetch>()
      .mockResolvedValueOnce(tokenResponse())
      .mockResolvedValueOnce(Response.json(report))
    await expect(readArticleViews(articles, env, request)).rejects.toThrow('complete article views report')
  }
})
