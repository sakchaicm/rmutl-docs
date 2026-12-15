<script setup lang="ts">
import { computed, ref } from 'vue'
import { categories, knowledgeTypes, localizedPath } from '../../../../scripts/catalog.ts'
import type { CatalogEntry, Language } from '../../../../scripts/catalog.ts'
import ArticleBrowser from './ArticleBrowser.vue'
import DocBreadcrumb from './DocBreadcrumb.vue'
import FaqAccordion from './FaqAccordion.vue'
import SupportBanner from './SupportBanner.vue'
import { typeName } from './docLabels.ts'

// Knowledge Base landing page (design canvas: คลังความรู้). Lists the explanatory document types
// (knowledgeTypes) apart from the step-by-step guides; `faq` feeds the short question list.
const props = defineProps<{ title: string; language: Language; entries: CatalogEntry[]; faq: CatalogEntry[] }>()
const thai = computed(() => props.language === 'th')

const notes: Record<typeof knowledgeTypes[number], Record<Language, string>> = {
  KB: { th: 'อธิบายแนวคิดและข้อมูลพื้นฐานของบริการ', en: 'Concepts and background on a service' },
  FAQ: { th: 'คำตอบสั้นของคำถามที่ถูกถามบ่อย', en: 'Short answers to common questions' },
  TS: { th: 'อาการ สาเหตุ และวิธีแก้', en: 'Symptoms, causes and fixes' },
  REF: { th: 'ข้อกำหนด ค่าที่ใช้ตั้ง และรายการอ้างอิง', en: 'Requirements, settings and reference lists' },
}
const picked = ref<string | null>(null)
const kinds = computed(() => knowledgeTypes.map(type => ({
  type, title: typeName(type, props.language), note: notes[type][props.language],
  count: props.entries.filter(entry => entry.type === type).length,
})))
const shown = computed(() => picked.value ? props.entries.filter(entry => entry.type === picked.value) : props.entries)
const listTitle = computed(() => picked.value
  ? typeName(picked.value, props.language)
  : thai.value ? 'บทความในคลังความรู้' : 'Knowledge Base articles')
const emptyTitle = computed(() => picked.value
  ? (thai.value ? 'ยังไม่มีบทความประเภทนี้' : 'No articles of this type yet')
  : (thai.value ? 'คลังความรู้ยังไม่มีบทความเผยแพร่' : 'No Knowledge Base articles are published yet'))

// Opens the same Local Search dialog as the navigation bar; the query never leaves the page.
function openSearch() {
  document.querySelector<HTMLButtonElement>('#local-search button')?.click()
}
</script>

<template>
  <main class="knowledge-page">
    <header class="kb-hero">
      <div class="kb-wrap kb-hero-inner">
        <div class="kb-hero-text">
          <DocBreadcrumb :language="language" :current="title" />
          <p class="kb-eyebrow" lang="en">KNOWLEDGE BASE</p>
          <h1>{{ title }}</h1>
          <p class="page-lead">
            {{ thai
              ? 'คำอธิบาย คำตอบ และวิธีแก้ปัญหาที่ใช้ได้กับหลายระบบ อ่านเพื่อเข้าใจหรือหาคำตอบ โดยไม่ต้องทำตามทีละขั้น'
              : 'Explanations, answers and fixes that apply across systems. Read to understand or to find an answer, without following step-by-step instructions.' }}
          </p>
          <button type="button" class="home-search" aria-haspopup="dialog" @click="openSearch">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
              stroke-linecap="round" aria-hidden="true" focusable="false"><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
            <span>{{ thai ? 'ค้นหาคำตอบ เช่น 2FA คืออะไร' : 'Search for an answer, e.g. what is 2FA' }}</span>
          </button>
        </div>
        <aside class="kb-compare" aria-labelledby="kb-compare-title">
          <h2 id="kb-compare-title">{{ thai ? 'ต่างจากคู่มืออย่างไร' : 'How it differs from guides' }}</h2>
          <dl>
            <div>
              <dt class="kb-self">{{ thai ? 'คลังความรู้' : 'Knowledge Base' }}</dt>
              <dd>{{ thai ? 'อธิบายแนวคิด ตอบคำถาม และแก้ปัญหา' : 'Explains concepts, answers questions and solves problems' }}</dd>
            </div>
            <div>
              <dt>{{ thai ? 'คู่มือ' : 'Guides' }}</dt>
              <dd>{{ thai ? 'ขั้นตอนใช้งานระบบทีละขั้น' : 'Step-by-step instructions for using a system' }}</dd>
            </div>
          </dl>
          <a :href="localizedPath(language, '/articles/')">{{ thai ? 'ไปที่บทความทั้งหมด' : 'Go to all articles' }} <span aria-hidden="true">→</span></a>
        </aside>
      </div>
    </header>

    <div class="kb-wrap">
      <section class="kb-section" aria-labelledby="kb-kinds-title">
        <h2 id="kb-kinds-title">{{ thai ? 'เลือกตามประเภท' : 'Browse by type' }}</h2>
        <ul class="kb-kinds">
          <li v-for="kind in kinds" :key="kind.type">
            <button type="button" class="kb-kind" :aria-pressed="picked === kind.type"
              @click="picked = picked === kind.type ? null : kind.type">
              <span class="shortcut-icon" aria-hidden="true">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
                  stroke-linecap="round" stroke-linejoin="round" focusable="false">
                  <template v-if="kind.type === 'KB'"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z" /><path d="M4 21a2 2 0 0 1 2-2h13" /></template>
                  <template v-else-if="kind.type === 'FAQ'"><circle cx="12" cy="12" r="9" /><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.7" /><path d="M12 17h.01" /></template>
                  <template v-else-if="kind.type === 'TS'"><path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5L15 12l-2.500-.5-.5-2.500z" /></template>
                  <template v-else><path d="M9 6h11M9 12h11M9 18h11" /><path d="M4.500 6h.01M4.500 12h.01M4.500 18h.01" /></template>
                </svg>
              </span>
              <span class="kb-kind-title">{{ kind.title }}</span>
              <span class="kb-kind-note">{{ kind.note }}</span>
              <span class="kb-kind-count">{{ kind.count }} {{ thai ? 'บทความ' : 'articles' }}</span>
            </button>
          </li>
        </ul>
      </section>

      <div class="kb-columns">
        <section class="kb-latest" aria-labelledby="kb-list-title">
          <h2 id="kb-list-title">{{ listTitle }}</h2>
          <ArticleBrowser :entries="shown" :language="language" :empty-title="emptyTitle"
            :filter-placeholder="thai ? 'กรองบทความในคลังความรู้' : 'Filter Knowledge Base articles'" />
        </section>
        <section class="kb-faq" aria-labelledby="kb-faq-title">
          <h2 id="kb-faq-title">{{ thai ? 'คำถามที่พบบ่อย' : 'Frequently asked questions' }}</h2>
          <FaqAccordion :language="language" :entries="faq" />
          <p class="catalog-link"><a :href="localizedPath(language, '/faq/')">{{ thai ? 'ดูคำถามทั้งหมด' : 'See all questions' }}</a></p>
        </section>
      </div>

      <section class="kb-section kb-topics" aria-labelledby="kb-topics-title">
        <h2 id="kb-topics-title">{{ thai ? 'ดูตามหมวดบริการ' : 'Browse by service category' }}</h2>
        <ul>
          <li v-for="category in categories" :key="category.slug">
            <a :href="localizedPath(language, '/' + category.slug + '/')">{{ category[language] }}</a>
          </li>
        </ul>
      </section>

      <SupportBanner :language="language" direct />
    </div>
  </main>
</template>
