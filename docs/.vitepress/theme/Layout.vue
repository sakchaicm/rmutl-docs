<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import AnalyticsConsent from './AnalyticsConsent.vue'
import { categories, localizedPath } from '../../../scripts/catalog.ts'
import type { Category, Language } from '../../../scripts/catalog.ts'

const { frontmatter, theme } = useData()
const language = computed<Language>(() => frontmatter.value.catalogLanguage ?? frontmatter.value.article?.lang ?? 'th')
const thai = computed(() => language.value === 'th')
const article = computed(() => frontmatter.value.article)
const articleCategory = computed(() => categories.find(category => category.slug === article.value?.category))

const homeText = {
  th: {
    lead: 'รวมคู่มือการใช้งานระบบสารสนเทศ บริการดิจิทัล และองค์ความรู้ของมหาวิทยาลัยไว้ในที่เดียว ค้นหาง่าย เข้าถึงสะดวก พร้อมเรียนรู้ได้ทุกเวลา',
    start: 'เริ่มต้นใช้งาน',
    systems: 'ดูระบบทั้งหมด',
    support: 'ความช่วยเหลือ',
    shortcuts: 'ทางลัด',
    open: 'ดูคู่มือ',
    categories: 'คู่มือตามหมวดบริการ',
    articles: 'บทความ',
    helpTitle: 'ไม่พบคำตอบที่ต้องการ?',
    helpBody: 'ดูช่องทางแจ้งปัญหาและขอคู่มือเพิ่มเติมได้ในหมวดความช่วยเหลือและการสนับสนุน',
    helpAction: 'ไปที่หมวดความช่วยเหลือ',
  },
  en: {
    lead: 'Guides for the university’s information systems and digital services, in one place and ready to search.',
    start: 'Get started',
    systems: 'All systems',
    support: 'Help',
    shortcuts: 'Shortcuts',
    open: 'View guides',
    categories: 'Guides by service category',
    articles: 'articles',
    helpTitle: 'Can’t find the answer?',
    helpBody: 'See how to report a problem or request a new guide in Help & Support.',
    helpAction: 'Go to Help & Support',
  },
} as const
const text = computed(() => homeText[language.value])

// One card per design slot; every card points at a category that exists in the catalog.
const shortcuts: { slug: Category; icon: string; th: string; en: string }[] = [
  {
    slug: 'account', icon: 'user',
    th: 'บัญชีผู้ใช้ การเข้าสู่ระบบ และการยืนยันตัวตน',
    en: 'User accounts, sign-in and identity',
  },
  {
    slug: 'network', icon: 'network',
    th: 'การเชื่อมต่อเครือข่ายและอินเทอร์เน็ตของมหาวิทยาลัย',
    en: 'Connecting to the university network and internet',
  },
  {
    slug: 'systems', icon: 'grid',
    th: 'คู่มือระบบสารสนเทศของมหาวิทยาลัย',
    en: 'Guides for university information systems',
  },
  {
    slug: 'support', icon: 'help',
    th: 'ช่องทางขอความช่วยเหลือและการสนับสนุน',
    en: 'Where to get help and support',
  },
]
const shortcutCards = computed(() => shortcuts.map(shortcut => ({
  ...shortcut,
  title: categories.find(category => category.slug === shortcut.slug)![language.value],
  description: shortcut[language.value],
  link: localizedPath(language.value, '/' + shortcut.slug + '/'),
})))

// The sidebar group of a category holds its overview link plus one link per published article.
function articleCount(slug: Category) {
  const sidebar = theme.value.sidebar as Record<string, { items?: unknown[] }[]> | undefined
  const group = sidebar?.[localizedPath(language.value, '/' + slug + '/')]?.[0]
  return Math.max((group?.items?.length ?? 1) - 1, 0)
}
</script>

<template>
  <DefaultTheme.Layout>
    <template #nav-bar-title-before>
      <!-- Site mark (design option C); decorative because the title text names the site. -->
      <svg class="brand-mark" viewBox="0 0 64 64" width="32" height="32" aria-hidden="true" focusable="false">
        <path class="brand-mark-page" d="M14 0H44L64 20V50a14 14 0 0 1-14 14H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z" />
        <path class="brand-mark-fold" d="M44 0V14a6 6 0 0 0 6 6H64Z" />
        <path class="brand-mark-letter" fill-rule="evenodd" d="M17 20H33a10 10 0 0 1 3.6 19.3L44 50H35l-6.3-10H25V50H17ZM25 27v6h7.5a3 3 0 0 0 0-6Z" />
      </svg>
    </template>
    <template v-if="frontmatter.layout === 'home'" #home-hero-before>
      <main class="catalog">
        <header class="home-hero">
          <p class="home-brand">RMUTL Docs</p>
          <h1>{{ frontmatter.title }}</h1>
          <div class="home-rule" aria-hidden="true"></div>
          <p class="home-lead">{{ text.lead }}</p>
          <div class="home-actions">
            <a class="home-button primary" href="#categories">{{ text.start }}</a>
            <a class="home-button" :href="localizedPath(language, '/systems/')">{{ text.systems }}</a>
            <a class="home-button" :href="localizedPath(language, '/support/')">{{ text.support }}</a>
          </div>
        </header>

        <ul class="shortcuts" :aria-label="text.shortcuts">
          <li v-for="card in shortcutCards" :key="card.slug">
            <a :href="card.link">
              <span class="shortcut-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                  <template v-if="card.icon === 'user'"><circle cx="12" cy="8" r="3.5" /><path d="M5 20a7 7 0 0 1 14 0" /></template>
                  <template v-else-if="card.icon === 'network'"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></template>
                  <template v-else-if="card.icon === 'grid'"><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></template>
                  <template v-else><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7" /><path d="M12 17h.01" /></template>
                </svg>
              </span>
              <h2>{{ card.title }}</h2>
              <p>{{ card.description }}</p>
              <span class="shortcut-more">{{ text.open }} <span aria-hidden="true">→</span></span>
            </a>
          </li>
        </ul>

        <section class="home-section" aria-labelledby="categories">
          <h2 id="categories">{{ text.categories }}</h2>
          <ul class="categories">
            <li v-for="category in categories" :key="category.slug">
              <a :href="localizedPath(language, '/' + category.slug + '/')">
                <h3>{{ category[language] }}</h3>
                <span class="category-count">{{ articleCount(category.slug) }} {{ text.articles }}</span>
              </a>
            </li>
          </ul>
        </section>

        <aside class="home-help" aria-labelledby="home-help-title">
          <div>
            <h2 id="home-help-title">{{ text.helpTitle }}</h2>
            <p>{{ text.helpBody }}</p>
          </div>
          <a class="home-button" :href="localizedPath(language, '/support/')">{{ text.helpAction }}</a>
        </aside>
      </main>
    </template>
    <template #doc-before>
      <nav v-if="article && articleCategory" class="breadcrumb" :aria-label="thai ? 'ตำแหน่งในเว็บไซต์' : 'Breadcrumb'">
        <a :href="localizedPath(language)">{{ thai ? 'หน้าหลัก' : 'Home' }}</a>
        <span aria-hidden="true"> / </span>
        <a :href="localizedPath(language, '/' + article.category + '/')">{{ articleCategory[language] }}</a>
      </nav>
    </template>
    <template v-if="article" #doc-after>
      <aside class="article-details" :aria-label="thai ? 'ข้อมูลเอกสาร' : 'Document information'">
        <dl>
          <div><dt>{{ thai ? 'รหัสเอกสาร' : 'Document ID' }}</dt><dd>{{ article.id }}</dd></div>
          <div><dt>{{ thai ? 'เวอร์ชัน' : 'Version' }}</dt><dd>{{ article.version }}</dd></div>
          <div><dt>{{ thai ? 'ทบทวนล่าสุด' : 'Last reviewed' }}</dt><dd><time :datetime="article.reviewed">{{ article.reviewed }}</time></dd></div>
        </dl>
        <a :href="article.alternate" :hreflang="thai ? 'en' : 'th'">
          {{ thai ? (article.hasTranslation ? 'English' : 'ไปยังหมวดภาษาอังกฤษ') : 'ไทย' }}
        </a>
      </aside>
    </template>
    <template #layout-bottom>
      <AnalyticsConsent />
    </template>
  </DefaultTheme.Layout>
</template>
