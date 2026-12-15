# Component library สำหรับ RMUTL Docs

สถานะ PROPOSED · 2026-12-15 · ต่อยอดรายการ component ใน [06-ui-ux.md](06-ui-ux.md)

เอกสารนี้ประเมินรายการ component 23 ตัวที่เสนอ เทียบกับโครงสร้างจริงของโปรเจกต์ แล้วจัดลำดับใหม่ตามความพร้อมและข้อจำกัด

## ข้อจำกัดที่กำหนดวิธีสร้าง component

1. **บทความ Markdown ใช้ tag ของ Vue ไม่ได้** เพราะ `reviewBody` ใน `scripts/publication.ts` ไม่รับ raw HTML, `:::`, `{{ }}` และ `<<<` เพื่อกันเนื้อหาสั่งรันโค้ด (ADR-003, ADR-009) Component จึงเข้าหน้าได้ 3 ทาง:
    - **Layout slot:** วางใน `Layout.vue` ผ่าน slot ของ VitePress เช่น `doc-before`, `doc-after` และ `home-hero-before` ข้อมูลมาจาก frontmatter
    - **Markdown renderer:** ปลั๊กอิน markdown-it แปลงไวยากรณ์ Markdown ปกติ เช่นภาพ หัวข้อ หรือตาราง ให้เป็น component ตอน build ผู้เขียนไม่ต้องเขียน tag
    - **Frontmatter:** ข้อมูลที่ต้องตรวจโครงสร้าง เช่นวิดีโอ ไฟล์ดาวน์โหลด หรือบทความที่เกี่ยวข้อง ใส่เป็นฟิลด์ใน frontmatter ให้ schema ตรวจ แล้ว layout แสดงในตำแหน่งที่กำหนด
2. **ไฟล์ที่ออกสู่เว็บต้องอยู่ใน allowlist** `scripts/audit.ts` รับเฉพาะ HTML, bundle ที่ Rollup สร้าง, ภาพ PNG/WebP ใน `/media/`, `sitemap.xml`, `robots.txt` และ `knowledge-index.json` ไฟล์ประเภทอื่น เช่น PDF จะทำให้ build ล้ม
3. **ข้อมูลฝั่ง client มีเท่าที่ staging ส่งให้** ตอนนี้ `articles.json` มี `id`, `lang`, `category`, `title` และ `route` ส่วน `knowledge-index.json` มีเพิ่มเวอร์ชันและ tags แต่ยังไม่มี `type`, `reviewed_at` และ `description`
4. **Analytics ต้องได้รับความยินยอมก่อน** event ใหม่ต้องอยู่ใน [analytics-event-catalog.csv](analytics-event-catalog.csv) และส่งผ่าน `docs/.vitepress/theme/analytics.ts` เท่านั้น (DOCS-R15, DOCS-R26)
5. **dependency ต้อง pin เวอร์ชันพร้อม lockfile** และหน้าเว็บต้องผ่าน axe WCAG AA, ต้องไม่ล้นจอที่ความกว้าง 320px และต้องรองรับโหมดมืด

## ประเมินราย component

### P0 ที่ทำได้ทันที

ส่วนใหญ่มีโค้ดอยู่แล้วใน `Layout.vue` งานหลักคือแยกออกเป็น component ให้ใช้ซ้ำและทดสอบได้

| Component | สถานะปัจจุบัน | สิ่งที่ต้องทำ |
| --- | --- | --- |
| KnowledgeHero | hero หน้าแรกอยู่ใน `Layout.vue` แต่ยังไม่มีช่องค้นหา | แยกเป็น component เพิ่มช่องค้นหาที่เปิด Local Search ของ VitePress ไม่สร้างดัชนีค้นหาซ้ำ และไม่ส่งคำค้นไป GA |
| ServiceCategoryGrid | grid 12 หมวดอยู่ใน `Layout.vue` | แยกเป็น component รับรายการจาก `catalog.ts` |
| ServiceCard | การ์ดทางลัด 4 ใบอยู่ใน `Layout.vue` | แยกเป็น component ใช้ใน grid และทางลัด |
| ArticleList | หน้าหมวดเป็นรายการ Markdown ที่ `stage.ts` สร้าง | ให้หน้าหมวดใช้ component แสดงชื่อ คำอธิบาย และประเภทเอกสาร โดยเพิ่ม `description`, `type` และ `reviewed_at` ใน `articles.json` |
| ArticleCard | ยังไม่มี | ทำพร้อม ArticleList |
| DocBreadcrumb | อยู่ใน slot `doc-before` | แยกเป็น component เพิ่ม BreadcrumbList structured data |
| DocMetadata | อยู่ใน slot `doc-after` | แยกเป็น component แสดง `owner` เฉพาะเมื่อมีค่า เพราะ ADR-010 ไม่บังคับ owner และควรย้ายขึ้นไปใต้หัวเรื่อง |
| SupportBanner | กล่องความช่วยเหลือมีเฉพาะหน้าแรก | แยกเป็น component ใช้ท้ายบทความแทนหัวข้อ "ช่องทางติดต่อ" ที่เขียนซ้ำทุกไฟล์ |

### P0 ที่ต้องเตรียมไว้ก่อนมีภาพจริง

ตอนนี้บทความที่เผยแพร่ยังไม่มีภาพ แต่คู่มือ ARIT ส่วนใหญ่ต้องใช้ภาพหน้าจอเมื่อถ่ายใหม่

| Component | วิธีที่แนะนำ |
| --- | --- |
| DocImage | ใช้ markdown-it renderer แปลง `![alt](/media/x.webp "คำบรรยาย")` เป็น `<figure>` พร้อม caption, `loading="lazy"` และขนาดภาพที่อ่านจากไฟล์ตอน build เพื่อกันหน้ากระตุก ไวยากรณ์ Markdown เดิมใช้ต่อได้ |
| ImageViewer | ผูกกับภาพใน `.vp-doc` ทุกภาพผ่าน `enhanceApp` ให้กดขยาย ปิดด้วย Esc รองรับคีย์บอร์ดและ `prefers-reduced-motion` เขียนเองได้ราว 100 บรรทัด ไม่ต้องเพิ่ม dependency |

### ต้องเปลี่ยนสัญญาการเผยแพร่ก่อน

| Component | สิ่งที่ต้องตัดสินก่อน | ลำดับที่แนะนำ |
| --- | --- | --- |
| FileDownload | audit ไม่รับไฟล์อื่นนอกจากภาพ ต้องเลือกระหว่าง (ก) ขยาย allowlist ให้รับ PDF ที่ hash แล้วใน `content/approved/files/` หรือ (ข) ลิงก์ไป Public Storage ภายนอกผ่าน frontmatter `downloads` ที่มีชื่อ ขนาด และ SHA-256 แบบ (ข) build เล็กกว่าแต่ตรวจไฟล์ปลายทางไม่ได้ ต้องใช้ event `file_download` ตาม catalog | P1 |
| StepGuide | บทความ HT ใช้หัวข้อ `### 1. …` อยู่แล้ว ทำได้ด้วย CSS counter และ renderer ที่ห่อส่วน "ขั้นตอน" เป็นลำดับขั้น ไม่ต้องให้ผู้เขียนใช้ tag | P1 |
| PlatformTabs | `::: code-group` ใช้ไม่ได้ ทางเลือกคือให้ renderer แปลงหัวข้อ `## Windows`, `## macOS` ภายใต้ส่วนที่กำหนดเป็นแท็บ หรือแยกบทความตามระบบปฏิบัติการแบบคู่มือ VPN ที่ทำอยู่ ควรรอให้มีบทความที่ต้องใช้จริงก่อน | P2 |
| FaqAccordion | ให้ renderer แปลงหัวข้อ H3 ในบทความประเภท `FAQ` เป็น `<details>` และส่ง FAQPage structured data ตอนนี้ยังไม่มีบทความ FAQ ที่เผยแพร่ | P1 |
| RelatedArticles | หัวข้อ "เอกสารที่เกี่ยวข้อง" เขียนด้วยมือทุกไฟล์ ควรเพิ่มฟิลด์ `related: [doc_id]` ใน schema แล้วให้ component แสดงชื่อตามภาษาของหน้า และตรวจตอน build ว่าบทความปลายทางเผยแพร่แล้ว | P1 |
| VideoEmbed | iframe ใน Markdown ใช้ไม่ได้ ใช้ frontmatter `videos` ที่ระบุ YouTube ID เปิดผ่าน `youtube-nocookie.com` แบบกดก่อนโหลด ต้องเพิ่ม `frame-src` ใน CSP และให้ DPO ตรวจ เพราะ YouTube ตั้งคุกกี้ | P1 |

### ต้องมีข้อมูลหรือนโยบายเพิ่ม

| Component | ข้อจำกัด | ลำดับที่แนะนำ |
| --- | --- | --- |
| RecentlyUpdated | ทำได้เมื่อ staging ส่ง `reviewed_at` ให้ client ซึ่งเป็นงานเดียวกับ ArticleList เรียงตาม `reviewed_at` โดยไม่ต้องใช้ข้อมูลจาก Git | P1 |
| ArticleFeedback | ส่ง event `article_feedback` (helpful หรือ not_helpful) เฉพาะเมื่อผู้ใช้ยินยอม ถ้าไม่ยินยอมให้แสดงลิงก์ Help Desk แทน ไม่เก็บข้อความอิสระ | P1 |
| PopularArticles | เว็บเป็น static ไม่มี backend ต้องมีงานตามรอบที่ดึง GA4 Data API ด้วย service account แล้วสร้าง JSON สรุปตอน build ตาม design/08 ซึ่งต้องจัดการ secret ใน CI และข้อมูลมีเฉพาะผู้ที่ยินยอม จึงยังไม่ควรอยู่ใน P1 | P2 |
| DocumentFilter | ตอนนี้มี 8 บทความใน 1 หมวด การกรองยังไม่คุ้ม ควรทำเมื่อมีบทความหลายประเภทหลายหมวด | P2 |
| LearningPath | ต้องมีลำดับเรื่องที่กำหนดจากเนื้อหา เช่นฟิลด์ `path` ใน frontmatter ยังไม่มีชุดคู่มือที่ต้องเรียนต่อเนื่อง | P2 |
| ApiEndpoint | หมวด DEV ยังไม่มีบทความ และ P001 รอสเปก API จากเจ้าของระบบ ควรใช้ร่วมกับแม่แบบ `templates/api.md` เมื่อมีสเปกจริง | P2 |
| CopyMarkdown | คัดลอกเนื้อหาของหน้าได้จาก DOM ที่ render แล้ว ไม่ต้องส่งไฟล์ Markdown ต้นฉบับออกไป ตัด frontmatter ภายใน เช่น `source_ids` ออก ต้นทุนต่ำ แต่ไม่ใช่ความต้องการหลักของผู้ใช้ | P2 |

## ลำดับงานที่แนะนำ

1. **Phase 1 (เสร็จ 2026-12-15):** แยก component จาก `Layout.vue` และเพิ่มข้อมูลใน `articles.json` ได้แก่ KnowledgeHero, ServiceCategoryGrid, ServiceCard, ArticleList, ArticleCard, DocBreadcrumb, DocMetadata, SupportBanner และ RecentlyUpdated ไม่ต้องเปลี่ยนสัญญาการเผยแพร่ และ E2E เดิมใช้ตรวจว่าหน้าตาไม่เปลี่ยนได้ ผลจริง: ArticleCard รวมอยู่ใน ArticleList และ ServiceCard อยู่ใน ServiceShortcuts ตามการตัดสินใน [component inventory](../governance/design/component-inventory.md) KnowledgeHero มีช่องค้นหาที่เปิด Local Search และหน้าบทความมี BreadcrumbList structured data ส่วน SupportBanner ยังไม่ใส่ท้ายบทความ เพราะบทความมีหัวข้อช่องทางติดต่ออยู่แล้ว
2. **Phase 2:** เพิ่ม renderer สำหรับภาพและขั้นตอน ได้แก่ DocImage, ImageViewer และ StepGuide ให้เสร็จก่อนนำภาพหน้าจอชุดแรกขึ้นเว็บ
3. **Phase 3:** ขยาย schema ด้วยฟิลด์ `related`, `videos` และ `downloads` แล้วทำ RelatedArticles, FaqAccordion, ArticleFeedback, FileDownload และ VideoEmbed พร้อมปรับ audit, CSP และ event catalog
4. **Phase 4:** ทำเมื่อมีเนื้อหาหรือข้อมูลรองรับ ได้แก่ PlatformTabs, DocumentFilter, LearningPath, PopularArticles, ApiEndpoint และ CopyMarkdown

## โครงสร้างไฟล์

```text
docs/.vitepress/theme/
  components/      component ทั้งหมด ลงทะเบียนใน index.ts ผ่าน enhanceApp
  markdown/        ปลั๊กอิน markdown-it (DocImage, StepGuide, FaqAccordion, PlatformTabs)
  composables/     useArticles() อ่านข้อมูลบทความจาก themeConfig
```

ทุก component ต้องมีข้อความทั้งไทยและอังกฤษ, ใช้ token สีใน `styles.css`, ใช้งานด้วยคีย์บอร์ดได้ และมี E2E หรือ axe ครอบคลุม ส่วน component ที่ส่ง event ต้องผ่าน `analytics.ts` เท่านั้น
