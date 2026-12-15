---
doc_id: DOCS-ACC-HT-005
title: ตั้งค่าการยืนยันตัวตนแบบหลายขั้นตอน (MFA) ของ Microsoft 365
description: ตั้งค่า Microsoft Authenticator และเพิ่ม SMS เมื่อบัญชีรองรับ เพื่อยืนยันตัวตนในการเข้าสู่ Microsoft 365 ของมหาวิทยาลัย
version: 1.0.0
lang: th
category: account
type: HT
status: approved
visibility: public
owner: null
reviewer: null
approval_ref: null
reviewed_at: 2026-12-15
next_review_at: 2027-03-15
source_ids:
- A031
original_author_ref: สำนักวิทยบริการและเทคโนโลยีสารสนเทศ มทร.ล้านนา (คู่มือ MFA ฉบับผู้ใช้งาน, ARIT how-to)
tags:
- microsoft-mfa
- microsoft-365
- microsoft-authenticator
- outlook
- security-info
keywords:
  - Microsoft 365
  - Microsoft Authenticator
  - การยืนยันตัวตนแบบหลายขั้นตอน
  - ตั้งค่า MFA
  - Security info
translated_from_version: null
audience:
- student
- staff
- lecturer
slug: set-up-microsoft-mfa
---

## เป้าหมาย

เพิ่มวิธียืนยันตัวตนให้บัญชี Microsoft 365 ของมหาวิทยาลัย เพื่อใช้เมื่อระบบขอยืนยันเพิ่มขณะเข้าอีเมลหรือบริการของ Microsoft

> **หมายเหตุ:** คู่มือนี้ตั้งค่า MFA ในหน้า **Security info** ของ Microsoft 365 ส่วนการตั้งค่าความปลอดภัยที่ระบบจัดการบัญชีมหาวิทยาลัยอยู่ในคู่มือ [เปลี่ยนรหัสผ่านและเปิดใช้การยืนยันตัวตนสองขั้นตอน (2FA) ของ RMUTL Account](/account/change-password-and-enable-2fa)

## สิ่งที่ต้องเตรียม

- บัญชี Microsoft 365 ของมหาวิทยาลัยและรหัสผ่านสำหรับเข้าสู่ระบบ
- โทรศัพท์ที่ติดตั้ง Microsoft Authenticator ได้ และรับ SMS ได้หากจะใช้วิธีนี้
- คอมพิวเตอร์ที่เปิดเว็บเบราว์เซอร์ได้สำหรับแสดง QR Code ขณะตั้งค่าแอป

## ขั้นตอน

### เพิ่มแอป Microsoft Authenticator

1. ติดตั้ง [Microsoft Authenticator](https://www.microsoft.com/security/mobile-authenticator-app) จาก Google Play บน Android หรือ App Store บน iOS
2. บนคอมพิวเตอร์ ให้เปิด [Security info](https://mysignins.microsoft.com/security-info) แล้วเข้าสู่ระบบด้วยบัญชี Microsoft 365 ของมหาวิทยาลัย
3. เลือก **Add sign-in method** หรือ **Add method** แล้วเลือก **Microsoft Authenticator** ชื่อปุ่มอาจต่างกันตามหน้าจอ
4. เลือก **Add** หรือ **Next** ตามขั้นตอนบนคอมพิวเตอร์จนเห็น QR Code
5. เปิดแอปบนโทรศัพท์ แตะ **+** หรือ **Add account** จากนั้นเลือก **Work or school account**
6. แตะ **Scan a QR code** หากแอปขอสิทธิ์ใช้กล้อง ให้อนุญาตแล้วสแกน QR Code ที่แสดงบนคอมพิวเตอร์
7. บนคอมพิวเตอร์ คลิก **Next** เพื่อส่งคำขอทดสอบ เมื่อหน้าเว็บแสดงตัวเลข ให้กรอกเลขนั้นในแอป แล้วตอบรับคำขอที่คุณเพิ่งเริ่ม
8. ทำตามหน้าจอจนเสร็จ และตรวจว่า **Microsoft Authenticator** ปรากฏในหน้า Security info

> **คำเตือน:** เก็บ QR Code สำหรับลงทะเบียนและรหัสยืนยันเป็นข้อมูลส่วนตัว ตอบรับเฉพาะคำขอที่เกิดจากการเข้าสู่ระบบของคุณเอง หากมีคำขอที่คุณไม่ได้เริ่ม ให้ปฏิเสธและติดต่อ Help Desk

### เพิ่มเบอร์โทรศัพท์สำหรับ SMS เมื่อบัญชีรองรับ

1. ที่ [Security info](https://mysignins.microsoft.com/security-info) เลือก **Add sign-in method** แล้วเลือก **Phone** หากมีตัวเลือกนี้
2. เลือก **Thailand (+66)** กรอกเบอร์มือถือ แล้วเลือก **Text me a code**
3. คลิก **Next** และกรอกรหัสที่ได้รับทาง SMS ลงในหน้า Microsoft ที่คุณเปิดไว้
4. ยืนยันจนระบบแจ้งสำเร็จ แล้วตรวจว่าเบอร์โทรศัพท์ปรากฏในรายการ Security info

ถ้ารายการไม่มี **Phone** หรือไม่มีตัวเลือก SMS ให้ใช้วิธีที่ Microsoft แสดงสำหรับบัญชีของคุณ หากตั้งค่าไม่ได้ ให้ติดต่อ Help Desk

### ตั้งค่าเมื่อ Microsoft ขอข้อมูลเพิ่มเติมตอนเข้าสู่ระบบ

1. เข้าสู่ [Outlook บนเว็บ](https://outlook.office.com/mail/) ด้วยบัญชี Microsoft 365 ของมหาวิทยาลัย
2. เมื่อระบบแสดงข้อความ **More information required** ให้เลือก **Next**
3. ทำตามหน้าจอเพื่อเพิ่มวิธียืนยันที่ระบบกำหนด หากระบบให้เพิ่ม Microsoft Authenticator ให้ใช้ขั้นตอนสแกน QR Code และยืนยันคำขอทดสอบตามคู่มือนี้
4. เพิ่มวิธีสำรองถ้าระบบขอ จากนั้นเลือก **Done** เมื่อระบบแจ้งว่าตั้งค่าสำเร็จ

### ยืนยันตัวตนเมื่อเข้าสู่ระบบ

1. เริ่มจากหน้า Microsoft ที่คุณต้องการใช้งาน เช่น [Outlook บนเว็บ](https://outlook.office.com/mail/) แล้วเข้าสู่ระบบด้วยบัญชีมหาวิทยาลัย
2. เมื่อระบบขอให้ยืนยันผ่าน Microsoft Authenticator ให้เปิดแอปและตรวจว่าคำขอนั้นตรงกับการเข้าสู่ระบบที่คุณเพิ่งเริ่ม
3. ถ้าหน้าเว็บแสดงตัวเลข ให้กรอกตัวเลขนั้นในแอปแล้วแตะ **Yes** หรือ **Approve** ตามที่แอปแสดง
4. หากต้องการใช้วิธีสำรอง ให้เลือก **Sign in another way** เมื่อมีตัวเลือกนี้ กรณีใช้ SMS ให้กรอกรหัสบนหน้า Microsoft ที่คุณกำลังเข้าสู่ระบบ

## ผลลัพธ์ที่คาดหวัง

- หน้า **Security info** แสดง Microsoft Authenticator และวิธีสำรองที่เพิ่มไว้สำเร็จ
- เมื่อ Microsoft 365 ขอให้ยืนยันตัวตน คุณสามารถยืนยันด้วยวิธีที่ลงทะเบียนและระบบเปิดให้ใช้กับบัญชีของคุณ

## ปัญหาที่พบบ่อย

| อาการ | วิธีแก้ |
| --- | --- |
| แอปไม่แสดงคำขอยืนยัน | ตรวจการเชื่อมต่ออินเทอร์เน็ตและสิทธิ์แจ้งเตือนของ Microsoft Authenticator แล้วเปิดแอปเพื่อตรวจคำขอ |
| ไม่ได้รับ SMS | ตรวจรหัสประเทศและเบอร์โทรศัพท์ หากมีวิธีอื่นที่ลงทะเบียนไว้ ให้เลือกวิธีนั้นจาก **Sign in another way** |
| เปลี่ยนโทรศัพท์ | ขณะที่ยังใช้เครื่องเดิมยืนยันได้ ให้เพิ่ม Microsoft Authenticator ในเครื่องใหม่และทดสอบให้สำเร็จก่อนถอดวิธีเดิมออก |
| โทรศัพท์หายและยืนยันด้วยวิธีอื่นไม่ได้ | แจ้ง Help Desk เพื่อดำเนินการตามขั้นตอนยืนยันตัวตนและกู้การเข้าถึงบัญชี |

## เอกสารที่เกี่ยวข้อง

- [เปลี่ยนรหัสผ่านและเปิดใช้การยืนยันตัวตนสองขั้นตอน (2FA) ของ RMUTL Account](/account/change-password-and-enable-2fa)
- [คู่มือ MFA ฉบับผู้ใช้งานของ ARIT (A031, PDF)](https://e-cms.rmutl.ac.th/assets/upload/files/2026/02/20260210114803_28386.pdf)
- [เพิ่มบัญชีใน Microsoft Authenticator](https://support.microsoft.com/en-us/authenticator/how-to-add-your-accounts-to-microsoft-authenticator)
- [ตั้งค่า Security info เมื่อลงชื่อเข้าใช้ครั้งแรก](https://support.microsoft.com/en-us/accounts-billing/work-school/set-up-security-info-from-a-sign-in-page)
- [วิธีจับคู่ตัวเลขใน Microsoft Authenticator](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match)

## ช่องทางติดต่อ

- **หน่วยงานที่ดูแลการใช้งาน** งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ
- **โทรศัพท์** 053-921444 ต่อ 1582, 1579
- **แจ้งปัญหาและติดตามคำร้อง** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## ประวัติการแก้ไข

| เวอร์ชัน | วันที่ | รายละเอียด |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | อนุมัติฉบับเผยแพร่จาก A031 และทวนขั้นตอนกับคู่มือ Microsoft |
