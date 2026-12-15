# SAD — Static-first architecture

## Context

Browser → HTTPS Vercel/CDN → static VitePress build. Content author → private GitHub → review → CI → approved artifact. GA4 receives consented allowlisted telemetry only; authorized staff use Looker Studio. No user account or database in MVP. Source sites remain separate systems; no automated extraction of private content.

## Containers / trust boundaries

1. Restricted work area (outside deployment repo/build context): originals, drafts, owner evidence. Access by role; never copy restricted files to Vercel.
2. Private publication repo: approved sanitized Markdown + assets + theme; protected PR review. Preview protected; preview uses no production analytics. CI creates clean staging dir only from approved allowlist with exact asset hashes. Reject symlinks, path escapes, unknown files, raw HTML/scripts in imported text, remote asset hotlinks. Do not rely on sidebar hiding, robots, frontmatter alone, or private repo to protect public output.
3. Build runtime Node LTS and pnpm lockfile: SSG using VitePress/Vue/Vite/TS. No custom backend; use local search and approved public data loader. Output `docs/.vitepress/dist` (if source root docs). Verify artifact before release; Vercel build command must repeat gate on the exact commit; no direct main merge-to-production until authorization. Deployment artifact includes only public content and allowed theme files.
4. Public origin: TLS/redirect/CDN, no auth. Browser local index; navigation and language routes. CSP tuned and tested; no arbitrary script embeds. GA4 opt-in; no data until consent, no PII.
5. Integration: stable `/category/slug` and `/en/category/slug` plus sanitized public knowledge-index.json. ONE RMUTL / Help Desk / Service Catalog / LINE OA link docs; Open API only public docs; AI later with source version and separate authorized private retrieval.

## Architecture qualities

Portable static output, no server secrets in client bundle, approved commit hash tied to deploy, revert to previous approved artifact. Availability target not a cloud SLA. Internal SOP not hosted here. See diagrams/architecture.mmd and deployment plan.

## WP02 implementation

ขั้นตอน build เลือกเฉพาะบทความ public ที่ status เป็น approved หรือ published และตรวจ schema กับกฎ Markdown ก่อนเขียน Markdown ที่คัดข้อมูลส่วนตัวออกแล้วลง staging แยกต่อรอบ
Rollup ส่ง manifest ของ browser bundles ให้ตัวตรวจหลัง build ตรวจ SHA-256, HTML routes, relative links, sitemap, Local Search, page chunk map และ knowledge index
Local preview ใช้ receipt ที่เก็บนอก dist และตรวจ SHA-256 ก่อนส่งแต่ละไฟล์ ดู [ADR-009](adr/ADR-009.md)

## WP03 custom theme

Custom theme สืบทอด VitePress Default Theme ใช้ slots สำหรับ home, catalog pages, breadcrumb, metadata และ 404 หน้าเอกสารยังใช้ตัวแสดง Markdown, sidebar, TOC, pager และ Local Search ของ VitePress

`scripts/catalog.ts` ระบุหมวดบริการและ shell routes สำหรับไทยและอังกฤษ `scripts/stage.ts` สร้าง frontmatter สำหรับรายการบทความ แนะนำ อัปเดตล่าสุด และบทความที่เกี่ยวข้องจาก publication ที่ผ่านการตรวจ คำถามเกี่ยวกับบัญชีใน FAQ จะลิงก์ไปยังคู่มือใน locale เมื่อคู่มือนั้นอยู่ใน build ชุดเดียวกัน

Static audit ใช้ shell routes ชุดเดียวกันสำหรับตรวจหน้า sitemap และ page chunk map ส่วน Local Search และ `knowledge-index.json` รับเฉพาะบทความที่ผ่าน publication gate หน้า shell ที่เพิ่มไม่มีเนื้อหาจาก draft หรือ media ภายนอก

[Design system](governance/design/design-system.md) · [Component inventory](governance/design/component-inventory.md) · [Validation](governance/design/validation-record.md)
