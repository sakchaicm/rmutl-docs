import { sign } from 'node:crypto'
import { origin } from './catalog.ts'
import type { PublishedArticle } from './publication.ts'

const tokenUrl = 'https://oauth2.googleapis.com/token'
const pathDimension = 'pagePath'
const viewsMetric = 'screenPageViews'

interface ViewsReport {
  dimensionHeaders?: { name?: string }[]
  metricHeaders?: { name?: string }[]
  rows?: { dimensionValues?: { value?: string }[]; metricValues?: { value?: string }[] }[]
  rowCount?: number
  metadata?: {
    dataLossFromOtherRow?: boolean
    dataTruncationReasons?: string[]
    samplingMetadatas?: unknown[]
    subjectToThresholding?: boolean
  }
}

function serviceAccountAssertion(credentials: string) {
  try {
    const { client_email, private_key } = JSON.parse(credentials) as { client_email?: string; private_key?: string }
    if (typeof client_email !== 'string' || !client_email || typeof private_key !== 'string') throw new Error()
    const issuedAt = Math.floor(Date.now() / 1000)
    const header = Buffer.from(JSON.stringify({ alg: 'RS256', typ: 'JWT' })).toString('base64url')
    const claims = Buffer.from(JSON.stringify({
      iss: client_email,
      scope: 'https://www.googleapis.com/auth/analytics.readonly',
      aud: tokenUrl,
      iat: issuedAt,
      exp: issuedAt + 600,
    })).toString('base64url')
    const input = header + '.' + claims
    return input + '.' + sign('RSA-SHA256', Buffer.from(input), private_key).toString('base64url')
  } catch {
    throw new Error('DOCS_GA4_SERVICE_ACCOUNT_JSON must contain a valid Google service account key')
  }
}

async function postJson<T>(request: typeof fetch, url: string, label: string, options: RequestInit) {
  let response: Response
  try {
    response = await request(url, { ...options, method: 'POST', redirect: 'error', signal: AbortSignal.timeout(8000) })
  } catch {
    throw new Error(label + ' request failed')
  }
  if (!response.ok) throw new Error(label + ' returned HTTP ' + response.status)
  // Google responses can contain credentials or request detail. Keep them out of build logs.
  try {
    return await response.json() as T
  } catch {
    throw new Error(label + ' returned invalid JSON')
  }
}

export async function readArticleViews(
  articles: readonly PublishedArticle[],
  env: NodeJS.ProcessEnv = process.env,
  request = fetch,
): Promise<ReadonlyMap<string, number> | undefined> {
  if (env.VERCEL_ENV !== 'production' || articles.length === 0) return
  const propertyId = env.DOCS_GA4_PROPERTY_ID?.trim()
  const credentials = env.DOCS_GA4_SERVICE_ACCOUNT_JSON
  if (!propertyId || !/^[1-9]\d*$/.test(propertyId) || !credentials) {
    throw new Error('Set DOCS_GA4_PROPERTY_ID and DOCS_GA4_SERVICE_ACCOUNT_JSON in the Production build environment')
  }

  const token = await postJson<{ access_token?: string } | null>(request, tokenUrl, 'Google OAuth', {
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: serviceAccountAssertion(credentials),
    }),
  })
  if (typeof token?.access_token !== 'string' || !token.access_token) {
    throw new Error('Google OAuth returned no access token')
  }

  const documentByPath = new Map<string, string>()
  const viewsByDocument = new Map<string, number>()
  for (const { route, metadata } of articles) {
    viewsByDocument.set(metadata.doc_id, 0)
    for (const path of [route, route + '/', route + '.html']) documentByPath.set(path, metadata.doc_id)
  }

  const reportUrl = 'https://analyticsdata.googleapis.com/v1beta/properties/' + propertyId + ':runReport'
  const report = await postJson<ViewsReport | null>(request, reportUrl, 'GA4 runReport', {
    headers: { Authorization: 'Bearer ' + token.access_token, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      dateRanges: [{ startDate: '2020-01-01', endDate: 'today' }],
      dimensions: [{ name: pathDimension }],
      metrics: [{ name: viewsMetric }],
      limit: String(documentByPath.size),
      dimensionFilter: {
        andGroup: {
          expressions: [
            { filter: { fieldName: 'hostName', stringFilter: { matchType: 'EXACT', value: new URL(origin).hostname } } },
            { filter: { fieldName: pathDimension, inListFilter: { values: [...documentByPath.keys()], caseSensitive: true } } },
          ],
        },
      },
    }),
  })
  if (report?.dimensionHeaders?.[0]?.name !== pathDimension || report.metricHeaders?.[0]?.name !== viewsMetric) {
    throw new Error('GA4 returned an unexpected views report')
  }
  const rows = report.rows ?? []
  const metadata = report.metadata
  if ((report.rowCount ?? 0) !== rows.length || metadata?.dataLossFromOtherRow || metadata?.dataTruncationReasons?.length ||
      metadata?.samplingMetadatas?.length || metadata?.subjectToThresholding) {
    throw new Error('GA4 did not return a complete article views report')
  }

  for (const row of rows) {
    const path = row.dimensionValues?.[0]?.value ?? ''
    const docId = documentByPath.get(path)
    const count = row.metricValues?.[0]?.value
    const views = typeof count === 'string' && /^\d+$/.test(count) ? Number(count) : NaN
    if (!docId || !Number.isSafeInteger(views)) throw new Error('GA4 returned an invalid article views row')
    const total = (viewsByDocument.get(docId) ?? 0) + views
    if (!Number.isSafeInteger(total)) throw new Error('GA4 views total exceeds the supported range')
    viewsByDocument.set(docId, total)
    documentByPath.delete(path)
  }
  return viewsByDocument
}
