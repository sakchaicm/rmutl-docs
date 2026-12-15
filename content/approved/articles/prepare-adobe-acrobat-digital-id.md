---
doc_id: DOCS-DSG-HT-001
title: เตรียมความพร้อมก่อนลงลายมือชื่อดิจิทัลด้วย Adobe Acrobat
description: ติดตั้ง Adobe Acrobat Reader เพิ่ม Digital ID (.p12) ของ TUC-CA และตรวจสอบใบรับรองก่อนลงนามเอกสาร PDF
version: 1.0.2
lang: th
category: digital-signature
type: HT
status: approved
visibility: public
owner: null
reviewer: null
approval_ref: null
reviewed_at: 2026-12-15
next_review_at: 2027-03-15
source_ids:
- H017
original_author_ref: งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ มทร.ล้านนา (RMUTL Help Desk article 17 ปรับปรุง 2026-10-20)
tags:
- digital-signature
- tuc-ca
- digital-id
- adobe-acrobat
keywords:
  - Adobe Acrobat
  - Digital ID
  - TUC-CA
  - ไฟล์ .p12
  - เตรียมลงลายมือชื่อดิจิทัล
translated_from_version: null
audience:
- staff
- lecturer
slug: prepare-adobe-acrobat-digital-id
---

## เป้าหมาย

เตรียมเครื่องคอมพิวเตอร์ให้พร้อมลงลายมือชื่อดิจิทัล (Digital Signature) บนเอกสาร PDF ด้วยใบรับรอง Digital ID ที่ออกโดย Thai University Consortium Certification Authority (TUC-CA) ตามที่มหาวิทยาลัยกำหนด

เมื่อทำครบทุกขั้นตอน โปรแกรม Adobe Acrobat จะมี Digital ID ของคุณในรายการ และคุณยืนยันได้ว่าใบรับรองยังใช้งานได้

ทำขั้นตอนนี้ครั้งแรกที่ใช้งาน หรือเมื่อเปลี่ยนเครื่องคอมพิวเตอร์ หรือได้รับ Digital ID ใหม่

## สิ่งที่ต้องเตรียม

- เครื่องคอมพิวเตอร์ Windows 11 หรือระบบปฏิบัติการที่ Adobe Acrobat รองรับ
- Adobe Acrobat Reader หรือ Adobe Acrobat รุ่นที่อัปเดตแล้ว
- ไฟล์ Digital ID นามสกุล `.p12` ที่ TUC-CA ออกให้คุณ
- รหัสผ่านของไฟล์ Digital ID
- เอกสาร PDF ที่ต้องการลงนาม

ไฟล์ `.p12` (รูปแบบ PKCS#12) เก็บทั้งใบรับรองและกุญแจส่วนตัว (Private Key) ของคุณ ใครมีไฟล์และรหัสผ่านก็ลงนามแทนคุณได้

## ขั้นตอน

### ติดตั้ง Adobe Acrobat Reader

1. เปิดเว็บไซต์ทางการของ Adobe ที่ [Adobe Acrobat Reader](https://www.adobe.com/acrobat/pdf-reader.html)
2. เลือก **Download Acrobat Reader** สำหรับระบบปฏิบัติการของคุณ
3. เปิดไฟล์ติดตั้งที่ดาวน์โหลด แล้วติดตั้งตามที่โปรแกรมแนะนำ
4. เปิด Adobe Acrobat Reader และลองเปิดไฟล์ PDF ใดก็ได้ เพื่อยืนยันว่าโปรแกรมทำงานปกติ
5. เลือก **Menu → Help → Check for updates** แล้วติดตั้งอัปเดตถ้ามี

Adobe Acrobat Reader เป็นโปรแกรมฟรี ให้ใช้รุ่นเดสก์ท็อปที่มีเครื่องมือ **Use a certificate** ตามขั้นตอนในคู่มือนี้

### ตรวจไฟล์ Digital ID ก่อนใช้งาน

1. ตรวจว่าไฟล์ `.p12` ได้รับจากช่องทางที่มหาวิทยาลัยกำหนด
2. ตรวจว่าคุณมีรหัสผ่านของไฟล์
3. เก็บไฟล์ไว้ในโฟลเดอร์ส่วนตัวที่คนอื่นเข้าถึงไม่ได้ ไม่วางไว้ในโฟลเดอร์ที่แชร์
4. อย่าเปลี่ยนชื่อหรือนามสกุลไฟล์

### เพิ่ม Digital ID ใน Adobe Acrobat

1. เปิด Adobe Acrobat แล้วเลือก **Menu → Preferences → Signatures**
2. ที่หัวข้อ **Identities & Trusted Certificates** เลือก **More**
3. ในหน้าต่าง **Digital ID and Trusted Certificate Settings** เลือก **Digital IDs**
4. คลิก **Add Digital ID**
5. เลือก **A file** หรือ **Use a Digital ID from a file** (ชื่อตัวเลือกต่างกันตามรุ่นของโปรแกรม) แล้วเลือก **Next** หรือ **Continue**
6. คลิก **Browse** แล้วเลือกไฟล์ `.p12` ของคุณ
7. กรอกรหัสผ่านของ Digital ID
8. เลือก **Next** หรือ **Continue** จนถึง **Finish**

![จาก Preferences เปิด Signatures แล้วเลือก Digital IDs → Add Digital ID → A file เพื่อเพิ่มไฟล์ .p12](/media/digital-signature-add-digital-id.webp)

ภาพสรุปเส้นทางเมนูสำหรับเพิ่ม Digital ID จากไฟล์

### ตรวจสอบใบรับรองก่อนลงนาม

1. กลับไปที่ **Menu → Preferences → Signatures** แล้วเลือก **More** ที่หัวข้อ **Identities & Trusted Certificates**
2. เลือก Digital ID ของคุณในรายการ
3. คลิก **Certificate Details**
4. ตรวจข้อมูลตามตารางนี้

| ข้อมูล | สิ่งที่ต้องตรวจ |
| --- | --- |
| Subject | ชื่อและข้อมูลเจ้าของใบรับรองตรงกับคุณ |
| Issuer | ผู้ออกใบรับรองอยู่ในสายการออกใบรับรองของ TUC-CA |
| Valid From / Valid To | วันนี้อยู่ในช่วงวันที่ใบรับรองมีผล |
| Serial Number | หมายเลขประจำใบรับรอง ใช้อ้างอิงเมื่อติดต่อผู้ดูแล |
| Key Usage | รองรับการลงลายมือชื่อดิจิทัล |

![ข้อมูลที่ต้องดูใน Certificate Details ได้แก่ ชื่อเจ้าของ ผู้ออกใบรับรอง ช่วงวันที่มีผล และวัตถุประสงค์การใช้ใบรับรอง](/media/digital-signature-digital-id-certificate-details.webp)

ภาพสรุปช่องสำคัญใน Certificate Details ก่อนลงนาม

ใบรับรองที่ยังไม่หมดอายุอาจยังใช้ไม่ได้ ถ้าถูกเพิกถอนหรือสายการออกใบรับรองตรวจความเชื่อถือไม่ได้ ดูวิธีตั้งค่าใน [ตั้งค่าความเชื่อถือใบรับรอง TUC-CA ใน Adobe Acrobat](/digital-signature/trust-tuc-ca-certificate)

## ผลลัพธ์ที่คาดหวัง

- Digital ID ของคุณแสดงในรายการ **Digital IDs** ของ Adobe Acrobat
- ชื่อใน Subject ตรงกับคุณ และใบรับรองยังอยู่ในช่วงวันที่มีผล
- คุณพร้อมลงนามตาม [ลงลายมือชื่อดิจิทัลบนเอกสาร PDF ด้วย Adobe Acrobat](/digital-signature/sign-pdf-adobe-acrobat)

## ข้อควรระวังด้านความปลอดภัย

- อย่าส่งไฟล์ `.p12` หรือบอกรหัสผ่านให้ผู้อื่น
- อย่าอัปโหลดไฟล์ `.p12` ไปยังเว็บไซต์ลงนามหรือเว็บไซต์แปลงไฟล์ที่ไม่ได้รับอนุญาต
- อย่าใช้ Digital ID ของคนอื่นลงนาม
- ถ้าสงสัยว่าไฟล์หรือรหัสผ่านรั่วไหล ให้แจ้งผู้รับผิดชอบใบรับรองทันที เพื่อตรวจสอบหรือเพิกถอนใบรับรอง

## ปัญหาที่พบบ่อย

| อาการ | วิธีแก้ |
| --- | --- |
| เพิ่มไฟล์ Digital ID ไม่ได้ | ตรวจว่าเลือกไฟล์ถูก รหัสผ่านถูก และไฟล์ไม่เสียหาย ถ้ายังไม่ได้ให้ติดต่อผู้ดูแลระบบ |
| ไม่พบ Digital ID ในรายการ | ทำขั้นตอนเพิ่ม Digital ID อีกครั้ง แล้วปิดและเปิดโปรแกรมใหม่ ถ้ามีหลายรายการให้ตรวจว่าเลือกใบรับรองถูก |
| ใบรับรองหมดอายุ (Certificate Expired) | หยุดใช้ใบรับรองนั้นลงนาม และติดต่อหน่วยงานที่รับผิดชอบเพื่อต่ออายุหรือออกใบรับรองใหม่ตามกระบวนการของ TUC-CA |
| ใบรับรองไม่เป็นที่เชื่อถือ (Not Trusted) | ตั้งค่าตาม [ตั้งค่าความเชื่อถือใบรับรอง TUC-CA ใน Adobe Acrobat](/digital-signature/trust-tuc-ca-certificate) อย่ากดเชื่อถือใบรับรองที่ยืนยันแหล่งที่มาไม่ได้ |
| ลืมรหัสผ่าน Digital ID | ติดต่อผู้รับผิดชอบการออกใบรับรอง อย่าใช้เครื่องมือถอดรหัสไฟล์ที่ไม่น่าเชื่อถือ |

## เอกสารที่เกี่ยวข้อง

- [ลงลายมือชื่อดิจิทัลบนเอกสาร PDF ด้วย Adobe Acrobat](/digital-signature/sign-pdf-adobe-acrobat)
- [ตั้งค่าความเชื่อถือใบรับรอง TUC-CA ใน Adobe Acrobat](/digital-signature/trust-tuc-ca-certificate)
- [ตรวจสอบลายมือชื่อดิจิทัลและแก้ปัญหาใน Adobe Acrobat](/digital-signature/validate-signature-troubleshooting)
- [Adobe Acrobat Help: Register digital IDs](https://helpx.adobe.com/acrobat/desktop/protect-documents/manage-digital-ids/register-ids.html)
- [RMUTL Help Desk บทความหมายเลข 17 (H017)](https://help.rmutl.ac.th/knowledgebase.php?article=17)

## ช่องทางติดต่อ

- **หน่วยงานที่ดูแลการใช้งาน** งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ
- **โทรศัพท์** 053-921444 ต่อ 1579
- **แจ้งปัญหาและติดตามคำร้อง** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## ประวัติการแก้ไข

| เวอร์ชัน | วันที่ | รายละเอียด |
| --- | --- | --- |
| 0.1.0 | 2026-12-14 | ร่างแรกจากบทความ Help Desk หมายเลข 17 (H017) รอ owner ตรวจขั้นตอนกับโปรแกรมรุ่นปัจจุบัน |
| 0.1.1 | 2026-12-15 | เพิ่มแผนภาพขั้นตอนเพิ่ม Digital ID และตรวจข้อมูลใบรับรอง |
| 1.0.0 | 2026-12-15 | ตรวจเนื้อหาและอนุมัติสำหรับเผยแพร่ใน RMUTL Docs พร้อมภาพประกอบและช่องทางติดต่อ |
| 1.0.1 | 2026-12-15 | ปรับเบอร์ต่อของหน่วยงานที่ดูแลการใช้งานเป็น 1579 |
| 1.0.2 | 2026-12-15 | แสดงชื่อหน่วยงานที่ดูแลการใช้งานเป็นข้อความธรรมดา |
