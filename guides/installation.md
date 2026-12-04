# ติดตั้งและเปิดเว็บไซต์ในเครื่อง

ใช้ Node.js 24.23.0 ที่ระบุใน `.node-version` และ pnpm 11.29.0 ที่ระบุใน `packageManager`
ใช้ pnpm ที่ติดตั้งไว้แล้วตามนโยบายหน่วยงาน หรือเปิดใช้ Corepack 0.36.0 ก่อนติดตั้ง

```sh
corepack enable
pnpm install --frozen-lockfile
pnpm docs:dev
```

เปิด `http://127.0.0.1:5173/` สำหรับภาษาไทย หรือ `/en/` สำหรับภาษาอังกฤษ
เมื่อแก้เนื้อหาต้นทางให้เริ่ม dev server ใหม่เพื่อประมวลผล approval และ staging รอบใหม่

```sh
pnpm docs:build
pnpm content:audit
pnpm docs:preview
```

Preview ในเครื่องใช้ `http://127.0.0.1:4173/` และตรวจสอบ receipt ก่อนให้บริการ
Build ที่ตรวจแล้วอยู่ที่ `docs/.vitepress/dist` และ receipt ส่วนตัวอยู่ที่ `.work/dist-sha256.json`

## ตรวจทั้งชุด

```sh
pnpm exec playwright install chromium
pnpm verify
pnpm audit --audit-level moderate
```

บน Windows ที่มี Microsoft Edge สามารถตั้ง `$env:DOCS_E2E_CHANNEL = 'msedge'` ก่อน `pnpm test:e2e`
CI ใช้ Chromium โดยไม่มีค่า environment นี้
