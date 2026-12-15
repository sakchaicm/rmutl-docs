import DefaultTheme from 'vitepress/theme'
import type { Theme } from 'vitepress'
import Layout from './Layout.vue'
import ArticleHeader from './components/ArticleHeader.vue'
import './fonts.css'
import './styles.css'

export default {
  extends: DefaultTheme,
  Layout,
  // Placed after an article's title by articleMarkup.ts.
  enhanceApp({ app }) { app.component('ArticleHeader', ArticleHeader) },
} satisfies Theme
