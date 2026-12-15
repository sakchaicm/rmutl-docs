---
doc_id: DOCS-DSG-HT-004
title: Validate and troubleshoot digital signatures in Adobe Acrobat
description: Verify digital signatures on received PDFs, interpret Valid, Unknown, and Invalid results, and troubleshoot document changes and certificate problems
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
- H019
original_author_ref: Information Systems Development Unit, Office of Academic Resources and Information Technology, RMUTL (Help Desk article 19, updated 2026-10-20)
tags:
- digital-signature
- tuc-ca
- validation
- troubleshooting
- adobe-acrobat
keywords:
  - Adobe Acrobat
  - Validate Digital Signatures
  - Signature Properties
  - Expired Certificate
  - Digital Signature Troubleshooting
translated_from_version: '1.0.2'
audience:
- staff
- lecturer
slug: validate-signature-troubleshooting
---

## Goal

Before accepting or forwarding a PDF, check that it contains a verifiable digital signature, that the signer's identity matches the person named in the document, and that the document has not been modified after signing.

A visible signature image or name on the page is insufficient to establish validity. Check the digital signature in Adobe Acrobat, especially for memos, agreements, official records, and documents signed by multiple parties.

## Before you start

- An up-to-date version of Adobe Acrobat Reader or Adobe Acrobat
- The original PDF from the signer, before any printing, scanning, or file conversion
- A computer configured to trust TUC-CA, as described in [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate)
- An internet connection for checking certificate status through a certificate revocation list (CRL) or the Online Certificate Status Protocol (OCSP)

Recipients can validate a signature using the PDF and public certificate information. Keep the signer's private `.p12` file and password with the signer.

## Steps

### Open the document and read the status bar

1. Open Adobe Acrobat and select **Menu → Open** or press `Ctrl + O`.
2. Select the PDF you received.
3. Read the status bar at the top of the document. It may show **Signed and all signatures are valid**, **At least one signature has problems**, or **Signature validity is UNKNOWN**.

If you see a warning, review the validation details in the next steps before deciding whether the document is authentic.

### Validate every signature

1. Click the **Signatures** icon or the **Signature Panel** button.
2. Review the complete list of signatures, including signer names, signing order, dates and times, statuses, and any changes after signing.
3. Select **All tools → Use a certificate**, then click **Validate all signatures**.
4. Confirm if Acrobat prompts you.
5. Check the result for every signature in the document.

To validate an individual signature, right-click it or open **Options** and select **Validate Signature**.

![Menu path All tools, Use a certificate, then Validate all signatures to check every signature in the PDF](/media/digital-signature-validate-pdf-signatures.webp)

Menu path for validating every signature in the document.

### Review the signature details

1. In the **Signatures** panel, select a signature and choose **Show Signature Properties**.
2. Review the following fields.

    | Field | What it shows |
    | --- | --- |
    | Signature Validity | The result of signature validation |
    | Signer | The signer, whose name should match the document |
    | Signing Time | The date and time the document was signed |
    | Document Integrity | Whether the document changed after signing |
    | Certificate Status | The status of the signer's certificate |
    | Timestamp | The timestamp information used during validation |

3. Click **Show Signer's Certificate**.
4. Check **Subject**, **Issuer**, **Valid From**, **Valid To**, **Serial Number**, **Key Usage**, and **Certificate Fingerprint**.
5. Select **Certification Path** and verify that the signer's certificate chains to an RMUTL-approved TUC-CA authority without errors.

## Interpret the validation result

| Status | Meaning | What to do |
| --- | --- | --- |
| Valid | The signature meets the validation criteria. | Confirm the signer's name and review the document before accepting it. |
| Unknown | Acrobat could not complete all checks. | Check the certificate, trust settings, and revocation information. |
| Invalid | Validation failed. | Find the cause and hold the document until you can resolve it. |
| Warning / Has problems | One or more conditions require further review. | Open **Signature Properties** to see the details. |

![For Valid, review the signer and content. For Unknown, check the certificate. For Invalid, hold the document. For Warning, open Signature Properties.](/media/digital-signature-read-pdf-signature-status.webp)

What to do for each status Adobe Acrobat displays.

A green check mark shows the validation result. Follow your office's process to verify the contents of the document and the signer's authority to sign it.

## Troubleshooting

### Certificate Expired

Possible causes include a certificate that has expired, a signature added after it expired, a missing trusted timestamp, or incomplete historical validation information.

1. Open **Signature Properties** and click **Show Signer's Certificate**.
2. Compare **Valid From** and **Valid To** with the signing date and time.
3. Check for a trusted timestamp or Long-Term Validation (LTV) information.
4. If the document was signed after the certificate expired, ask the signer to sign it again using a current certificate.
5. If the certificate was valid when the document was signed, look at the timestamp and evidence of certificate status at the time of signing before deciding whether the signature is valid.

### Document Modified

Acrobat may show **Document has been modified since this signature was applied** or **Signature is invalid**.

Possible causes include changes to text or images, added or removed pages, and saving the file in another application after signing.

1. Open the **Signatures** panel and select the signature with the warning.
2. Select **View Signed Version** to see the document as it was when signed.
3. If **Compare Signed Version to Current Version** is available, use it to identify the changes.
4. If the changes were permitted, such as the next signer adding a signature or a user filling an editable form, the original signature may still be valid.
5. If the changes were unauthorized, contact the document owner to prepare the correct version and have it signed again.

Leave the original signature data intact when investigating an invalid result.

### Certificate Not Trusted

Acrobat may show **The signer's identity is unknown**, **The signer's certificate is not trusted**, or **Signature validity is UNKNOWN**.

Possible causes include missing TUC-CA trust settings, an incomplete certificate chain, or a CA certificate that does not match the one specified by the university.

1. Open **Show Signer's Certificate** and confirm that a TUC-CA certificate was used to sign the document.
2. Review **Certification Path**.
3. Check the **Trusted Certificates** list in Adobe Acrobat.
4. If trust has not been configured, follow [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate) and verify the fingerprint before setting trust.
5. Return to the document and click **Validate all signatures** again.

> **Verify the certificate before assigning trust.** Leave **Trusted Root** off for an individual's certificate and for any CA whose source you cannot verify.

### Revocation Status Unknown

Acrobat may be unable to reach the CRL or OCSP service because of a firewall, a proxy, or unavailable validation information.

1. Check your internet connection.
2. Verify that your computer's date and time are correct.
3. Check that Adobe Acrobat has network access.
4. Review the revocation details in the certificate dialog.
5. If you still cannot check the status, contact your system administrator or the office responsible for the certificate.

Keep revocation checking enabled while troubleshooting.

## Frequently asked questions

### Does a signature image mean the document was signed correctly?

The PDF must contain a digital signature that passes validation in Acrobat. A signature image alone cannot provide that information.

### Do I need the signer's .p12 file to validate a signature?

Recipients can check the signature using information in the PDF and the issuing authority's public certificate.

### Can I still use a document signed before the certificate expired?

It may still be valid. Check the signing time, timestamp evidence, certificate status, and your office's requirements.

### Does a later signature count as a change to the document?

Acrobat supports multiple signers in sequence. Adding the next signature is often a permitted change, depending on the signing restrictions and whether the document was locked.

### Can I verify the original signature after printing and rescanning a signed PDF?

Scanning creates a new file and discards the original digital signature data. Use the original signed PDF for validation.

## Checklist before accepting a document

- Open the original PDF in Adobe Acrobat.
- Confirm the number of signers and review every signature.
- Confirm that signature validation passes.
- Check the signers' names against the document.
- Confirm that the certificate chain leads to a trusted CA.
- Make sure the certificate and revocation status can be checked.
- Confirm that there were no unauthorized changes after signing.
- Check the timestamp if required.
- Keep the original signed PDF as evidence.

## Related documentation

- [Digitally sign a PDF in Adobe Acrobat](/en/digital-signature/sign-pdf-adobe-acrobat)
- [Set up trust for TUC-CA certificates in Adobe Acrobat](/en/digital-signature/trust-tuc-ca-certificate)
- [Validate digital signatures (Adobe Acrobat Help)](https://helpx.adobe.com/in/acrobat/desktop/e-sign-documents/manage-digital-signatures/validate-digital-sign.html)
- [Compare signed document versions (Adobe Acrobat Help)](https://helpx.adobe.com/acrobat/desktop/e-sign-documents/manage-digital-signatures/compare-versions.html)
- [RMUTL Help Desk article 19 (H019, Thai)](https://help.rmutl.ac.th/knowledgebase.php?article=19)

## Contact

- **Support office** Information Systems Development Unit, Office of Academic Resources and Information Technology
- **Phone** 053-921444 ext. 1579
- **Report an issue or track a ticket** [RMUTL Help Desk](https://help.rmutl.ac.th/)

If you cannot resolve a validation problem with the standard settings, contact the Help Desk before accepting the document.

## Revision history

| Version | Date | Details |
| --- | --- | --- |
| 1.0.0 | 2026-12-15 | English translation of Thai version 1.0.2 |
