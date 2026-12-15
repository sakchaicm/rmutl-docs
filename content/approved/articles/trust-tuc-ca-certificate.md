---
doc_id: DOCS-DSG-HT-003
title: ตั้งค่าความเชื่อถือใบรับรอง TUC-CA ใน Adobe Acrobat
description: นำเข้าไฟล์ TUCTrustedCert.fdf ตรวจ Fingerprint กำหนด Trust เท่าที่จำเป็น และตรวจสายการออกใบรับรอง เพื่อให้ Adobe Acrobat ตรวจลายมือชื่อ TUC-CA ได้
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
- H014
original_author_ref: งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ มทร.ล้านนา (RMUTL Help Desk article 14 ปรับปรุง 2026-10-20)
tags:
- digital-signature
- tuc-ca
- trusted-certificate
- adobe-acrobat
keywords:
  - Adobe Acrobat
  - ใบรับรอง TUC-CA
  - Trusted Certificate
  - Certificate Fingerprint
  - Certificate Chain
translated_from_version: null
audience:
- staff
- lecturer
slug: trust-tuc-ca-certificate
---

## เป้าหมาย

ทำให้ Adobe Acrobat บนเครื่องของคุณเชื่อถือใบรับรองของ Thai University Consortium Certification Authority (TUC-CA) เพื่อให้ตรวจลายมือชื่อดิจิทัลบนเอกสาร PDF ของมหาวิทยาลัยได้

ทำขั้นตอนนี้เมื่อเริ่มใช้งาน เมื่อเปลี่ยนเครื่อง หรือเมื่อมหาวิทยาลัยประกาศเปลี่ยน CA หรือใบรับรองที่ใช้

ถ้ายังไม่ตั้งค่า Adobe Acrobat อาจแสดงข้อความเหล่านี้เมื่อเปิดเอกสารที่ลงนามแล้ว

- At least one signature has problems
- Signature validity is UNKNOWN
- The signer's identity is unknown
- The signer's certificate is not trusted

ข้อความเหล่านี้อาจเกิดจากปัญหาอื่นได้ด้วย จึงต้องตรวจรายละเอียดลายมือชื่อทุกครั้ง ไม่ใช่แค่ทำให้ข้อความหายไป

## สิ่งที่ต้องเตรียม

- Adobe Acrobat Reader หรือ Adobe Acrobat ที่รองรับลายมือชื่อดิจิทัล
- ไฟล์ `TUCTrustedCert.fdf` จากช่องทางที่มหาวิทยาลัยกำหนด
- ค่า Fingerprint ของใบรับรอง CA ที่ผู้ดูแลระบบยืนยัน ผ่านช่องทางที่แยกจากไฟล์ที่ดาวน์โหลด
- เอกสาร PDF ที่ลงนามด้วยใบรับรอง TUC-CA สำหรับทดสอบ
- อินเทอร์เน็ต สำหรับตรวจสถานะการเพิกถอนใบรับรอง

ไฟล์สองชนิดนี้ใช้ต่างกัน

| ไฟล์ | ใช้ทำอะไร | ต้องใช้รหัสผ่านไหม |
| --- | --- | --- |
| Digital ID (`.p12`) | ผู้ลงนามใช้ลงลายมือชื่อ มีกุญแจส่วนตัว (Private Key) | ต้องใช้ |
| Trusted Certificate (`.fdf`) | นำเข้าข้อมูลใบรับรองเพื่อใช้ตรวจความเชื่อถือของลายมือชื่อ | ไม่ต้องใช้ |

## ขั้นตอน

### ดาวน์โหลดไฟล์ใบรับรอง

1. เปิด Microsoft Edge หรือ Google Chrome
2. ดาวน์โหลดไฟล์จากระบบ e-Office ของมหาวิทยาลัยที่ [TUCTrustedCert.fdf](https://e-office.rmutl.ac.th/TUCTrustedCert.fdf)
3. บันทึกไฟล์ไว้ในโฟลเดอร์ที่หาง่าย เช่น Downloads
4. ตรวจว่าชื่อไฟล์คือ `TUCTrustedCert.fdf`

ใช้ไฟล์จากช่องทางของมหาวิทยาลัยเท่านั้น อย่าใช้ไฟล์ที่ได้รับทางอีเมลหรือแชตจากบุคคลอื่น

### เปิดไฟล์และตรวจใบรับรองก่อนนำเข้า

1. เปิด Adobe Acrobat แล้วเลือก **Menu → Open** หรือกด `Ctrl + O`
2. เลือกไฟล์ `TUCTrustedCert.fdf` ถ้าไม่เห็นไฟล์ ให้เปลี่ยนตัวกรองประเภทไฟล์ในหน้าต่าง Open
3. ในหน้าต่าง **Data Exchange File - Import** ตรวจชื่อผู้ส่งและรายการใบรับรองในไฟล์
4. คลิก **Certificate Details** แล้วตรวจข้อมูลตามตารางนี้

    | ข้อมูล | สิ่งที่ต้องตรวจ |
    | --- | --- |
    | Subject | ชื่อหน่วยงานเจ้าของใบรับรอง |
    | Issuer | หน่วยงานผู้ออกใบรับรอง |
    | Validity Period | วันนี้อยู่ในช่วงวันที่มีผล |
    | Key Usage | วัตถุประสงค์ของใบรับรอง |
    | Fingerprint (SHA-256) | ตรงกับค่าที่ผู้ดูแลระบบยืนยันทุกตัวอักษร |

5. ถ้าค่า Fingerprint ไม่ตรง หรือยืนยันข้อมูลไม่ได้ ให้คลิกยกเลิกและติดต่อผู้ดูแลระบบ อย่านำเข้าต่อ

![เทียบ Fingerprint กับค่าที่ผู้ดูแลยืนยันจากอีกช่องทาง หากตรงทุกตัวให้ดำเนินการต่อ หากยืนยันไม่ได้หรือค่าไม่ตรงให้ยกเลิก](/media/digital-signature-check-tuc-ca-fingerprint.webp)

แผนภาพตัดสินใจก่อนนำเข้าใบรับรองจากผลตรวจ Fingerprint

### เพิ่มใบรับรองและกำหนด Trust

1. ในหน้าต่าง **Data Exchange File - Import** คลิก **Add Contacts to List of Trusted Identities** หรือ **Set Contact Trust** (ชื่อต่างกันตามรุ่น)
2. เลือกเฉพาะใบรับรองที่ตรวจแล้ว ถ้ามีตัวเลือกให้เชื่อถือตามผู้ส่งโดยอัตโนมัติ อย่าเลือกจนกว่าจะตรวจระดับสิทธิ์แล้ว
3. ในหน้าต่าง **Import Contact Settings** เลือกแท็บ **Trust**
4. กำหนดตัวเลือกตามตารางนี้

    | ตัวเลือก | คำแนะนำ |
    | --- | --- |
    | Use this certificate as a trusted root | เลือกเฉพาะใบรับรองที่ผู้ดูแลยืนยันว่ามหาวิทยาลัยอนุมัติให้ใช้เป็น Root CA |
    | Signed documents or data | เลือก เพื่อใช้ตรวจเอกสารที่ลงนาม |
    | Certified documents | เลือกเฉพาะเมื่อกระบวนการงานต้องใช้เอกสาร Certified |
    | Dynamic content | ไม่ต้องเลือก |
    | Embedded high privilege JavaScript | ไม่ต้องเลือก |
    | Privileged system operations | ไม่ต้องเลือก |

5. คลิก **OK**
6. เมื่อโปรแกรมแสดง **Import Complete** คลิก **OK** หรือ **Close**

> **ห้ามตั้งใบรับรองของบุคคลเป็น Trusted Root** และห้ามเชื่อถือ CA ที่ยืนยันแหล่งที่มาไม่ได้ เพียงเพื่อให้ข้อความเตือนหายไป

### ตรวจรายการ Trusted Certificates

1. เลือก **Menu → Preferences → Signatures**
2. ที่หัวข้อ **Identities & Trusted Certificates** คลิก **More**
3. เลือก **Trusted Certificates**
4. ตรวจว่ามีใบรับรอง TUC-CA ที่นำเข้าอยู่ในรายการ
5. เลือกใบรับรองนั้น แล้วคลิก **Certificate Details** เพื่อดูข้อมูล
6. คลิก **Edit Trust** เพื่อตรวจว่าระดับความเชื่อถือตรงกับที่ตั้งไว้

ถ้าไม่พบใบรับรอง ให้นำเข้าอีกครั้ง หรือติดต่อผู้ดูแลระบบ

### ตรวจสายการออกใบรับรอง (Certificate Chain)

สายการออกใบรับรองเชื่อมใบรับรองของผู้ลงนามไปยัง CA ที่เชื่อถือได้ โดยทั่วไปมีลำดับ Root CA → Intermediate CA (ถ้ามี) → ใบรับรองผู้ลงนาม ลำดับและชื่อจริงให้ยึดตามที่โปรแกรมแสดง

1. เปิดเอกสาร PDF ที่ลงนามด้วยใบรับรอง TUC-CA
2. เปิดแถบ **Signatures** แล้วเลือกลายมือชื่อที่ต้องการตรวจ
3. เปิด **Signature Properties** แล้วคลิก **Show Signer's Certificate**
4. เลือกแท็บ **Certification Path** หรือ **Certificate Path**
5. ตรวจว่าใบรับรองผู้ลงนามเชื่อมถึง CA ที่ยืนยันแล้วโดยไม่มีข้อผิดพลาด
6. ตรวจวันหมดอายุ วัตถุประสงค์การใช้งาน และสถานะการเพิกถอนประกอบ

![ตัวอย่างสายการออกใบรับรองจาก Root CA ผ่าน Intermediate CA หากมี ไปถึงใบรับรองของผู้ลงนาม](/media/digital-signature-check-tuc-ca-certification-path.webp)

ภาพแสดงลำดับใบรับรองที่เห็นใน Certification Path

### ทดสอบการตรวจลายมือชื่อ

1. เปิดเอกสาร PDF ที่ลงนามแล้ว
2. เลือก **All tools → Use a certificate**
3. คลิก **Validate all signatures**
4. ตรวจผลในแถบ **Signatures** และเปิด **Signature Properties** ถ้าต้องการดูรายละเอียด

## ผลลัพธ์ที่คาดหวัง

- ใบรับรอง TUC-CA อยู่ในรายการ **Trusted Certificates** พร้อมระดับ Trust ที่กำหนด
- เอกสารทดสอบแสดง **Signed and all signatures are valid**
- Signature Properties ยืนยันว่าเอกสารไม่ถูกแก้ไขหลังลงนาม และใบรับรองผู้ลงนามเชื่อมถึง CA ที่เชื่อถือได้

เครื่องหมายสีเขียวไม่ใช่หลักฐานทั้งหมด ถ้ามีคำเตือนเรื่อง Timestamp หรือ Revocation Status ให้เปิดดูรายละเอียดก่อนยอมรับเอกสาร และการนำเข้าใบรับรอง TUC-CA ไม่ได้รับประกันว่าลายมือชื่อทุกฉบับถูกต้อง

## ข้อควรระวังด้านความปลอดภัย

- ใช้ไฟล์ใบรับรองจากช่องทางที่มหาวิทยาลัยกำหนดเท่านั้น และตรวจ Fingerprint ทุกครั้งก่อนกำหนด Trust
- อย่าเปิด **Embedded high privilege JavaScript** หรือ **Privileged system operations** ถ้าไม่มีเหตุจำเป็น
- อย่าปิดการตรวจการเพิกถอนใบรับรอง (Revocation Checking) เพื่อให้ผลขึ้นว่า Valid
- อย่าปิด Enhanced Security ของ Adobe Acrobat เพื่อแก้ปัญหาการตรวจใบรับรอง
- ถ้าพบใบรับรองผิดปกติ ให้หยุดและติดต่อผู้ดูแลระบบก่อน

## ปัญหาที่พบบ่อย

| อาการ | สาเหตุที่เป็นไปได้ | วิธีแก้ |
| --- | --- | --- |
| Certificate Not Trusted | ยังไม่ได้กำหนด Trust หรือสายการออกใบรับรองไม่ครบ | ตรวจ Trusted Certificates และ Certificate Chain |
| Signature Validity Unknown | โปรแกรมได้ข้อมูลตรวจสอบไม่ครบ | ตรวจ Certificate Chain และรายละเอียดลายมือชื่อ |
| Certificate Expired | ใบรับรองหมดอายุ | ตรวจวันที่ลงนาม Timestamp และสถานะใบรับรอง ณ เวลาที่ลงนาม |
| Certificate Revoked | ใบรับรองถูกเพิกถอน | อย่ายอมรับเอกสาร และติดต่อผู้ดูแลระบบ |
| Revocation Status Unknown | ตรวจข้อมูลการเพิกถอนไม่ได้ | ตรวจอินเทอร์เน็ตและการเชื่อมต่อ CRL/OCSP หรือติดต่อผู้ดูแลระบบ |
| นำเข้าไฟล์ `.fdf` ไม่ได้ | ไฟล์เสีย ไม่ครบ หรือโปรแกรมไม่รองรับ | ดาวน์โหลดใหม่จากลิงก์ของมหาวิทยาลัย แล้วเปิดด้วย Adobe Acrobat |
| ลายมือชื่อไม่ถูกต้อง | เอกสารอาจถูกแก้ไข หรือตรวจสอบผิดพลาด | ตรวจ Signature Properties และประวัติการเปลี่ยนแปลงเอกสาร |

## เอกสารที่เกี่ยวข้อง

- [เตรียมความพร้อมก่อนลงลายมือชื่อดิจิทัลด้วย Adobe Acrobat](/digital-signature/prepare-adobe-acrobat-digital-id)
- [ลงลายมือชื่อดิจิทัลบนเอกสาร PDF ด้วย Adobe Acrobat](/digital-signature/sign-pdf-adobe-acrobat)
- [ตรวจสอบลายมือชื่อดิจิทัลและแก้ปัญหาใน Adobe Acrobat](/digital-signature/validate-signature-troubleshooting)
- [Adobe Acrobat Help: Set certificate trust level](https://helpx.adobe.com/uk/acrobat/desktop/e-sign-documents/manage-digital-signatures/set-certificate-trust.html)
- [Adobe Acrobat Help: Validate digital signatures](https://helpx.adobe.com/in/acrobat/desktop/e-sign-documents/manage-digital-signatures/validate-digital-sign.html)
- [RMUTL Help Desk บทความหมายเลข 14 (H014)](https://help.rmutl.ac.th/knowledgebase.php?article=14)

## ช่องทางติดต่อ

- **หน่วยงานที่ดูแลการใช้งาน** งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ
- **โทรศัพท์** 053-921444 ต่อ 1579
- **แจ้งปัญหาและติดตามคำร้อง** [RMUTL Help Desk](https://help.rmutl.ac.th/)

ขอค่า Fingerprint จากผู้ดูแลระบบผ่านช่องทางข้างต้น เพื่อตรวจเทียบก่อนกำหนดความเชื่อถือของใบรับรอง

## ประวัติการแก้ไข

| เวอร์ชัน | วันที่ | รายละเอียด |
| --- | --- | --- |
| 0.1.0 | 2026-12-14 | ร่างแรกจากบทความ Help Desk หมายเลข 14 (H014) รอ owner ยืนยันลิงก์ไฟล์ `.fdf` และช่องทางเผยแพร่ค่า Fingerprint |
| 0.1.1 | 2026-12-15 | เพิ่มแผนภาพตรวจ Fingerprint และอ่านสายการออกใบรับรอง |
| 1.0.0 | 2026-12-15 | ตรวจเนื้อหาและอนุมัติสำหรับเผยแพร่ใน RMUTL Docs พร้อมภาพประกอบและช่องทางติดต่อ |
| 1.0.1 | 2026-12-15 | ปรับเบอร์ต่อของหน่วยงานที่ดูแลการใช้งานเป็น 1579 |
| 1.0.2 | 2026-12-15 | แสดงชื่อหน่วยงานที่ดูแลการใช้งานเป็นข้อความธรรมดา |
