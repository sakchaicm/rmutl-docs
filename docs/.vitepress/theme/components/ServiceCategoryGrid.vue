<script setup lang="ts">
import { categories, localizedPath } from '../../../../scripts/catalog.ts'
import type { Category, Language } from '../../../../scripts/catalog.ts'

defineProps<{ language: Language; countArticles: (category: Category) => number }>()
</script>

<template>
  <section class="home-section" aria-labelledby="categories">
    <h2 id="categories">{{ language === 'th' ? 'คู่มือตามหมวดบริการ' : 'Guides by service category' }}</h2>
    <ul class="categories">
      <li v-for="category in categories" :key="category.slug">
        <a :href="localizedPath(language, '/' + category.slug + '/')">
          <h3>{{ category[language] }}</h3>
          <span class="category-count">{{ countArticles(category.slug) }} {{ language === 'th' ? 'บทความ' : countArticles(category.slug) === 1 ? 'article' : 'articles' }}</span>
        </a>
      </li>
    </ul>
  </section>
</template>
