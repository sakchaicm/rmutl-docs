---
doc_id: DOCS-DSG-HT-001
title: Prepare Adobe Acrobat for digital signing
description: Install Adobe Acrobat Reader, add your TUC-CA Digital ID (.p12), and check your certificate before signing PDFs
version: 1.0.0
lang: en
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
original_author_ref: Information Systems Development Unit, Office of Academic Resources and Information Technology, RMUTL (Help Desk article 17, updated 2026-10-20)
tags:
- digital-signature
- tuc-ca
- digital-id
- adobe-acrobat
keywords:
  - Adobe Acrobat
  - Digital ID
  - TUC-CA
  - PKCS#12
  - Prepare for Digital Signing
translated_from_version: '1.0.2'
audience:
- staff
- lecturer
slug: prepare-adobe-acrobat-digital-id
---

## Goal

Prepare your computer to sign PDFs digitally using the Digital ID issued by the Thai University Consortium Certification Authority (TUC-CA), as required by RMUTL.

When you finish, your Digital ID will appear in Adobe Acrobat and you can confirm that the certificate is ready to use. Follow these steps when you set up digital signing for the first time, change computers, or receive a new Digital ID.

## Before you start

- A computer running Windows 11 or another operating system that Adobe Acrobat supports
- An up-to-date version of Adobe Acrobat Reader or Adobe Acrobat
- The Digital ID file (`.p12`) that TUC-CA issued to you
- The password for your Digital ID file
- The PDF you want to sign

A `.p12` file uses the PKCS#12 format to store your certificate and private key. Anyone who has the file and its password can sign in your name.

## Steps

### Install Adobe Acrobat Reader

1. Open the official [Adobe Acrobat Reader website](https://www.adobe.com/acrobat/pdf-reader.html).
2. Select **Download Acrobat Reader** for your operating system.
3. Open the installer you downloaded and follow its instructions.
4. Open Adobe Acrobat Reader and open a PDF to confirm the installation works.
5. Select **Menu → Help → Check for updates** and install any available updates.

Adobe Acrobat Reader is free. Use a desktop version with the **Use a certificate** tool to follow this guide.

### Check the Digital ID file before use

1. Confirm that the `.p12` file came from a university-approved channel.
2. Make sure you have the password for the file.
3. Store the file in a private folder that only you can access. Keep it out of shared folders.
4. Leave the filename and extension as provided.

### Add your Digital ID in Adobe Acrobat

1. Open Adobe Acrobat and select **Menu → Preferences → Signatures**.
2. Under **Identities & Trusted Certificates**, select **More**.
3. In **Digital ID and Trusted Certificate Settings**, select **Digital IDs**.
4. Click **Add Digital ID**.
5. Select **A file** or **Use a Digital ID from a file**, depending on your version, then select **Next** or **Continue**.
6. Click **Browse** and select your `.p12` file.
7. Enter the Digital ID password.
8. Select **Next** or **Continue** until you can select **Finish**.

![Menu path from Preferences to Signatures, Digital IDs, Add Digital ID, and A file for importing a .p12 file](/media/digital-signature-add-digital-id.webp)

Menu path for adding a Digital ID from a file.

### Check your certificate before signing

1. Return to **Menu → Preferences → Signatures** and select **More** under **Identities & Trusted Certificates**.
2. Select your Digital ID from the list.
3. Click **Certificate Details**.
4. Check the following fields.

| Field | What to check |
| --- | --- |
| Subject | The certificate holder's name and details match yours. |
| Issuer | The issuing authority is part of the TUC-CA certificate chain. |
| Valid From / Valid To | The current date is within the certificate's validity period. |
| Serial Number | Keep this identifier available when contacting the administrator about the certificate. |
| Key Usage | The certificate supports digital signing. |

![Certificate Details fields for the holder, issuer, validity period, and key usage](/media/digital-signature-digital-id-certificate-details.webp)

Key fields in Certificate Details to check before signing.

Even within its validity period, a certificate may be unusable if it has been revoked or its chain cannot be verified. See [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate).

## Expected result

- Your Digital ID appears in the **Digital IDs** list in Adobe Acrobat.
- The **Subject** matches your name and the certificate is within its validity period.
- You can proceed to [Digitally sign a PDF in Adobe Acrobat](/en/digital-signature/sign-pdf-adobe-acrobat).

## Security precautions

- Keep your `.p12` file and password private.
- Never upload your `.p12` file to an unauthorized signing or file conversion site.
- Use your own Digital ID when signing.
- If you suspect the file or password was exposed, contact the certificate administrator immediately so they can investigate or revoke the certificate.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| You cannot add the Digital ID file | Check the file, password, and whether the file is damaged. Contact the administrator if the problem persists. |
| Your Digital ID does not appear | Repeat the import steps and restart Adobe Acrobat. If several IDs appear, verify that you have selected your own certificate. |
| Certificate Expired | Stop using that certificate to sign. Contact the office responsible for renewing or reissuing certificates under the TUC-CA process. |
| Not Trusted | Follow [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate). Only trust certificates whose source you can verify. |
| You forgot the Digital ID password | Contact the certificate issuer or administrator. Avoid untrusted file decryption tools. |

## Related documentation

- [Digitally sign a PDF in Adobe Acrobat](/en/digital-signature/sign-pdf-adobe-acrobat)
- [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate)
- [Validate and troubleshoot digital signatures in Adobe Acrobat](/en/digital-signature/validate-signature-troubleshooting)
- [Register digital IDs (Adobe Acrobat Help)](https://helpx.adobe.com/acrobat/desktop/protect-documents/manage-digital-ids/register-ids.html)
- [RMUTL Help Desk article 17 (H017, Thai)](https://help.rmutl.ac.th/knowledgebase.php?article=17)

## Contact

- **Support office** Information Systems Development Unit, Office of Academic Resources and Information Technology
- **Phone** 053-921444 ext. 1579
- **Report an issue or track a ticket** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## Revision history

| Version | Date | Details |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | English translation of Thai version 1.0.2 |
