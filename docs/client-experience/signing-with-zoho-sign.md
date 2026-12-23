---
title: Signing with Zoho Sign
parent: What your client sees
nav_order: 16
group: accepting
description: Know what a client sees when a quote asks for a Zoho Sign signature after acceptance.
---

# Signing with Zoho Sign

When you connect Zoho Sign and use it for a quote, the client signs the quote as a document straight after accepting it. This article describes the client's side. To connect Zoho Sign, see [Integrations]({{ "/docs/integrations/" | relative_url }}).

## How the client knows

On a quote that uses Zoho Sign, the confirm button in the acceptance dialog reads **Accept & Sign** instead of **I Accept**. Everything before that point is the same as any other quote.

## Signing on a computer

1. The client fills in the acceptance dialog and clicks **Accept & Sign**.
2. The dialog stays open and shows "Preparing signature…".
3. The dialog shows "Your proposal has been accepted." and "Please sign below to complete the process."
4. The Zoho Sign document opens inside the dialog.
5. The client signs in the Zoho Sign document.
6. The dialog shows **Signature Complete**, "Your proposal has been accepted and signed. Thank you!", with a button to close it.

If the document has not loaded after a few seconds, a line shows under it: "Having trouble? Click here to sign in a new window". The link opens the same document in a new window.

## Signing on a phone

On a phone or a narrow browser window the Zoho Sign document opens in a new browser tab instead of inside the dialog.

1. The client clicks **Accept & Sign**.
2. A new tab opens with the Zoho Sign document.
3. The quote page shows "Signing opened in a new tab" and "Complete your signature in the new tab, then return here."
4. The client signs in the new tab and returns to the quote.
5. The client taps **Done**. The page reloads.

{: .note }
A client who leaves before signing can open the quote link again and use **Complete Your Signature**. See "Coming back later" below.

## The quote is accepted before it is signed

Acceptance and signing are two steps. The quote is accepted when the client clicks **Accept & Sign**. The signature follows. If the client stops before signing, the quote is still accepted.

### If the client declines or postpones

If the client declines in the Zoho Sign document, or chooses to sign later, the dialog shows **Proposal Accepted** and "You chose not to sign at this time. A signature request will be sent to your email."

{: .warning }
No new signature request is emailed for a document that was opened on the page. A client who chose to sign later can open the quote link again and use **Complete Your Signature**. If the client declined, contact them yourself.

### If the signing document cannot be opened

The dialog shows **Proposal Accepted** and a sentence that says what happened:

| The sentence ends | Meaning |
|---|---|
| "A signature request has been sent to your email." | Zoho Sign has emailed the client the document to sign. |
| "A signature request has already been sent to your email." | A request was emailed earlier and is still open. |
| "We could not open the signing window just now. Please revisit this page in a few minutes to sign." | The client opens the quote link again and uses **Complete Your Signature**. |
| "Your signature request is being prepared. Please check your email or revisit this page in a few minutes." | The request was still being created. |
| "We could not start the e-signature just now. Your provider will contact you to complete signing." | No signature request exists. Contact the client to complete signing. |

## Coming back later

When the client opens the quote link again, the accepted page shows the state of the signature:

| State | What the client sees |
|---|---|
| Not yet signed | A **Complete Your Signature** button. It opens the signing document as above. |
| Signed | A green **Signed** marker with the date. |
| Declined, or the signing request ran out | "Signature pending — a request has been sent to your email". There is no button; contact the client. |

## Related

- [The acceptance dialog]({{ "/docs/client-experience/acceptance-dialog/" | relative_url }})
- [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
- [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }})
- [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }})
