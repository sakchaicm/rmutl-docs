import AxeBuilder from '@axe-core/playwright'
import { expect, test } from '@playwright/test'
import { privateMarkers } from '../fixtures/publication.ts'

test('Thai and English category navigation and translated article', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('html')).toHaveAttribute('lang', 'th-TH')
  await expect(page.locator('.categories a')).toHaveCount(12)
  await page.locator('.categories a[href="/account/"]').click()
  await expect(page).toHaveURL(/\/account\/$/)
  await page.locator('main').getByRole('link', { name: 'บทความสังเคราะห์ดอกบัว' }).click()
  await expect(page.locator('.VPSidebar')).toContainText('บทความสังเคราะห์ดอกบัว')
  await expect(page.locator('main blockquote')).toContainText('[!NOTE] ข้อความตัวอย่าง')
  await expect.poll(() => page.getByRole('img', { name: 'จุดสังเคราะห์' })
    .evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(1)
  await expect(page.locator('.article-details')).toContainText('DOCS-ACC-KB-901')
  await page.locator('.article-details').getByRole('link', { name: 'English' }).click()
  await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
  await expect(page.locator('h1')).toContainText('Synthetic English lotus guide')
})

test('local search and public indexes use signed fixtures', async ({ page, request }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'ค้นหา' }).click()
  await page.locator('#localsearch-input').fill('lotusguide')
  await expect(page.locator('#localsearch-list')).toContainText('คู่มือดอกบัว')
  await page.goto('/en/')
  await page.getByRole('button', { name: 'Search' }).click()
  await page.locator('#localsearch-input').fill('lotusguide')
  await expect(page.locator('#localsearch-list')).toContainText('Lotus reference')
  await expect(page.locator('#localsearch-list')).not.toContainText('คู่มือดอกบัว')
  const knowledge = await (await request.get('/knowledge-index.json')).json()
  expect(knowledge.documents.map((entry: { url: string }) => entry.url)).toEqual([
    'https://docs.rmutl.ac.th/account/sample-fixture',
    'https://docs.rmutl.ac.th/en/account/sample-fixture',
    'https://docs.rmutl.ac.th/network/thai-only',
  ])
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/account/sample-fixture</loc>')
  expect(sitemap).not.toContain('restricted-fixture')
  for (const marker of privateMarkers) {
    expect(sitemap).not.toContain(marker)
    expect(JSON.stringify(knowledge)).not.toContain(marker)
  }
  expect((await request.get('/media/dot.png')).status()).toBe(200)
  expect((await request.get('/media/orphan.png')).status()).toBe(404)
  expect((await request.get('/account/restricted-fixture')).status()).toBe(404)
})

test('Thai-only article offers the English category without a fictitious translation', async ({ page }) => {
  await page.goto('/network/thai-only')
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(0)
  await page.getByRole('link', { name: 'ไปยังหมวดภาษาอังกฤษ' }).click()
  await expect(page).toHaveURL(/\/en\/network\/$/)
  await page.getByRole('link', { name: /Read in Thai/ }).click()
  await expect(page).toHaveURL(/\/network\/thai-only$/)
})

test('Thai homepage fits tested viewports and passes automated WCAG AA checks', async ({ page }) => {
  for (const width of [320, 768, 1440]) {
    await page.setViewportSize({ width, height: 850 })
    await page.goto('/')
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width)
  }
  const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(results.violations).toEqual([])
  await page.emulateMedia({ colorScheme: 'dark' })
  await page.reload()
  await expect(page.locator('html')).toHaveClass(/dark/)
  const darkResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze()
  expect(darkResults.violations).toEqual([])
})
