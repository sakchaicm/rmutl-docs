<script setup lang="ts">
import { localizedPath } from '../../../../scripts/catalog.ts'
import type { Language } from '../../../../scripts/catalog.ts'

type Crumb = { title: string; route: string }
defineProps<{ language: Language; parent?: Crumb; subcategory?: Crumb; current?: string }>()
</script>

<template>
  <nav class="breadcrumb" :aria-label="language === 'th' ? 'ตำแหน่งในเว็บไซต์' : 'Breadcrumb'">
    <a :href="localizedPath(language)">{{ language === 'th' ? 'หน้าหลัก' : 'Home' }}</a>
    <template v-if="parent">
      <span aria-hidden="true"> / </span>
      <a :href="parent.route">{{ parent.title }}</a>
    </template>
    <template v-if="subcategory">
      <span aria-hidden="true"> / </span>
      <a :href="subcategory.route">{{ subcategory.title }}</a>
    </template>
    <template v-if="current">
      <span aria-hidden="true"> / </span>
      <span aria-current="page">{{ current }}</span>
    </template>
  </nav>
</template>
