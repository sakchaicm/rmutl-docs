<script setup lang="ts">
import { computed, nextTick, onMounted, ref, watch } from 'vue'
import { useData, useRoute } from 'vitepress'
import { deny, grant, measurementId, pageView, readConsent } from './analytics.ts'
import type { PageParams } from './analytics.ts'

const { frontmatter } = useData()
const route = useRoute()
const open = ref(false)
const ready = ref(false)
const thai = computed(() => !route.path.startsWith('/en/'))

const copy = {
  th: {
    label: 'การใช้คุกกี้วิเคราะห์',
    body: 'เว็บไซต์นี้ใช้ Google Analytics เก็บสถิติการเข้าชมเพื่อปรับปรุงคู่มือ ไม่เก็บคำค้นหาหรือข้อมูลที่ระบุตัวตน และจะเริ่มเก็บเมื่อคุณยอมรับเท่านั้น',
    accept: 'ยอมรับ',
    decline: 'ไม่ยอมรับ',
    settings: 'ตั้งค่าคุกกี้วิเคราะห์',
  },
  en: {
    label: 'Analytics cookies',
    body: 'This site uses Google Analytics to count visits so we can improve the guides. It collects no search terms or identifying data, and starts only if you accept.',
    accept: 'Accept',
    decline: 'Decline',
    settings: 'Analytics cookie settings',
  },
} as const
const text = computed(() => copy[thai.value ? 'th' : 'en'])

function params(): PageParams {
  const article = frontmatter.value.article
  return {
    locale: thai.value ? 'th' : 'en',
    ...(article ? { doc_id: article.id, doc_category: article.category, content_version: article.version } : {}),
  }
}

function choose(accepted: boolean) {
  open.value = false
  if (accepted) {
    grant()
    pageView(params())
  } else {
    deny()
  }
}

onMounted(() => {
  if (!measurementId) return
  ready.value = true
  const consent = readConsent()
  if (consent === 'granted') {
    grant()
    pageView(params())
  } else if (consent === null) {
    open.value = true
  }
})

// Anchor jumps keep the same path, so they never send an extra page view.
watch(() => route.path, () => nextTick(() => pageView(params())))
</script>

<template>
  <section v-if="ready && open" class="consent" role="region" :aria-label="text.label">
    <p>{{ text.body }}</p>
    <div class="consent-actions">
      <button type="button" class="home-button" @click="choose(false)">{{ text.decline }}</button>
      <button type="button" class="home-button primary" @click="choose(true)">{{ text.accept }}</button>
    </div>
  </section>
  <div v-if="ready" class="consent-settings">
    <button type="button" @click="open = true">{{ text.settings }}</button>
  </div>
</template>

<style scoped>
.consent {
  position: fixed; inset-inline: 1rem; bottom: 1rem; z-index: 60;
  display: flex; flex-wrap: wrap; align-items: center; gap: 1rem;
  max-width: 48rem; margin-inline: auto; padding: 1rem 1.25rem;
  border: 1px solid var(--vp-c-divider); border-radius: .75rem;
  background: var(--vp-c-bg); box-shadow: var(--vp-shadow-3);
}
.consent p { flex: 1 1 20rem; margin: 0; font-size: .875rem; line-height: 1.5rem; color: var(--vp-c-text-1); }
.consent-actions { display: flex; gap: .5rem; }
.consent-actions .home-button { cursor: pointer; }
.consent-settings { padding: .75rem 1.5rem 1.25rem; text-align: center; }
.consent-settings button {
  font-size: .75rem; line-height: 1.5rem; color: var(--vp-c-text-2);
  text-decoration: underline; text-underline-offset: .2em; cursor: pointer;
}
.consent-settings button:hover { color: var(--vp-c-brand-1); }
</style>
