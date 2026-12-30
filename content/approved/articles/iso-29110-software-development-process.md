---
doc_id: DOCS-DEV-KB-001
title: แนวปฏิบัติการควบคุมกระบวนการพัฒนาระบบสารสนเทศตาม ISO/IEC 29110
description: สรุปกรอบที่งานพัฒนาระบบสารสนเทศ มทร.ล้านนา ใช้ควบคุมโครงการพัฒนาระบบตามแนวทาง ISO/IEC 29110 ตั้งแต่รับคำขอ วิเคราะห์ ออกแบบ พัฒนา ทดสอบ จนส่งมอบและดูแลรักษา
version: 1.0.0
lang: th
category: developer
type: KB
status: approved
visibility: public
owner: null
reviewer: null
approval_ref: null
reviewed_at: 2026-12-30
next_review_at: 2027-12-30
source_ids:
- A062
original_author_ref: งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ มทร.ล้านนา (บทความ e-Profile RMUTL เผยแพร่ 2026-09-21)
tags:
- iso-29110
- software-development
- work-product
- traceability
keywords:
- ISO/IEC 29110
- กระบวนการพัฒนาระบบ
- Work Product
- SRS
- SDS
- UAT
- Requirement Traceability Matrix
translated_from_version: null
audience:
- developer
- staff
slug: iso-29110-software-development-process
---

## บริบท

ระบบสารสนเทศของมหาวิทยาลัยต้องตรงกับความต้องการของผู้ใช้ มีคุณภาพ ตรวจสอบย้อนกลับได้ ส่งมอบอย่างเป็นระบบ และมีผู้ดูแลต่อได้ในระยะยาว งานพัฒนาระบบสารสนเทศจึงนำแนวทาง ISO/IEC 29110 มาเป็นกรอบควบคุมโครงการ ตั้งแต่รับคำขอจนถึงปิดโครงการ

บทความนี้สรุปกรอบดังกล่าวสำหรับนักพัฒนา ผู้จัดการโครงการ และหน่วยงานเจ้าของระบบที่ทำงานร่วมกับทีมพัฒนา

> **หมายเหตุ:** บทความนี้สรุปแนวปฏิบัติของทีมพัฒนา ไม่ใช่เนื้อหาของมาตรฐาน ISO/IEC 29110 ฉบับเต็ม

## องค์ความรู้

### เอกสารคือหลักฐานของการควบคุม

แนวทางนี้ไม่ได้มุ่งให้ทำเอกสารจำนวนมาก แต่ละ Work Product มีไว้เป็นหลักฐานว่ากระบวนการถูกควบคุมจริง ไม่ใช่ทำเพื่อรองรับการตรวจประเมินเพียงอย่างเดียว

ทุกโครงการควรตอบคำถามต่อไปนี้ได้ตามลำดับ

1. ใครเป็นผู้ร้องขอ
2. ต้องการอะไร
3. ใครรับผิดชอบ
4. ออกแบบและพัฒนาอย่างไร
5. ตรวจสอบอย่างไร
6. ใครเป็นผู้รับรอง
7. ส่งมอบอะไร

### วงจรกระบวนการพัฒนา

โครงการเดินตามลำดับ 11 ช่วง

1. Request
2. Agreement
3. Plan
4. Requirement
5. Design
6. Develop
7. Test
8. UAT
9. Release
10. Acceptance
11. Maintenance

ตลอดโครงการมีการควบคุมที่ทำควบคู่กันไป ได้แก่ Progress, Risk, Change, Correction, Version Control, Traceability และ Repository

### ขั้นตอนหลักและ Work Product

| ขั้นตอน | สิ่งที่ทำ | Work Product |
| --- | --- | --- |
| เริ่มต้นและกำหนดขอบเขต | ตกลงขอบเขตงาน วางแผนงาน ระยะเวลา ทีม ทรัพยากร และความเสี่ยง | Agreement หรือ Statement of Work, Project Plan, Meeting Record |
| วิเคราะห์และยืนยันความต้องการ | รวบรวมความต้องการและให้เจ้าของระบบยืนยัน ฉบับที่ยืนยันแล้วเป็น Baseline ของการออกแบบและทดสอบ | Requirements Specification (SRS) |
| ออกแบบ | ออกแบบ Architecture, Module, Database, ER Diagram, API, UI, Workflow และ Security | Software Design (SDS) |
| พัฒนาและควบคุม Software | ใช้ Version Control เช่น Git และแยกสภาพแวดล้อม Development, Testing, Production | Software Components |
| Verification และ Validation | ตรวจภายในว่าทำถูกตามข้อกำหนด และยืนยันกับเจ้าของระบบว่าตรงความต้องการ | บันทึกผล Verification และ Validation |
| ทดสอบ | ทำ Unit, Integration, System Test และ UAT | Test Plan, Test Report |
| ควบคุมการเปลี่ยนแปลงและปัญหา | พิจารณาผลกระทบของคำขอเปลี่ยนแปลง และติดตามการแก้ข้อผิดพลาด | Change Request, Correction Register |
| Traceability | เชื่อมโยง Requirement ไปจนถึงผล UAT | Requirement Traceability Matrix (RTM) |
| ส่งมอบและดูแลรักษา | ส่งมอบระบบพร้อมเอกสารสำหรับผู้ใช้ ผู้ปฏิบัติการ และผู้ดูแล | Software User Documentation, Product Operation Guide, Maintenance Documentation, Software Product, Acceptance Record |

ในขั้นพัฒนา ต้องตรวจย้อนได้ว่าใครแก้อะไร เมื่อใด และเกี่ยวข้องกับ Requirement หรือ Issue ใด

### Verification กับ Validation

| การตรวจ | คำถามที่ตอบ | ตัวอย่าง |
| --- | --- | --- |
| Verification | ทำถูกตามข้อกำหนดหรือไม่ เป็นการตรวจภายในทีม | SRS ครบถ้วน SDS สอดคล้องกับ SRS และ Test Case ครอบคลุม |
| Validation | ตรงกับความต้องการจริงของเจ้าของระบบหรือไม่ | การรับรอง Requirement และ Design และการทำ UAT |

### การทดสอบและการแก้ไข

ผลทดสอบแต่ละรายการต้องไล่ได้ตามลำดับ Expected Result, Actual Result, Pass หรือ Fail, Defect, Correction และ Retest

คำขอเปลี่ยนแปลงใช้ Change Request และพิจารณาผลกระทบ 6 ด้าน ได้แก่ Scope, Schedule, Cost, Technical, Requirement และ Testing ส่วนข้อผิดพลาดติดตามผ่าน Correction Register

### Traceability

Requirement Traceability Matrix (RTM) เชื่อมโยงแต่ละ Requirement ไปยัง Design, Software Component, Test Case, Test Result และ UAT

ตัวอย่างการไล่รหัสของ Requirement หนึ่งรายการ: `REQ-001`, `SDS-01`, `MODULE-01`, `TC-001`, `PASS`, `UAT-001`

### การควบคุม Work Product

แต่ละ Work Product ควรระบุข้อมูลต่อไปนี้

| ข้อมูล | ความหมาย |
| --- | --- |
| Owner | ผู้จัดทำ |
| Reviewer | ผู้ตรวจความถูกต้องและความครบถ้วน |
| Approver | ผู้อนุมัติหรือรับรอง |
| When | ช่วงเวลาหรือเงื่อนไขที่ต้องจัดทำหรือปรับปรุง |
| Evidence และ Repository | หลักฐานและที่จัดเก็บ |

ตัวอย่างของ SRS: System Analyst เป็นผู้จัดทำ Project Manager เป็นผู้ตรวจ หน่วยงานเจ้าของระบบเป็นผู้รับรอง และจัดเก็บฉบับ Baseline ไว้ใน Repository

### การจัดการ Repository

Work Product เคลื่อนผ่านพื้นที่ 3 ส่วนตามลำดับ

1. Working Space สำหรับฉบับที่กำลังจัดทำ
2. Verification และ Validation สำหรับฉบับที่รอตรวจและรับรอง
3. Baseline สำหรับฉบับที่รับรองแล้ว

หลักฐานสนับสนุน เช่น Meeting Record, Test Evidence, Change Request และ Correction Register เก็บในพื้นที่ที่กำหนดและต้องตรวจย้อนได้ ส่วน Source Code จัดการด้วย Git หรือ Version Control System

## ข้อจำกัด

- บทความนี้เป็นภาพรวมของกระบวนการ ไม่มีแม่แบบหรือแบบฟอร์มของ Work Product แต่ละรายการ
- บทความต้นทางไม่ได้ระบุ Profile หรือ Part ของ ISO/IEC 29110 ที่ใช้อ้างอิง

## ตัวอย่าง

โครงการ RMUTL e-Asset จัดทำ Work Product ตามลำดับนี้

1. Agreement
2. Project Plan
3. SRS
4. Verification และ Validation
5. SDS
6. Software Components
7. Test Plan และ Test Report
8. RTM
9. UAT
10. เอกสารสำหรับผู้ใช้ การปฏิบัติการ และการบำรุงรักษา
11. Software Product
12. Acceptance

ระหว่างโครงการมีการจัดการ Change Request, Correction Register, Meeting Record, Project Schedule และ Project Repository ควบคู่ไปด้วย

### คำถามตรวจสอบโครงการ

ใช้คำถาม 7 ข้อนี้ตรวจว่าโครงการอยู่ในการควบคุมหรือไม่

1. กำลังพัฒนาระบบอะไร
2. ใครเป็นผู้รับผิดชอบ
3. Requirement ได้รับการยืนยันแล้วหรือยัง
4. Software ที่พัฒนาตรงกับ Requirement หรือไม่
5. ผ่านการทดสอบและการรับรองแล้วหรือยัง
6. ตรวจสอบย้อนหลังได้หรือไม่
7. เมื่อส่งมอบแล้ว ใครดูแลระบบต่อได้

## เอกสารที่เกี่ยวข้อง

- [บทความต้นทางบน e-Profile RMUTL](https://e-profile.rmutl.ac.th/blog/rmutl-iso-29110-software-development-process)

## ช่องทางติดต่อ

- **หน่วยงานที่ดูแล** งานพัฒนาระบบสารสนเทศ สำนักวิทยบริการและเทคโนโลยีสารสนเทศ
- **โทรศัพท์** 053-921444 ต่อ 1582, 1579
- **แจ้งปัญหาและติดตามคำร้อง** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## ประวัติการแก้ไข

| เวอร์ชัน | วันที่ | รายละเอียด |
| --- | --- | --- |
| 0.1.0 | 2026-12-15 | ร่างแรก สรุปจากบทความ e-Profile RMUTL ที่เผยแพร่ 2026-09-21 |
| 1.0.0 | 2026-12-30 | ทบทวนเนื้อหากับบทความต้นทาง A062 และอนุมัติเผยแพร่ในคลังความรู้ |
