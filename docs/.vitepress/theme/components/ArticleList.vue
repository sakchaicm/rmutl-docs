<script setup lang="ts">
import { computed } from 'vue'
import type { CatalogEntry, Language } from '../../../../scripts/catalog.ts'
import DocIcon from './DocIcon.vue'

const props = defineProps<{ entries: CatalogEntry[]; language: Language; summaries?: boolean; dates?: boolean }>()
const dateFormat = computed(() => new Intl.DateTimeFormat(props.language === 'th' ? 'th-TH' : 'en-GB', {
  dateStyle: 'medium', timeZone: 'UTC',
}))
</script>

<template>
  <ul v-if="entries.length" class="article-list">
    <li v-for="entry in entries" :key="entry.route">
      <a :href="entry.route" :hreflang="entry.lang">
        <span class="article-list-title">
          <span :lang="entry.lang">{{ entry.title }}</span>
          <span v-if="entry.lang !== language" class="article-locale">{{ language === 'en' ? ' (Read in Thai)' : ' (English)' }}</span>
        </span>
        <span v-if="summaries && entry.description" class="article-list-detail" :lang="entry.lang">{{ entry.description }}</span>
        <time v-if="dates && entry.reviewed" class="article-list-detail" :datetime="entry.reviewed">
          {{ dateFormat.format(new Date(entry.reviewed)) }}
        </time>
        <DocIcon name="arrow" />
      </a>
    </li>
  </ul>
  <p v-else class="page-note">{{ language === 'th' ? 'ยังไม่มีบทความเผยแพร่' : 'No articles are published here yet.' }}</p>
</template>
