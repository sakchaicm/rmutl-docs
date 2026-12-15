---
doc_id: DOCS-DSG-HT-002
title: Digitally sign a PDF in Adobe Acrobat
description: Sign a PDF with your TUC-CA Digital ID using Use a certificate, choose a signature appearance, save the file, and validate the signature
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
- H018
- H013
original_author_ref: Information Systems Development Unit, Office of Academic Resources and Information Technology, RMUTL (Help Desk article 18, updated 2026-10-20, and article 13, 2024 update)
tags:
- digital-signature
- tuc-ca
- adobe-acrobat
- pdf
keywords:
  - Adobe Acrobat
  - Sign PDF
  - Digital Signature
  - Use a Certificate
  - TUC-CA Digital ID
translated_from_version: '1.0.2'
audience:
- staff
- lecturer
slug: sign-pdf-adobe-acrobat
---

## Goal

Use your TUC-CA Digital ID to sign a PDF so the recipient can verify who signed it and whether it changed after signing. Follow this guide for memos, agreements, official records, and other PDFs that your office requires you to sign digitally.

> **Use Digitally sign under Use a certificate.** This embeds certificate information that the recipient can verify. A signature image or a mark added with **Fill & Sign** alone does not create a certificate-based digital signature.

## Before you start

- An up-to-date version of Adobe Acrobat Reader or Adobe Acrobat
- A TUC-CA Digital ID (`.p12`) imported into Adobe Acrobat. If you have yet to import it, see [Prepare Adobe Acrobat for digital signing](/en/digital-signature/prepare-adobe-acrobat-digital-id).
- The password for your Digital ID
- A certificate that is within its validity period and has not been revoked
- A PDF you have checked on every page
- Your own signature image in `.png` or `.jpg` format, if you want to use one

RMUTL staff can obtain university-provided software through [RMUTL Software Download](https://download.rmutl.ac.th/).

## Steps

### Open the PDF and select the signing tool

1. Open Adobe Acrobat and select **Menu → Open** or press `Ctrl + O`.
2. Select the PDF you want to sign.
3. Read every page and check the signer's name and the location of the signature field.
4. Select **All tools → Use a certificate**. If the tool is hidden, click **View more**.
5. Click **Digitally sign**. If Acrobat displays instructions for drawing the signature box, click **OK**.

![Menu path from All tools to Use a certificate and Digitally sign, with View more for additional tools](/media/digital-signature-open-digital-signing-tool.webp)

Menu path for certificate-based signing.

Finish editing before you sign. Changes made after signing can cause validation to fail.

### Place your signature

1. Scroll to the page with the signature field.
2. Click and drag a rectangle where the signature should appear.
3. Release the mouse button when the rectangle is the right size.

Keep the rectangle within the signature field and clear of important text. Leave room for the next signer if the document requires multiple signatures.

![A signature rectangle placed in the signing area below the text of a sample PDF](/media/digital-signature-place-signature-box.webp)

Example of where to place the signature rectangle on a PDF.

### Select your Digital ID

1. In **Sign with a Digital ID**, select your Digital ID.
2. Check the certificate holder's name and confirm that TUC-CA issued the certificate.
3. Click **Continue**.

If your Digital ID is missing from the list, import it as follows.

1. Click **Configure New Digital ID** or **Configure Digital ID**.
2. Select **Use a Digital ID from a file**, then click **Continue**.
3. Click **Browse** and select your `.p12` file.
4. Enter the password in **Enter the Digital ID password** and click **Continue**.
5. Check the name, institution, and expiration date Acrobat displays, then select that Digital ID to sign.

> **Use the certificate issued by TUC-CA.** For documents that require a TUC-CA certificate, a self-signed Digital ID cannot satisfy the university requirement.

### Choose the signature appearance

The appearance controls what readers see on the page. The certificate verifies the signer's identity.

1. In **Sign as**, choose an existing appearance or click **Create** to make a new one.
2. Choose what to display.

    | Option | What appears |
    | --- | --- |
    | Text | The signer's first and last name as text |
    | Draw | A signature drawn with a mouse or pen |
    | Image | A signature image from a `.png` or `.jpg` file |
    | None | Signature details without an image |

3. If you select **Image**, click **Browse** and choose your signature image.
4. Choose the details to display, such as **Name**, **Date**, or **Distinguished Name**, and select Arabic or Thai numerals as needed.
5. Give the appearance a reusable name, such as `RMUTL Digital Signature`.
6. Check the preview and click **Save**.

Depending on the Acrobat version, you may see options named **Name**, **No graphic**, **Imported graphic**, or **Configure Text** for the same appearance settings.

You can create an appearance in advance. Select **Menu → Preferences → Signatures**, click **More** under **Creation & Appearance**, then select **New** under **Appearances**.

### Confirm the signature

1. In **Sign as**, check the Digital ID holder's name and signature preview again.
2. Enter your password in **Enter the Digital ID PIN or Password**.
3. Set **Lock document after signing** according to the signing order.
    - Select it if you are the final signer and your office requires the document to be locked.
    - Leave it clear if other people still need to sign. A locked document prevents them from adding signatures.
4. Click **Sign**.

### Save the signed PDF

1. Select a folder in the save dialog.
2. Save the signed copy under a new name such as `Agreement_Signed.pdf`. Keep the original as `Agreement_Original.pdf`.
3. Click **Save**.
4. Wait for Acrobat to finish signing and saving.

## Expected result

- Your signature appears inside the rectangle you drew, using the selected appearance.
- The status bar shows the signing status and the **Signature Panel** button.
- Your signature passes validation when you open **Signature Panel** and select **Validate Signatures**.

Before sending the document, check the details.

1. Open **Signature Panel**.
2. Select your signature and click **Validate Signature**.
3. Open **Signature Properties** and click **Show Signer's Certificate**.
4. Check the signer's name, signature validity, document integrity, certificate chain trust, and certificate revocation status if Acrobat can verify it.

If Acrobat reports **Not Trusted**, check whether TUC-CA trust is configured on that computer. See [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate).

## Precautions

- Keep your `.p12` file and its password private. Sign documents yourself.
- Read the document before signing.
- Keep the document's contents intact after signing.
- Send the signed PDF directly. Printing and rescanning it produces a file without the original verifiable digital signature.
- When multiple people need to sign, follow your office's signing order and lock the document only after all signatures are in place.

## Troubleshooting

| Problem | What to do |
| --- | --- |
| Your Digital ID is missing | Add your `.p12` file by following [Prepare Adobe Acrobat for digital signing](/en/digital-signature/prepare-adobe-acrobat-digital-id). |
| Acrobat cannot use your Digital ID | Check the password, make sure the file is intact, and verify that your user account can open it. |
| The certificate has expired | Contact the administrator to obtain a new certificate through the TUC-CA process. |
| The signature appearance is wrong | Adjust **Signature Appearance** and sign again from the original file. |
| Acrobat reports Signature Not Trusted | Configure TUC-CA trust and check the certificate chain. |
| The next signer cannot add a signature | Check for a document lock or editing restrictions. If the document is already locked, start from the original and sign again in order. |
| Acrobat reports changes after signing | Review the details in [Validate and troubleshoot digital signatures in Adobe Acrobat](/en/digital-signature/validate-signature-troubleshooting). |

## Related documentation

- [Prepare Adobe Acrobat for digital signing](/en/digital-signature/prepare-adobe-acrobat-digital-id)
- [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate)
- [Validate and troubleshoot digital signatures in Adobe Acrobat](/en/digital-signature/validate-signature-troubleshooting)
- [Add digital signatures (Adobe Acrobat Help)](https://helpx.adobe.com/acrobat/desktop/e-sign-documents/fill-sign-documents/add-digital-sign.html)
- [Personalize digital signatures (Adobe Acrobat Help)](https://helpx.adobe.com/acrobat/desktop/e-sign-documents/fill-sign-documents/personlize-digital-sign.html)
- [RMUTL Help Desk article 18 (H018, Thai)](https://help.rmutl.ac.th/knowledgebase.php?article=18)
- [RMUTL Help Desk article 13 (H013, Thai)](https://help.rmutl.ac.th/knowledgebase.php?article=13)

## Contact

- **Support office** Information Systems Development Unit, Office of Academic Resources and Information Technology
- **Phone** 053-921444 ext. 1579
- **Report an issue or track a ticket** [RMUTL Help Desk](https://help.rmutl.ac.th/)

## Revision history

| Version | Date | Details |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | English translation of Thai version 1.0.2 |
