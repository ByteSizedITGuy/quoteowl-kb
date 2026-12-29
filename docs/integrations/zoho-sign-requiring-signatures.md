---
title: Choose which quotes need a signature
parent: Integrations
nav_order: 8
group: zoho
description: Require an electronic signature on every quote or only on some, and know what the client goes through to sign.
---

# Choose which quotes need a signature

Once Zoho Sign is connected, you decide which quotes ask the client for a signature. One switch sets the rule for every quote, and each quote can make an exception.

## Before you start

Zoho Sign must be set up. See [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }}).

## The rule for every quote

The switch **Enable ZohoSign e-signatures on accepted proposals**, under **Settings**, **Integrations** tab, **ZohoSign E-Signature**, is the rule for all quotes:

- **Ticked:** every quote asks for a signature, unless the quote says otherwise.
- **Unticked:** no quote asks for a signature.

There is no separate "optional by default" setting.

![ZohoSign E-Signature card on the Integrations tab with the box for signatures on accepted proposals marked]({{ "/assets/images/screenshots/integrations/zoho-sign-requiring-signatures/01-rule-for-every-quote.png" | relative_url }}){: width="2720" height="1612" loading="lazy" }
*On the Integrations tab, 1, the box at 2 sets the rule for every quote.*
{: .qo-shot }

## The exception for one quote

1. Open the quote in the quote builder. It must be saved first.
2. At the top, find the **E-Signature** dropdown. It appears only while Zoho Sign is switched on.
3. Choose:

| Choice | Effect |
|---|---|
| **E-Signature: Default** | Follow the switch in Settings. |
| **E-Signature: Required** | Ask for a signature on this quote. |
| **E-Signature: Disabled** | Do not ask for a signature on this quote. |

It saves at once.

{: .important }
The choice is fixed when you finalize the quote. Once the client has the quote, the dropdown is locked: "The client has this quote, so its e-signature setting is fixed. Revise the quote to change it."

{: .note }
"Required" means the client is asked to sign. It does not hold back the acceptance. The quote is accepted when the client clicks the accept button, and signing follows.

## What the client goes through

1. On a quote that needs a signature, the button in the acceptance dialog reads **Accept & Sign**.
2. After they click it, the quote is accepted and the signing document opens on the quote page. On a phone it opens in a new tab.
3. The client signs. The page reads "Your proposal has been accepted and signed. Thank you!"

If the signing document cannot be opened on the page, or the client chooses not to sign right then, Zoho Sign emails them a signature request. The page tells them so. When they come back to the quote link later, a **Complete Your Signature** button is waiting.

The signer is the person who filled in their name and email when accepting.

## What they sign

A PDF of the quote showing the configuration they accepted: the options they chose, without the items they declined.

### Acknowledged items on the signed document
{% include beta.html since="1.22.56" %}

When the quote has items the client had to acknowledge, the PDF sent for signature lists them.

## When no signature is requested

- Zoho Sign is switched off in Settings, even if the quote was finalized with a signature required.
- The quote is set to **E-Signature: Disabled**.
- A team member recorded the acceptance with **Mark as accepted…**. Collect a signature another way if you need one.

## Related

- [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }})
- [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }})
- [Signing with Zoho Sign]({{ "/docs/client-experience/signing-with-zoho-sign/" | relative_url }})
