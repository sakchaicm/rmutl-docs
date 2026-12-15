# DOCS-WP03 · การศึกษาเว็บไซต์อ้างอิง

ตรวจหน้าสาธารณะและ repository ต้นทางที่เปิดอ่านได้เมื่อ 15 ธันวาคม 2569 การยืนยันในตารางหมายถึงเห็นรูปแบบบนหน้าที่อ้างอิงหรือเห็นไฟล์ใน repository ส่วนข้อเสนอเป็นการตัดสินใจสำหรับ RMUTL Docs แยกจากข้อสังเกต เว็บไซต์ที่ไม่ได้เปิดซอร์สของหน้าที่ตรวจถูกประเมินจากหน้าสาธารณะเท่านั้น

## Design Reference Matrix

| เว็บไซต์ | สิ่งที่ตรวจพบ | แนวทางสำหรับ RMUTL Docs |
| --- | --- | --- |
| VitePress | หน้าแรกมีทางเข้าคู่มือและ Quickstart พร้อมเมนูภาษา เอกสารแสดงกลไก Local Search และ layout slots | ใช้ Default Theme และ dialog เดิมในแถบนำทาง [เว็บไซต์](https://vitepress.dev/) · [Theme slots](https://vitepress.dev/guide/extending-default-theme) · [Local Search](https://vitepress.dev/reference/default-theme-search) |
| Vue.js | เอกสารมี sidebar แบ่งลำดับการเรียน หัวข้อย่อย outline และตัวอย่างที่อยู่ใกล้คำอธิบาย | คงพื้นที่อ่านข้อความและ TOC ของบทความ หลีกเลี่ยงการครอบคู่มือด้วย UI ใหม่ทั้งหน้า [คู่มือตัวอย่าง](https://vuejs.org/guide/essentials/reactivity-fundamentals) · [ซอร์ส](https://github.com/vuejs/docs/tree/main/.vitepress) |
| Vite | เมนูแยก Guide, Config และ Plugins พร้อมตัวเลือกตามเวอร์ชัน | แยกจุดเริ่มอ่าน คู่มือบริการ และดัชนีสำหรับนักพัฒนา ใช้เวอร์ชันระดับเอกสารตาม metadata ที่มีอยู่ [เว็บไซต์](https://vite.dev/) · [ซอร์ส](https://github.com/vitejs/vite/tree/main/docs/.vitepress) |
| VueUse | แบ่งรายการตามหน้าที่ มี All Functions และ Recent Updated เป็นทางเข้าคนละแบบ | ใช้หมวดบริการเดิมเป็น taxonomy และสร้างรายการล่าสุดจาก `reviewed_at` [เว็บไซต์](https://vueuse.org/) · [ซอร์ส](https://github.com/vueuse/vueuse/tree/main/packages/.vitepress) |
| Pinia | เมนูแยก Guide, API, Cookbook และรุ่นภาษา | แสดงภาษาเคียงกับลำดับการอ่าน และรักษาลิงก์ไปยังบทความคู่แปล [เว็บไซต์](https://pinia.vuejs.org/) · [โฟลเดอร์เอกสาร](https://github.com/vuejs/pinia/tree/v3/packages/docs) |
| Vitest | ทางเข้า Get Started อยู่ต้นหน้า และแยก Guides, API, Config | ใช้ทางเข้าทำงานหลักก่อนรายละเอียด พร้อมแยกหน้าดัชนีและเอกสารนักพัฒนา [เว็บไซต์](https://vitest.dev/) · [ซอร์ส](https://github.com/vitest-dev/vitest/tree/main/docs/.vitepress) |
| UnoCSS | จัดคู่มือตามเครื่องมือ Integrations, Presets และ Config | ใช้ชื่อหมวดที่ตรงกับบริการจริง และใช้หน้าเฉพาะเมื่อมีขอบเขตต่างกัน [เว็บไซต์](https://unocss.dev/) · [ซอร์ส](https://github.com/unocss/unocss/tree/main/docs/.vitepress) |
| Nólëbase | มี Recent Updated, เมนูภาษา และเครื่องมือปรับความกว้างในการอ่านที่อธิบายในเอกสารปลั๊กอิน | รักษาความกว้างเนื้อหาบทความและ outline เดิม ใช้รายการล่าสุดจากข้อมูลของโครงการ [เว็บไซต์](https://nolebase-integrations.ayaka.io/pages/en/) · [ปลั๊กอินตัวอย่าง](https://nolebase-integrations.ayaka.io/pages/en/integrations/vitepress-plugin-enhanced-readabilities/) · [ซอร์ส](https://github.com/nolebase/integrations) |
| VitePress Theme Teek | หน้าเอกสารแสดงตัวอย่าง archive, categories, tags และส่วนประกอบ | ให้ staging สร้าง sidebar และหน้า index จากข้อมูลชุดเดียว ใช้ธีมเดิมเป็นฐาน [เว็บไซต์](https://vp.teek.top/) · [ซอร์ส](https://github.com/teekhub/vitepress-theme-teek) |
| Cloudflare Docs | หน้าเริ่มต้นมี skip link การค้นหา และหมวดบริการขนาดใหญ่ที่แบ่งตามงาน | ให้ชื่อบริการและจำนวนบทความเป็นข้อมูลบนการ์ด และคง skip link ของ VitePress [เว็บไซต์](https://developers.cloudflare.com/) · [ซอร์ส](https://github.com/cloudflare/cloudflare-docs) |
| Stripe Docs | หน้าเริ่มต้นแยกเส้นทางตามกรณีใช้งาน และ Quickstart นำไปยังลำดับการตั้งค่า | ใช้คำกริยาในชื่อคู่มือและลำดับขั้นที่อ่านได้จาก Markdown ที่ตรวจแล้ว หน้าที่เข้าถึงเป็นสาธารณะ ส่วนซอร์สของหน้านี้ยังไม่ได้ยืนยัน [หน้าเอกสาร](https://docs.stripe.com/) |
| Supabase Docs | มี Quickstart เฉพาะเฟรมเวิร์กและดัชนีเอกสารที่เครื่องมืออ่านได้ | ให้หน้าสำหรับนักพัฒนาเชื่อมไปยัง JSON สาธารณะ ใช้แพลตฟอร์มแยกเฉพาะเมื่อคู่มือมีขั้นตอนต่างจริง [Vue Quickstart](https://supabase.com/docs/guides/getting-started/quickstarts/vue) · [ซอร์ส](https://github.com/supabase/supabase/tree/master/apps/docs) |
| GitHub Docs | จุดเริ่มค้นหาอยู่ในเนื้อหาหลัก แล้วตามด้วยหัวข้อภายใต้ All docs | เสนอปุ่มค้นหาใน hero ระยะแรก ส่วนแบบส่งมอบใช้ช่องค้นหาในแถบนำทางตามภาพอ้างอิงของผู้ใช้ [หน้าเริ่มต้น](https://docs.github.com/en) · [ซอร์ส](https://github.com/github/docs) |
| Microsoft Learn | มี input ค้นหาและทางเข้าเอกสารผลิตภัณฑ์ เอกสารตัวอย่างแยกคำสั่ง ตัวเลือก และข้อมูลอ้างอิง | แยกคู่มือเริ่มใช้ คำถามที่พบบ่อย และดัชนีข้อมูล ดาวน์โหลดไฟล์จากแหล่งที่ตรวจแล้วเมื่อมีไฟล์จริง [หน้าเริ่มต้น](https://learn.microsoft.com/en-us/) · [ตัวอย่างเอกสาร](https://learn.microsoft.com/en-us/windows/apps/dev-tools/winapp-cli/usage) · [คลังเอกสารสาธารณะ](https://github.com/MicrosoftDocs) |
| Apple Support | เริ่มจากผลิตภัณฑ์ งานที่พบบ่อย และการค้นหา คู่มือตัวอย่างแทรกภาพใกล้คำอธิบายขั้นตอน | ใช้ชื่อหมวดสั้น จุดติดต่อชัดเจน และวางภาพที่ผ่านการตรวจข้างขั้นตอนที่เกี่ยวข้อง ส่วนซอร์สของหน้านี้ยังไม่ได้ยืนยัน [หน้า Support](https://support.apple.com/) · [คู่มือพร้อมภาพ](https://support.apple.com/en-gb/guide/mac-mini/apdbc4019fdf/mac) |

## สิ่งที่นำมาปรับใช้

- แถบนำทางเปิด Local Search ส่วนหน้าแรกใช้ hero และการ์ดทางลัดตามแบบที่ผู้ใช้ยืนยัน รายการแนะนำมาจากรหัสเอกสารที่กำหนด และแสดงเมื่อผ่าน publication gate ในภาษานั้น
- หมวดและรายการบทความอ่านจาก Markdown metadata ชุดเดียวกับ sidebar ส่วน outline, pager และการอ่านบทความยังใช้ Default Theme
- การแสดงภาพและลิงก์ไฟล์ใช้เฉพาะไฟล์ที่มีหลักฐานและผ่าน allowlist รูปแบบขั้นตอนใช้ ordered list และหัวข้อใน Markdown ส่วน FAQ ใช้ native disclosure
- การตรวจคีย์บอร์ด การแสดงไทย/อังกฤษ ขนาดจอ และ dark mode เป็นการทดสอบบนเว็บโครงการ ดูผลในบันทึกตรวจรับ งานวิจัยนี้ไม่ได้ตรวจมาตรฐานการเข้าถึงหรือวัดประสิทธิภาพของเว็บไซต์อ้างอิง

[UI/UX และ design system](design-system.md) · [ผลตรวจและภาพก่อน–หลัง](validation-record.md)
