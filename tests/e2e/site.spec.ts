import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { privateMarkers } from '../fixtures/publication.ts'

test('localized homepages include metadata, structured data and a share image', async ({ page, request }) => {
  const origin = 'https://docs.rmutl.ac.th'
  const universityId = 'https://www.rmutl.ac.th/#organization'
  const aritId = 'https://arit.rmutl.ac.th/#organization'
  const homepages = [
    { route: '/', lang: 'th', locale: 'th_TH', title: 'RMUTL Docs - ศูนย์กลางคู่มือและคลังความรู้ มทร.ล้านนา' },
    { route: '/en/', lang: 'en', locale: 'en_US', title: 'RMUTL Docs - Documentation and Knowledge Base' },
  ]
  for (const { route, lang, locale, title } of homepages) {
    const expectedImage = '/images/og-image-' + lang + '.jpg'
    const html = await request.get(route)
    expect(html.headers()['x-robots-tag']).toBe('noindex, nofollow')
    const head = (await html.text()).split('</head>')[0]
    expect(head).toContain('<meta name="robots" content="noindex, nofollow">')
    const structuredData = [...head.matchAll(/<script type="application\/ld\+json">([^<]*)<\/script>/g)]
    expect(structuredData).toHaveLength(1)
    expect(JSON.parse(structuredData[0][1])).toMatchObject({
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'CollegeOrUniversity', '@id': universityId },
        { '@type': 'Organization', '@id': aritId, parentOrganization: { '@id': universityId } },
        {
          '@type': 'WebSite',
          '@id': origin + '/#website',
          url: origin + '/',
          inLanguage: ['th-TH', 'en-US'],
          publisher: { '@id': aritId },
        },
      ],
    })
    await page.goto(route)
    await expect(page).toHaveTitle(title)
    await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', origin + route)
    await expect(page.locator('head link[hreflang="th"]')).toHaveAttribute('href', origin + '/')
    await expect(page.locator('head link[hreflang="en"]')).toHaveAttribute('href', origin + '/en/')
    await expect(page.locator('head link[hreflang="x-default"]')).toHaveAttribute('href', origin + '/')
    await expect(page.locator('head meta[property="og:locale"]')).toHaveAttribute('content', locale)
    await expect(page.locator('head meta[property="og:image"]')).toHaveAttribute('content', origin + expectedImage)
    await expect(page.locator('head meta[name="twitter:image"]')).toHaveAttribute('content', origin + expectedImage)
    expect((await request.get(expectedImage)).headers()['content-type']).toBe('image/jpeg')
    const dimensions = await page.evaluate(async path => {
      const image = new Image()
      image.src = path
      await image.decode()
      return [image.naturalWidth, image.naturalHeight]
    }, expectedImage)
    expect(dimensions).toEqual([1200, 630])
  }

  await page.locator('.home-actions a[href="/en/systems/"]').click()
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', origin + '/en/systems/')
  await expect(page.locator('head meta[property="og:image"]')).toHaveCount(0)
  await expect(page.locator('head script[type="application/ld+json"]')).toHaveCount(0)

  await page.goto('/network/thai-only')
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', origin + '/network/thai-only')
  await expect(page.locator('head link[hreflang]')).toHaveCount(0)
  await expect(page.locator('head meta[name="keywords"]')).toHaveCount(0)
})

test('Thai and English category navigation and translated article', async ({ page, request }) => {
  const english = await request.get('/en/account/sample-fixture')
  expect(await english.text()).toContain('<meta name="keywords" content="Lotus Guide, Help &amp; Support">')
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'th-TH')
  await expect(page.locator('.categories a')).toHaveCount(12)
  await page.locator('.categories a[href="/account/"]').click()
  await expect(page).toHaveURL(/\/account\/$/)
  await page.locator('main').getByRole('link', { name: 'บทความสังเคราะห์ดอกบัว' }).click()
  await expect(page.locator('head meta[name="keywords"]')).toHaveAttribute('content', 'คู่มือดอกบัว, ดอกบัว')
  await expect(page.locator('.VPSidebar')).toContainText('บทความสังเคราะห์ดอกบัว')
  await expect(page.locator('main blockquote')).toContainText('[!NOTE] ข้อความตัวอย่าง')
  await expect.poll(() => page.getByRole('img', { name: 'จุดสังเคราะห์' })
    .evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1)
  await expect(page.locator('.article-details')).toContainText('DOCS-ACC-KB-901')
  await expect(page.locator('.article-details').getByText('1,234 ครั้ง', { exact: true })).toBeVisible()
  await page.locator('.article-details').getByRole('link', { name: 'English' }).click()
  await expect(page.locator('head meta[name="keywords"]')).toHaveAttribute('content', 'Lotus Guide, Help & Support')
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
  await expect(page.locator('h1')).toContainText('Synthetic English lotus guide')
  await expect(page.locator('.article-details').getByText('1,234', { exact: true })).toBeVisible()
})

test('local search and public indexes use published fixtures', async ({ page, request }) => {
  await page.goto('/')
  const search = page.locator('#local-search').getByRole('button')
  await search.focus()
  await page.keyboard.press('Enter')
  await expect(page.locator('#localsearch-input')).toBeFocused()
  await page.locator('#localsearch-input').fill('lotusguide')
  await expect(page.locator('#localsearch-list')).toContainText('คู่มือดอกบัว')
  await page.keyboard.press('Escape')
  await expect(page.locator('#localsearch-input')).toHaveCount(0)
  await page.goto('/en/')
  await page.locator('#local-search').getByRole('button').click()
  await page.locator('#localsearch-input').fill('lotusguide')
  await expect(page.locator('#localsearch-list')).toContainText('Lotus reference')
  await expect(page.locator('#localsearch-list')).not.toContainText('คู่มือดอกบัว')
  const knowledge = await (await request.get('/knowledge-index.json')).json()
  expect(knowledge.documents.map((entry: { url: string }) => entry.url)).toEqual([
    'https://docs.rmutl.ac.th/account/sample-fixture',
    'https://docs.rmutl.ac.th/en/account/sample-fixture',
    'https://docs.rmutl.ac.th/network/thai-only',
    'https://docs.rmutl.ac.th/systems/system-fixture',
  ])
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/account/sample-fixture</loc>')
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/</loc>')
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/en/network/</loc>')
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/en/faq/</loc>')
  expect(sitemap).toContain('<lastmod>2026-12-04</lastmod>')
  expect(sitemap).toContain('hreflang="en" href="https://docs.rmutl.ac.th/en/account/sample-fixture"')
  expect(sitemap).not.toContain('restricted-fixture')
  expect(sitemap).not.toContain('draft-fixture')
  const robots = await request.get('/robots.txt')
  expect(robots.headers()['content-type']).toContain('text/plain')
  expect(await robots.text()).toContain('Sitemap: https://docs.rmutl.ac.th/sitemap.xml')
  for (const marker of privateMarkers) {
    expect(sitemap).not.toContain(marker)
    expect(JSON.stringify(knowledge)).not.toContain(marker)
  }
  expect((await request.get('/media/dot.png')).status()).toBe(200)
  expect((await request.get('/media/orphan.png')).status()).toBe(404)
  expect((await request.get('/account/restricted-fixture')).status()).toBe(404)
})

test('catalog, FAQ, support, developer index and 404 routes work in both languages', async ({ page }) => {
  for (const locale of ['', '/en']) {
    await page.goto(locale + '/articles/')
    await expect(page.locator('main .article-list a')).toHaveCount(locale ? 1 : 3)
    for (const marker of privateMarkers) await expect(page.locator('main')).not.toContainText(marker)
    await page.goto(locale + '/support/')
    await expect(page.locator('main').getByRole('link', { name: 'RMUTL Help Desk' }))
      .toHaveAttribute('href', 'https://help.rmutl.ac.th/')
    await page.locator('main a[href="' + locale + '/faq/"]').click()
    await expect(page).toHaveURL(new RegExp(locale + '/faq/$'))
    await expect(page.locator('main details[open]')).toHaveCount(0)
    const summary = page.locator('main summary').first()
    await summary.focus()
    await page.keyboard.press('Enter')
    await expect(page.locator('main details[open] a')).toHaveAttribute('href', locale + '/articles/')
    await page.goto(locale + '/developer/')
    await expect(page.locator('main a[href="/knowledge-index.json"]')).toBeVisible()
    const response = await page.goto(locale + '/page-that-does-not-exist')
    expect(response?.status()).toBe(404)
    await expect(page.locator('main h1')).toHaveText(locale ? 'Page not found' : 'ไม่พบหน้าที่ต้องการ')
    await expect(page.locator('main a').first()).toHaveAttribute('href', locale + '/')
  }
})

test('category and all-articles pages browse, filter and report empty categories', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/articles/')
  const cards = page.locator('main .article-list a')
  await expect(cards).toHaveCount(3)
  await expect(cards.first()).toContainText('DOCS-ACC-KB-901')
  await expect(cards.first()).toContainText('บทความความรู้')
  await page.getByRole('group', { name: 'หมวดบริการ' }).getByLabel('เครือข่ายและอินเทอร์เน็ต').check()
  await expect(cards).toHaveCount(1)
  await expect(page.getByRole('status')).toHaveText('แสดง 1 จาก 3 บทความ')
  await page.getByRole('button', { name: 'ล้างตัวกรอง' }).click()
  await page.getByLabel('กรองรายการบทความ').fill('no-such-article')
  await expect(cards).toHaveCount(0)
  await expect(page.locator('main')).toContainText('ไม่พบบทความที่ตรงกับตัวกรอง')

  await page.goto('/account/')
  await expect(page.locator('.browse-nav a[aria-current="page"]')).toHaveText('บัญชีและตัวตน1')
  await expect(page.locator('.browse-nav a').first()).toHaveAttribute('href', '/articles/')
  await expect(page.locator('main .article-list a')).toHaveCount(1)
  await page.goto('/software/')
  await expect(page.locator('.browse-empty')).toContainText('หมวดนี้ยังไม่มีบทความเผยแพร่')
  await page.setViewportSize({ width: 390, height: 850 })
  await page.goto('/articles/')
  await expect(page.locator('#browse-filters')).toBeHidden()
  await page.getByRole('button', { name: 'ตัวกรอง', exact: true }).click()
  await expect(page.locator('#browse-filters')).toBeVisible()
})

test('system subcategory groups approved articles and preserves article routes', async ({ page, request }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/systems/')
  const group = page.locator('main .catalog-subcategories a')
  await expect(group).toHaveText('e-Profile1 บทความ')
  await expect(page.locator('.browse-nav a[aria-current="page"]')).toHaveText('ระบบสารสนเทศ1')
  await group.click()
  await expect(page).toHaveURL(/\/systems\/e-profile\/$/)
  await expect(page.locator('main h1')).toHaveText('e-Profile')
  await expect(page.locator('.breadcrumb a[href="/systems/"]')).toBeVisible()
  await expect(page.locator('head link[rel="canonical"]')).toHaveAttribute('href', 'https://docs.rmutl.ac.th/systems/e-profile/')
  await page.locator('main .article-list a').click()
  await expect(page).toHaveURL(/\/systems\/system-fixture$/)
  await expect(page.locator('.VPSidebar a[href="/systems/e-profile/"]')).toBeVisible()
  await expect(page.locator('.breadcrumb a[href="/systems/e-profile/"]')).toBeVisible()
  await page.reload()
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}')
  expect(data.itemListElement.map((item: { name: string }) => item.name)).toEqual(['หน้าหลัก', 'ระบบสารสนเทศ', 'e-Profile', 'คู่มือระบบตัวอย่าง'])
  await page.getByRole('link', { name: 'ไปยังหมวดภาษาอังกฤษ' }).click()
  await expect(page).toHaveURL(/\/en\/systems\/e-profile\/$/)
  await expect(page.locator('main .article-list a')).toContainText('Read in Thai')
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/systems/e-profile/</loc>')
  expect(sitemap).toContain('<loc>https://docs.rmutl.ac.th/en/systems/e-profile/</loc>')
  const index = await (await request.get('/knowledge-index.json')).json()
  expect(index.documents.find((entry: { doc_id: string }) => entry.doc_id === 'DOCS-SYS-HT-903')).toMatchObject({ category: 'systems', subcategory: 'e-profile' })
  await page.setViewportSize({ width: 320, height: 850 })
  for (const path of ['/systems/', '/en/systems/e-profile/']) {
    await page.goto(path)
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    expect((await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()).violations).toEqual([])
  }
})

test('article page shows its tags, summary bar, support banner and document box', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/account/sample-fixture')
  await expect(page.locator('.article-tags')).toHaveText('บทความความรู้บุคคลทั่วไป')
  const header = page.locator('.vp-doc h1 + .article-header')
  await expect(header.locator('.article-lead')).toHaveText('ข้อมูลสังเคราะห์สำหรับทดสอบเท่านั้น')
  await expect(header).toContainText('DOCS-ACC-KB-901')
  await expect(header.getByRole('link', { name: 'English' })).toHaveAttribute('href', '/en/account/sample-fixture')
  await expect(header.getByRole('button', { name: 'พิมพ์' })).toBeVisible()
  await expect(page.locator('.VPDocFooter .home-help a')).toHaveAttribute('href', 'https://help.rmutl.ac.th/')
  await expect(page.locator('.article-details')).toContainText('ทบทวนครั้งถัดไป')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
  await page.goto('/network/thai-only')
  await expect(page.locator('.article-header a')).toHaveCount(0)
  await expect(page.locator('.article-details').getByText('0 ครั้ง', { exact: true })).toBeVisible()
})

test('getting-started guide is reachable from the hero and exists in both languages', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/')
  await page.locator('.home-actions a').first().click()
  await expect(page).toHaveURL(/\/getting-started\/$/)
  await expect(page.locator('.vp-doc h1')).toHaveText(/^เริ่มต้นใช้งาน/)
  await expect(page.locator('.breadcrumb [aria-current="page"]')).toHaveText('เริ่มต้นใช้งาน')
  await expect(page.locator('.VPSidebar a[href="/articles/"]')).toBeVisible()
  await expect(page.locator('.VPDocAsideOutline')).toContainText('ค้นหาเอกสาร')
  await expect(page.locator('.vp-doc a[href="/account/"]')).toHaveText('บัญชีและตัวตน')
  await expect(page.locator('.vp-doc blockquote.doc-tip')).toHaveCount(2)
  await expect(page.locator('.VPNavBarTranslations .menu a').first()).toHaveAttribute('href', '/en/getting-started/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
  await page.goto('/en/getting-started/')
  await expect(page.locator('.vp-doc h1')).toHaveText(/^Getting started/)
  await expect(page.locator('.vp-doc a[href="/en/network/"]')).toHaveText('Network & Internet')
  await page.setViewportSize({ width: 320, height: 850 })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('Knowledge Base page lists explanatory articles apart from guides', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/')
  await page.locator('.VPNavBarMenu a[href="/knowledge/"]').click()
  await expect(page.locator('main h1')).toHaveText('คลังความรู้')
  await expect(page.locator('.kb-kind')).toHaveCount(4)
  const cards = page.locator('main .article-list a')
  await expect(cards).toHaveCount(2)
  await expect(page.locator('.kb-kind').first()).toContainText('2 บทความ')
  await page.getByRole('button', { name: /การแก้ปัญหา/ }).click()
  await expect(cards).toHaveCount(0)
  await expect(page.locator('.browse-empty')).toContainText('ยังไม่มีบทความประเภทนี้')
  await page.getByRole('button', { name: /การแก้ปัญหา/ }).click()
  await expect(cards).toHaveCount(2)
  await expect(page.locator('.kb-compare a')).toHaveAttribute('href', '/articles/')
  await expect(page.locator('.kb-topics a')).toHaveCount(12)
  await page.locator('.kb-hero .home-search').click()
  await expect(page.locator('#localsearch-input')).toBeFocused()
  await page.keyboard.press('Escape')
  for (const scheme of ['light', 'dark'] as const) {
    await page.emulateMedia({ colorScheme: scheme })
    await page.reload()
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations).toEqual([])
  }
  await page.setViewportSize({ width: 320, height: 850 })
  await page.goto('/en/knowledge/')
  await expect(page.locator('main h1')).toHaveText('Knowledge Base')
  await expect(page.locator('main .article-list a')).toHaveCount(1)
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('Thai-only article offers the English category without a fictitious translation', async ({ page }) => {
  await page.goto('/network/thai-only')
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(0)
  await page.getByRole('link', { name: 'ไปยังหมวดภาษาอังกฤษ' }).click()
  await expect(page).toHaveURL(/\/en\/network\/$/)
  await page.getByRole('link', { name: /Read in Thai/ }).click()
  await expect(page).toHaveURL(/\/network\/thai-only$/)
})

test('Thai and English homepages show the same copyright and fit tested viewports', async ({ page }) => {
  for (const path of ['/', '/en/']) {
    await page.goto(path)
    const copyright = page.locator('footer .copyright')
    await expect(page.locator('.home-actions a')).toHaveCount(3)
    await expect(page.locator('.shortcuts a')).toHaveCount(4)
    await expect(page.locator('.categories a')).toHaveCount(12)
    await expect(copyright).toHaveText('© 2027 RMUTL Docs, All right reserved. V.1.0.0')
    for (const width of [320, 768, 1440]) {
      await page.setViewportSize({ width, height: 850 })
      await expect(copyright).toBeVisible()
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
      if (path === '/en/') {
        const phraseRects = await page.locator('.home-hero h1').evaluate(async heading => {
          await document.fonts.ready
          const title = heading.firstChild as Text
          const phrase = 'Knowledge Base'
          const start = title.data.replaceAll('\u00a0', ' ').indexOf(phrase)
          const range = document.createRange()
          range.setStart(title, start)
          range.setEnd(title, start + phrase.length)
          return range.getClientRects().length
        })
        expect(phraseRects).toBe(1)
      }
    }
    await expect(page.locator('.home-hero-art')).toBeVisible()
  }
})

test('Thai homepage passes automated WCAG AA checks', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 850 })
  await page.goto('/')
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
  const darkResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(darkResults.violations).toEqual([])
})

test('catalog pages retain readable mobile layout and accessible controls', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 })
  await page.emulateMedia({ colorScheme: 'dark' })
  for (const path of ['/articles/', '/account/', '/en/faq/', '/support/', '/en/developer/']) {
    await page.goto(path)
    await expect(page.locator('main h1')).toBeVisible()
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
    const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
    expect(results.violations).toEqual([])
  }
})

test('local and preview builds load no analytics and show no consent banner', async ({ page }) => {
  const analytics: string[] = []
  page.on('request', request => {
    if (/google-analytics\.com|googletagmanager\.com/.test(request.url())) analytics.push(request.url())
  })
  await page.goto('/')
  await page.goto('/account/sample-fixture')
  await expect(page.locator('.consent')).toHaveCount(0)
  await expect(page.getByRole('button', { name: 'ตั้งค่าคุกกี้วิเคราะห์' })).toHaveCount(0)
  expect(analytics).toEqual([])
})

test('language menu opens the same page in the other language', async ({ page }) => {
  const menuLink = () => page.locator('.VPNavBarTranslations .menu a').first()
  for (const [path, target] of [
    ['/', '/en/'],
    ['/account/', '/en/account/'],
    ['/en/network/', '/network/'],
    ['/account/sample-fixture', '/en/account/sample-fixture'],
    ['/en/account/sample-fixture', '/account/sample-fixture'],
    ['/network/thai-only', '/en/network/'],
  ]) {
    await page.goto(path)
    await expect(menuLink()).toHaveAttribute('href', target)
  }
})

test('hero search opens Local Search and articles carry breadcrumb data', async ({ page }) => {
  await page.goto('/')
  await page.locator('.home-search').click()
  await expect(page.locator('#localsearch-input')).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(page.locator('#localsearch-input')).toHaveCount(0)

  await page.goto('/account/sample-fixture')
  const data = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? '{}')
  expect(data['@type']).toBe('BreadcrumbList')
  expect(data.itemListElement.map((item: { name: string }) => item.name))
    .toEqual(['หน้าหลัก', 'บัญชีและตัวตน', (await page.title()).replace(/ \| RMUTL Docs$/, '')])
})
