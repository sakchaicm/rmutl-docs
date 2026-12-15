---
doc_id: DOCS-ACC-HT-003
title: Change your password and turn on two-factor authentication (2FA)
description: Change your RMUTL Account password from the security menu, and turn on two-factor authentication (2FA) with the Google Authenticator app
version: 1.0.2
lang: en
category: account
type: HT
status: approved
visibility: public
owner: null
reviewer: null
approval_ref: null
reviewed_at: 2026-12-15
next_review_at: 2027-12-14
source_ids:
- H016
original_author_ref: Office of Academic Resources and Information Technology, RMUTL (RMUTL Help Desk article 16)
tags:
- rmutl-account
- change-password
- 2fa
- google-authenticator
keywords:
  - RMUTL Account
  - Change Password
  - Two-Factor Authentication
  - 2FA
  - Google Authenticator
translated_from_version: '1.0.3'
audience:
- student
- staff
- lecturer
slug: change-password-and-enable-2fa
---

## Goal

- Change your RMUTL Account password while you still know the current one.
- Turn on two-factor authentication (2FA) to protect your account if your password leaks.

If you've forgotten your current password, use [Reset a forgotten RMUTL Account password](/en/account/reset-rmutl-account-password) instead.

> **Note:** The 2FA in this guide is set up in the RMUTL Account management system. It's separate from Microsoft 365 multi-factor authentication (MFA).
>
> The account system is in Thai. This guide shows each button in Thai, followed by its English meaning.

## Before you start

- Sign in at [account.rmutl.ac.th](https://account.rmutl.ac.th/login). See how in [Update your RMUTL Account profile](/en/account/update-rmutl-account-profile).
- To change your password: your current password
- To turn on 2FA: an Android or iOS phone that can install apps

## Steps: change your password

### 1. Open the change password window

1. In the left menu, choose **ความปลอดภัย** (Security).
2. Click the **เปลี่ยนรหัสผ่าน** (Change password) button at the end of the password section.

### 2. Enter your passwords

| Field | What to enter |
| --- | --- |
| รหัสผ่านเดิม (Current password) | The password you use now |
| ตั้งรหัสผ่านใหม่ (New password) | Your new password |
| ยืนยันรหัสผ่านใหม่ (Confirm new password) | The new password again, exactly the same |

### 3. Check the requirements and save

The system shows a green check mark as the new password meets each requirement.

- At least 8 characters
- At least 1 special character, such as `! @ # $ % ^ & *`
- English lowercase letters a–z
- English uppercase letters A–Z
- Digits 0–9
- The new password and confirmation match

When every requirement is met, click **เปลี่ยนรหัสผ่าน** (Change password) at the bottom right.

## Steps: turn on two-factor authentication (2FA)

### 1. Start 2FA setup

1. In the **ความปลอดภัย** (Security) menu, find **การยืนยันตัวตนสองขั้นตอน** (Two-factor authentication).
2. Click **เปิดใช้งาน** (Turn on).

### 2. Install Google Authenticator

1. Install Google Authenticator on your phone from Google Play (Android) or the App Store (iOS).
2. Go back to your computer and click **ถัดไป** (Next).

### 3. Scan the QR code

1. Open Google Authenticator on your phone.
2. Tap **+**, then choose **Scan a QR code**.
3. Scan the QR code shown on your computer screen.
4. Check that the app shows your RMUTL account with a 6-digit code that changes every 30 seconds.
5. Click **ถัดไป** (Next) on your computer.

> **Warning:** This QR code is tied to your account. Don't photograph it or send it to anyone.

### 4. Confirm the OTP

1. Enter the 6-digit code from the app in the field on screen.
2. Click **ยืนยันรหัส OTP** (Confirm OTP) to turn on 2FA.

## Expected result

- You can sign in with your new password.
- With 2FA on, every sign-in from a new device asks for a code from Google Authenticator.

## After you turn on 2FA

- **Don't delete Google Authenticator.** You need its code every time you sign in from a new device.
- **Before you change phones,** turn off 2FA on the old phone or move your accounts in the app to the new phone, so you don't get locked out.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| The **เปลี่ยนรหัสผ่าน** (Change password) button doesn't respond | Check that every requirement shows a green check mark, including a matching confirmation |
| The system says your current password is wrong | If you can't remember it, follow the password reset guide |
| The app's code doesn't work | Use the latest code before its 30 seconds run out, and check that your phone sets its time automatically |
| You lost your phone or deleted the app | Contact the Help Desk to verify your identity and turn off 2FA |

## Related guides

- [Register an RMUTL Account](/en/account/register-rmutl-account)
- [Reset a forgotten RMUTL Account password](/en/account/reset-rmutl-account-password)
- [Update your RMUTL Account profile](/en/account/update-rmutl-account-profile)

## Contact

- **Support office** Information Systems Development Unit, Office of Academic Resources and Information Technology
- **Phone** 053-921444 ext. 1582, 1579
- **Report an issue or track a ticket** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## Revision history

| Version | Date | Details |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | English translation of Thai version 1.0.0 |
| 1.0.1 | 2026-12-15 | Added the support office and phone extension |
| 1.0.2 | 2026-12-15 | Specified the support unit and updated the phone extensions |
