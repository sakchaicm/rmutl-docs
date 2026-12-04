<script setup lang="ts">
import { computed } from 'vue'
import { useData } from 'vitepress'
import DefaultTheme from 'vitepress/theme'
import { categories, localizedPath } from '../../../scripts/catalog.ts'
import type { Language } from '../../../scripts/catalog.ts'

const { frontmatter } = useData()
const language = computed<Language>(() => frontmatter.value.catalogLanguage ?? frontmatter.value.article?.lang ?? 'th')
const thai = computed(() => language.value === 'th')
const article = computed(() => frontmatter.value.article)
const articleCategory = computed(() => categories.find(category => category.slug === article.value?.category))
</script>

<template>
  <DefaultTheme.Layout>
    <template v-if="frontmatter.layout === 'home'" #home-hero-before>
      <main class="catalog">
        <header class="catalog-intro">
          <h1>{{ frontmatter.title }}</h1>
          <p>{{ thai ? 'มหาวิทยาลัยเทคโนโลยีราชมงคลล้านนา' : 'Rajamangala University of Technology Lanna' }}</p>
        </header>
        <h2>{{ thai ? 'หมวดบริการ' : 'Service categories' }}</h2>
        <ul class="categories">
          <li v-for="category in categories" :key="category.slug">
            <a :href="localizedPath(language, '/' + category.slug + '/')">
              {{ category[language] }} <span aria-hidden="true">→</span>
            </a>
          </li>
        </ul>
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
  </DefaultTheme.Layout>
</template>
