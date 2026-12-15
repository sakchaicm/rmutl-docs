<script setup lang="ts">
import { computed, reactive, ref } from 'vue'
import { categories, localizedPath } from '../../../../scripts/catalog.ts'
import type { CatalogEntry, Language } from '../../../../scripts/catalog.ts'
import { audienceName as docAudienceName, audienceNames, typeName as docTypeName } from './docLabels.ts'

// Article cards with an in-page text filter and sort. `facets` adds the category, type and audience
// filters of the all-articles page. Filtering runs in the browser; nothing is sent anywhere.
const props = defineProps<{ entries: CatalogEntry[]; language: Language; facets?: boolean; emptyTitle?: string; filterPlaceholder?: string }>()
const thai = computed(() => props.language === 'th')

const typeName = (type: string) => docTypeName(type, props.language)
const audienceName = (audience: string) => docAudienceName(audience, props.language)
const categoryName = (slug: string) => categories.find(category => category.slug === slug)?.[props.language] ?? slug

const query = ref('')
const sort = ref<'reviewed' | 'id' | 'title'>(props.facets ? 'reviewed' : 'id')
const filtersOpen = ref(false)
type Facet = 'category' | 'type' | 'audience'
const picked = reactive<Record<Facet, string[]>>({ category: [], type: [], audience: [] })
function clear() {
  query.value = ''
  for (const key of Object.keys(picked) as Facet[]) picked[key] = []
}

const groups = computed(() => {
  const present = (values: string[]) => [...new Set(values)].sort()
  const count = (test: (entry: CatalogEntry) => boolean) => props.entries.filter(test).length
  return [
    {
      key: 'category' as const, title: thai.value ? 'หมวดบริการ' : 'Service category',
      options: categories.map(category => ({
        value: category.slug as string, label: category[props.language],
        count: count(entry => entry.category === category.slug),
      })),
    },
    {
      key: 'type' as const, title: thai.value ? 'ประเภทเอกสาร' : 'Document type',
      options: present(props.entries.map(entry => entry.type)).map(type => ({
        value: type, label: typeName(type), count: count(entry => entry.type === type),
      })),
    },
    {
      key: 'audience' as const, title: thai.value ? 'กลุ่มผู้อ่าน' : 'Audience',
      options: Object.keys(audienceNames).filter(audience => props.entries.some(entry => entry.audience.includes(audience)))
        .map(audience => ({
          value: audience, label: audienceName(audience), count: count(entry => entry.audience.includes(audience)),
        })),
    },
  ].filter(group => group.options.length)
})

const visible = computed(() => {
  const text = query.value.trim().toLowerCase()
  const matches = props.entries.filter(entry =>
    (!text || [entry.title, entry.description, entry.id].some(value => value.toLowerCase().includes(text))) &&
    (!picked.category.length || picked.category.includes(entry.category)) &&
    (!picked.type.length || picked.type.includes(entry.type)) &&
    (!picked.audience.length || entry.audience.some(audience => picked.audience.includes(audience))))
  const byId = (a: CatalogEntry, b: CatalogEntry) => a.id < b.id ? -1 : a.id > b.id ? 1 : a.route < b.route ? -1 : 1
  return matches.sort((a, b) => {
    if (sort.value === 'title') return a.title.localeCompare(b.title, props.language) || byId(a, b)
    if (sort.value === 'reviewed' && a.reviewed !== b.reviewed) return (a.reviewed ?? '') > (b.reviewed ?? '') ? -1 : 1
    return byId(a, b)
  })
})

const dateFormat = computed(() => new Intl.DateTimeFormat(thai.value ? 'th-TH' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
}))
const audienceText = (entry: CatalogEntry) => (thai.value ? 'สำหรับ' : 'For ') +
  entry.audience.map(audienceName).join(thai.value ? ' ' : ', ')
</script>

<template>
  <div v-if="entries.length" class="browse" :class="{ 'has-facets': facets }">
    <form v-if="facets" id="browse-filters" class="browse-filters" :class="{ open: filtersOpen }"
      :aria-label="thai ? 'ตัวกรองบทความ' : 'Article filters'" @submit.prevent>
      <div v-for="group in groups" :key="group.key" class="facet" role="group" :aria-labelledby="'facet-' + group.key">
        <div :id="'facet-' + group.key" class="facet-title">{{ group.title }}</div>
        <label v-for="option in group.options" :key="option.value" :class="{ empty: !option.count }">
          <input v-model="picked[group.key]" type="checkbox" :value="option.value">
          <span>{{ option.label }}</span>
          <span class="facet-count">{{ option.count }}</span>
        </label>
      </div>
      <button type="button" class="home-button" @click="clear">{{ thai ? 'ล้างตัวกรอง' : 'Clear filters' }}</button>
    </form>

    <section class="browse-results" :aria-label="thai ? 'รายการบทความ' : 'Articles'">
      <div class="browse-toolbar">
        <div class="browse-search">
          <label class="visually-hidden" for="browse-query">{{ thai ? 'กรองรายการบทความ' : 'Filter the article list' }}</label>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
            stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          <input id="browse-query" v-model="query" type="search" autocomplete="off"
            :placeholder="filterPlaceholder ? filterPlaceholder : facets ? (thai ? 'ค้นหาชื่อบทความหรือรหัสเอกสาร' : 'Search by title or document ID')
              : (thai ? 'กรองบทความในหมวดนี้' : 'Filter articles in this category')">
        </div>
        <button v-if="facets" type="button" class="home-button browse-filter-toggle" aria-controls="browse-filters"
          :aria-expanded="filtersOpen" @click="filtersOpen = !filtersOpen">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
            stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M4 6h16M7 12h10M10 18h4" /></svg>
          {{ thai ? 'ตัวกรอง' : 'Filters' }}
        </button>
        <label class="browse-sort">
          {{ thai ? 'เรียงตาม' : 'Sort by' }}
          <select v-model="sort">
            <option value="reviewed">{{ thai ? 'ทบทวนล่าสุด' : 'Last reviewed' }}</option>
            <option value="id">{{ thai ? 'รหัสเอกสาร' : 'Document ID' }}</option>
            <option value="title">{{ thai ? 'ชื่อบทความ' : 'Title' }}</option>
          </select>
        </label>
      </div>
      <p class="browse-status" role="status">
        {{ thai ? `แสดง ${visible.length} จาก ${entries.length} บทความ` : `Showing ${visible.length} of ${entries.length} articles` }}
      </p>
      <ul v-if="visible.length" class="article-list article-cards">
        <li v-for="entry in visible" :key="entry.route">
          <a :href="entry.route" :hreflang="entry.lang">
            <span class="article-card-tags">
              <span class="doc-tag strong">{{ typeName(entry.type) }}</span>
              <span v-if="facets" class="doc-tag">{{ categoryName(entry.category) }}</span>
            </span>
            <h2 class="article-card-title">
              <span :lang="entry.lang">{{ entry.title }}</span>
              <span v-if="entry.lang !== language" class="article-locale">{{ language === 'en' ? ' (Read in Thai)' : ' (English)' }}</span>
            </h2>
            <p v-if="entry.description" class="article-card-summary" :lang="entry.lang">{{ entry.description }}</p>
            <span class="article-card-meta">
              <span class="doc-id">{{ entry.id }}</span>
              <span>{{ thai ? 'เวอร์ชัน' : 'Version' }} {{ entry.version }}</span>
              <span v-if="entry.reviewed">{{ thai ? 'ทบทวนล่าสุด' : 'Last reviewed' }}
                <time :datetime="entry.reviewed">{{ dateFormat.format(new Date(entry.reviewed)) }}</time></span>
              <span v-if="entry.audience.length">{{ audienceText(entry) }}</span>
            </span>
          </a>
        </li>
      </ul>
      <p v-else class="page-note">{{ thai ? 'ไม่พบบทความที่ตรงกับตัวกรอง' : 'No articles match these filters.' }}</p>
    </section>
  </div>

  <div v-else class="browse-empty">
    <span class="browse-empty-icon" aria-hidden="true">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
        stroke-linejoin="round" focusable="false"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /></svg>
    </span>
    <h2>{{ emptyTitle ? emptyTitle : facets ? (thai ? 'ยังไม่มีบทความเผยแพร่' : 'No articles are published yet')
      : (thai ? 'หมวดนี้ยังไม่มีบทความเผยแพร่' : 'No articles are published in this category yet') }}</h2>
    <p>{{ thai ? 'บทความจะแสดงที่นี่เมื่อผ่านการทบทวนและเผยแพร่แล้ว' : 'Articles appear here once they are reviewed and published.' }}</p>
    <div class="browse-empty-actions">
      <a v-if="!facets" class="home-button primary" :href="localizedPath(language, '/articles/')">{{ thai ? 'ดูบทความทั้งหมด' : 'Browse all articles' }}</a>
      <a class="home-button" :href="localizedPath(language)">{{ thai ? 'กลับหน้าหลัก' : 'Back to home' }}</a>
    </div>
  </div>
</template>
