---
title: Signed documents with Zoho Sign
parent: After a quote is accepted
nav_order: 22
group: more
description: Follow a quote's signature after acceptance, email copies of the signed document and download the signed PDF.
---

# Signed documents with Zoho Sign

When a quote requires a signature, the client signs through Zoho Sign after accepting. This page covers what happens after acceptance: how you learn the document was signed, who gets a copy, and where to download the signed PDF.

To set Zoho Sign up, see [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }}).

## Acceptance comes first

Accepting and signing are two separate events.

- When the client clicks Accept, the quote is accepted. The procurement order, billing and everything else start at once. None of it waits for the signature.
- Signing follows. Signing does not accept a quote, and a missing signature does not undo an acceptance.
- A problem with the signature never blocks acceptance.
- An acceptance you record yourself sends no signature request.

## What the client does

After clicking Accept, the client is shown the signing step on the quote page. If the signing window cannot be opened, or the client chooses not to sign there and then, a signature request is sent to their email instead.

When the client opens the quote link again later, they see one of:

- A **Complete Your Signature** button, while the signature is outstanding.
- "Signed on {date}", once signed.
- "Signature pending — a request has been sent to your email", when the request was declined or has expired.

## How you learn the result

The person who created the quote is emailed straight away. No setting is needed.

| Event | Subject |
|---|---|
| Signed | Quote '{title}' has been signed |
| Declined | Quote '{title}': signature declined |
| Expired | Quote '{title}': signature request expired |

Each email has a link to the quote.

## See the signature status on a quote

You need the QuoteOwl **Admin** role.

Open the accepted quote. The **E-Signature Status** panel shows:

- **Status:** **In Progress**, **Signed**, **Declined**, **Expired** or **Recalled**.
- The signer's name and email.
- When the request was sent, and when it was completed.

The status updates by itself. Zoho Sign tells QuoteOwl when something changes, and QuoteOwl also checks outstanding requests regularly.

## Download the signed PDF

1. Open the accepted quote.
2. In **E-Signature Status**, click **Download Signed PDF**. The button appears once the status is **Signed**.

If you see "The signed PDF for this signature request could not be retrieved right now", try again a little later.

{: .warning }
In rare cases the panel offers **Download unverified earlier copy**, with a note that the copy could not be matched to this signature request. It may be a different document. Open it and confirm the client, the signer and the date before you rely on it.

## Email copies of the signed document

QuoteOwl can email the signed PDF to the people who need it. All four switches are off until you turn them on.

1. Go to **Settings** and open the **Integrations** tab.
2. In **ZohoSign E-Signature**, find "When the client signs, email a copy of the signed document to:".
3. Tick any of:
   - **The signer**
   - **The quote's owner**
   - **The acceptance notification list**
   - **The reseller (reseller quotes only)**

   ![Settings page, Integrations tab, with the four email copy boxes in the ZohoSign E-Signature section numbered]({{ "/assets/images/screenshots/after-acceptance/signed-documents/03-email-signed-copies.png" | relative_url }}){: width="2720" height="2226" loading="lazy" }
   *On the Integrations tab, 1, tick who gets a copy: the signer, 2, the quote's owner, 3, your notification list, 4, or the reseller, 5. All start off.*
   {: .qo-shot }

4. Save.

What each person receives:

- **The signer and the reseller** get a short message in your branding with the signed PDF attached. It has no links and no prices. Replies go to your contact email.
- **The quote's owner and the notification list** get the "has been signed" notice with the PDF attached and a link to the quote.

Things to know:

- Each address gets one email. Someone who is both on your team and an outside recipient gets the team version only.
- The quote's owner is always told at once that the quote was signed. **The quote's owner** switch adds a second email that carries the PDF.
- A copy is never sent without the PDF. If the signed PDF is not ready, QuoteOwl tries again several times over the following hours. If it still cannot get the PDF, nobody receives a copy. Download it from the quote and send it yourself.
- Zoho Sign may also send its own completion email to the signer. QuoteOwl does not control that email.

## Related

- [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }})
- [Choose which quotes need a signature]({{ "/docs/integrations/zoho-sign-requiring-signatures/" | relative_url }})
- [The acceptance email]({{ "/docs/after-acceptance/acceptance-notifications/" | relative_url }})
