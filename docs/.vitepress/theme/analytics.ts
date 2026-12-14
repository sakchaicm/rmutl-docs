// GA4 opt-in per design/08-analytics.md: nothing loads before consent, page views are sent
// manually once per route, and locations carry no query string or fragment.
declare const __DOCS_GA_ID__: string | undefined
declare global {
  interface Window { dataLayer?: unknown[] }
}

export const measurementId = typeof __DOCS_GA_ID__ === 'string' ? __DOCS_GA_ID__ : ''
export type Consent = 'granted' | 'denied'
export interface PageParams {
  locale: 'th' | 'en'
  doc_id?: string
  doc_category?: string
  content_version?: string
}

const storageKey = 'rmutl-docs-analytics-consent'
let loaded = false
let previous = ''

export function canonicalLocation(href: string) {
  const url = new URL(href)
  return url.origin + url.pathname
}

// Same-site referrers keep their path; other sites are reduced to their origin.
export function sanitizeReferrer(referrer: string, origin: string) {
  if (!referrer) return ''
  try {
    const url = new URL(referrer)
    return url.origin === origin ? url.origin + url.pathname : url.origin
  } catch {
    return ''
  }
}

export function readConsent(): Consent | null {
  try {
    const value = localStorage.getItem(storageKey)
    return value === 'granted' || value === 'denied' ? value : null
  } catch {
    return null
  }
}

function saveConsent(value: Consent) {
  try { localStorage.setItem(storageKey, value) } catch { /* storage blocked: choice lasts for this page only */ }
}

function gtag(..._args: unknown[]) {
  // gtag.js reads the Arguments object, not an array.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments)
}

function disableFlag(disabled: boolean) {
  (window as unknown as Record<string, boolean>)['ga-disable-' + measurementId] = disabled
}

export function grant() {
  saveConsent('granted')
  if (!measurementId) return
  disableFlag(false)
  if (loaded) {
    gtag('consent', 'update', { analytics_storage: 'granted' })
    return
  }
  loaded = true
  gtag('consent', 'default', {
    analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied',
  })
  gtag('js', new Date())
  gtag('config', measurementId, {
    send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false,
  })
  const script = document.createElement('script')
  script.async = true
  script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId)
  document.head.append(script)
}

export function deny() {
  saveConsent('denied')
  if (!measurementId || !loaded) return
  gtag('consent', 'update', { analytics_storage: 'denied' })
  disableFlag(true)
  // Remove GA cookies on this host and its parent domains.
  const parts = location.hostname.split('.')
  const domains = ['', ...parts.map((_, index) => parts.slice(index).join('.')).filter(domain => domain.includes('.'))]
  for (const name of document.cookie.split(';').map(cookie => cookie.split('=')[0].trim())) {
    if (name !== '_ga' && !name.startsWith('_ga_')) continue
    for (const domain of domains) {
      document.cookie = name + '=; Max-Age=0; path=/' + (domain ? '; domain=' + domain : '')
    }
  }
}

export function pageView(params: PageParams) {
  if (!measurementId || !loaded || readConsent() !== 'granted') return
  const location = canonicalLocation(window.location.href)
  const referrer = previous || sanitizeReferrer(document.referrer, window.location.origin)
  previous = location
  gtag('set', { page_location: location, page_referrer: referrer })
  gtag('event', 'page_view', { page_title: document.title, ...params })
}
