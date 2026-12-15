---
doc_id: DOCS-DSG-HT-003
title: Set up trust for TUC-CA certificates in Adobe Acrobat
description: Import TUCTrustedCert.fdf, verify the certificate fingerprint, set only the trust you need, and check the certificate chain in Adobe Acrobat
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
- H014
original_author_ref: Information Systems Development Unit, Office of Academic Resources and Information Technology, RMUTL (Help Desk article 14, updated 2026-10-20)
tags:
- digital-signature
- tuc-ca
- trusted-certificate
- adobe-acrobat
keywords:
  - Adobe Acrobat
  - TUC-CA Certificate
  - Trusted Certificate
  - Certificate Fingerprint
  - Certificate Chain
translated_from_version: '1.0.2'
audience:
- staff
- lecturer
slug: trust-tuc-ca-certificate
---

## Goal

Configure Adobe Acrobat to trust the certificates from the Thai University Consortium Certification Authority (TUC-CA) that RMUTL uses to validate digital signatures on university PDFs.

Follow these steps when you first set up Acrobat, when you change computers, or when the university announces a change to its CA or certificates.

If trust is not set up, Acrobat may display these messages when you open a signed document.

- At least one signature has problems
- Signature validity is UNKNOWN
- The signer's identity is unknown
- The signer's certificate is not trusted

These messages can have several causes. Always check the signature details before deciding how to resolve the warning.

## Before you start

- Adobe Acrobat Reader or Adobe Acrobat with digital signature support
- `TUCTrustedCert.fdf` from a university-approved channel
- The CA certificate fingerprint, confirmed by the administrator through a channel separate from the file download
- A test PDF signed digitally with a TUC-CA certificate
- An internet connection to check certificate revocation status

The two file types serve different purposes.

| File | Purpose | Password required? |
| --- | --- | --- |
| Digital ID (`.p12`) | Contains the private key the signer uses to sign documents | Yes |
| Trusted Certificate (`.fdf`) | Imports certificate information used to check whether a digital signature can be trusted | No |

## Steps

### Download the certificate file

1. Open Microsoft Edge or Google Chrome.
2. Download [TUCTrustedCert.fdf](https://e-office.rmutl.ac.th/TUCTrustedCert.fdf) from the university's e-Office system.
3. Save the file somewhere easy to find, such as Downloads.
4. Confirm that the filename is `TUCTrustedCert.fdf`.

Use files from university-approved channels. Avoid copies sent by other people over email or chat.

### Open the file and verify the certificate before importing it

1. Open Adobe Acrobat and select **Menu → Open** or press `Ctrl + O`.
2. Select `TUCTrustedCert.fdf`. If the file is hidden, change the file type filter in the Open dialog.
3. In **Data Exchange File - Import**, check the sender and the list of certificates in the file.
4. Click **Certificate Details** and compare the following fields.

    | Field | What to check |
    | --- | --- |
    | Subject | The name of the organization that holds the certificate |
    | Issuer | The authority that issued the certificate |
    | Validity Period | The current date is within the certificate's validity period |
    | Key Usage | The certificate's intended use |
    | Fingerprint (SHA-256) | Every character matches the value independently confirmed by the administrator |

5. If the fingerprints differ or you cannot confirm the value, cancel the import and contact the administrator.

![Compare the fingerprint with the value confirmed through a separate channel. Proceed only if the values match and cancel if verification fails.](/media/digital-signature-check-tuc-ca-fingerprint.webp)

Deciding whether to import a certificate after comparing its fingerprint.

### Add the certificate and set its trust level

1. In **Data Exchange File - Import**, click **Add Contacts to List of Trusted Identities** or **Set Contact Trust**, depending on your version.
2. Select only the certificates you have verified. If Acrobat offers to accept the sender's trust settings automatically, review those settings before choosing that option.
3. In **Import Contact Settings**, select the **Trust** tab.
4. Set the options as follows.

    | Option | Setting |
    | --- | --- |
    | Use this certificate as a trusted root | Select only for a certificate that the administrator confirms the university has approved as a root CA. |
    | Signed documents or data | Select to validate signed documents. |
    | Certified documents | Select only if your workflow requires certified documents. |
    | Dynamic content | Leave clear. |
    | Embedded high privilege JavaScript | Leave clear. |
    | Privileged system operations | Leave clear. |

5. Click **OK**.
6. When Acrobat shows **Import Complete**, click **OK** or **Close**.

> **Reserve Trusted Root for a verified root CA.** Leave this setting off for an individual's certificate or for any CA whose source you cannot verify, even if enabling it would clear a warning.

### Check the Trusted Certificates list

1. Select **Menu → Preferences → Signatures**.
2. Under **Identities & Trusted Certificates**, click **More**.
3. Select **Trusted Certificates**.
4. Check that the imported TUC-CA certificate appears in the list.
5. Select the certificate and click **Certificate Details**.
6. Click **Edit Trust** to verify that the trust level matches the one you set.

If the certificate is missing, repeat the import or contact the administrator.

### Check the certificate chain

The certificate chain links the signer's certificate to a trusted CA. It typically runs from a root CA, through an intermediate CA if there is one, to the signer's certificate. Refer to the names and order that Acrobat actually displays.

1. Open a PDF signed with a TUC-CA certificate.
2. Open the **Signatures** panel and select the signature you want to check.
3. Open **Signature Properties** and click **Show Signer's Certificate**.
4. Select **Certification Path** or **Certificate Path**.
5. Check that the signer's certificate chains to the verified CA without errors.
6. Check the expiration date, intended usage, and revocation status.

![Example certificate path showing a root CA, an intermediate CA if present, and the signer's certificate](/media/digital-signature-check-tuc-ca-certification-path.webp)

Order of certificates shown in Certification Path.

### Test signature validation

1. Open a signed PDF.
2. Select **All tools → Use a certificate**.
3. Click **Validate all signatures**.
4. Check the results in the **Signatures** panel and open **Signature Properties** for details if needed.

## Expected result

- The TUC-CA certificate appears in **Trusted Certificates** with the intended trust settings.
- The test document shows **Signed and all signatures are valid**.
- **Signature Properties** confirms that the document has not changed after signing and that the signer's certificate chains to a trusted CA.

Check the details of any timestamp or revocation warning before accepting a document. A green check mark and a trusted TUC-CA certificate are part of validation. Check each document and its signatures individually.

## Security precautions

- Obtain the certificate through a university-approved channel and verify the fingerprint before setting trust.
- Leave **Embedded high privilege JavaScript** and **Privileged system operations** off unless there is a specific need.
- Keep revocation checking enabled, even when validation cannot complete.
- Keep Acrobat's Enhanced Security enabled when troubleshooting certificate validation.
- If a certificate looks suspicious, stop and contact the administrator.

## Troubleshooting

| Problem | Possible cause | What to do |
| --- | --- | --- |
| Certificate Not Trusted | Trust is missing or the certificate chain is incomplete. | Check **Trusted Certificates** and the certificate chain. |
| Signature Validity Unknown | Acrobat lacks some of the information needed for verification. | Inspect the certificate chain and signature details. |
| Certificate Expired | The certificate is past its expiration date. | Check the signing date, timestamp, and certificate status at the time of signing. |
| Certificate Revoked | The certificate has been revoked. | Hold the document and contact the administrator before accepting it. |
| Revocation Status Unknown | Acrobat could not check revocation information. | Check internet access and connectivity to the certificate revocation list (CRL) or Online Certificate Status Protocol (OCSP) service, or contact the administrator. |
| Acrobat cannot import the `.fdf` file | The file is damaged or incomplete, or the software does not support it. | Download it again from the university link and open it in Adobe Acrobat. |
| Invalid signature | The document may have been modified or validation may have encountered a problem. | Review **Signature Properties** and the document's change history. |

## Related documentation

- [Prepare Adobe Acrobat for digital signing](/en/digital-signature/prepare-adobe-acrobat-digital-id)
- [Digitally sign a PDF in Adobe Acrobat](/en/digital-signature/sign-pdf-adobe-acrobat)
- [Validate and troubleshoot digital signatures in Adobe Acrobat](/en/digital-signature/validate-signature-troubleshooting)
- [Set certificate trust level (Adobe Acrobat Help)](https://helpx.adobe.com/uk/acrobat/desktop/e-sign-documents/manage-digital-signatures/set-certificate-trust.html)
- [Validate digital signatures (Adobe Acrobat Help)](https://helpx.adobe.com/in/acrobat/desktop/e-sign-documents/manage-digital-signatures/validate-digital-sign.html)
- [RMUTL Help Desk article 14 (H014, Thai)](https://help.rmutl.ac.th/knowledgebase.php?article=14)

## Contact

- **Support office** Information Systems Development Unit, Office of Academic Resources and Information Technology
- **Phone** 053-921444 ext. 1579
- **Report an issue or track a ticket** [RMUTL Help Desk](https://help.rmutl.ac.th/)

Ask the administrator for the verified fingerprint through one of these channels so you can compare it before assigning trust.

## Revision history

| Version | Date | Details |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | English translation of Thai version 1.0.2 |
