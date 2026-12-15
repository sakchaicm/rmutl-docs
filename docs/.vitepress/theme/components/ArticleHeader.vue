<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'

// Rendered right after an article's title (inserted by articleMarkup.ts): summary, key facts and page actions.
const { frontmatter } = useData()
const article = computed(() => frontmatter.value.article as {
  id: string; lang: 'th' | 'en'; version: string; reviewed: string | null; alternate: string; hasTranslation: boolean
} | undefined)
const thai = computed(() => article.value?.lang !== 'en')
const dateFormat = computed(() => new Intl.DateTimeFormat(thai.value ? 'th-TH' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
}))
function print() {
  window.print()
}
</script>

<template>
  <div v-if="article" class="article-header">
    <p v-if="frontmatter.description" class="article-lead">{{ frontmatter.description }}</p>
    <div class="article-bar">
      <dl class="doc-facts">
        <div><dt>{{ thai ? 'รหัสเอกสาร' : 'Document ID' }}</dt><dd class="doc-id">{{ article.id }}</dd></div>
        <div><dt>{{ thai ? 'เวอร์ชัน' : 'Version' }}</dt><dd class="doc-id">{{ article.version }}</dd></div>
        <div v-if="article.reviewed">
          <dt>{{ thai ? 'ทบทวนล่าสุด' : 'Last reviewed' }}</dt>
          <dd><time :datetime="article.reviewed">{{ dateFormat.format(new Date(article.reviewed)) }}</time></dd>
        </div>
      </dl>
      <div class="article-bar-actions">
        <a v-if="article.hasTranslation" class="home-button" :href="article.alternate" :hreflang="thai ? 'en' : 'th'"
          :lang="thai ? 'en' : 'th'">{{ thai ? 'English' : 'ไทย' }}</a>
        <button type="button" class="home-button" @click="print">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M7 8V4h10v4M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><rect x="7" y="14" width="10" height="6" rx="1" /></svg>
          {{ thai ? 'พิมพ์' : 'Print' }}
        </button>
      </div>
    </div>
  </div>
</template>
