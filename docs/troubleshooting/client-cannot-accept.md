---
title: The client cannot click Accept
parent: Troubleshooting and FAQ
nav_order: 5
group: client
description: Find out what is holding the Accept button back on your client's page and talk them through it, or record the acceptance for them.
---

# The client cannot click Accept

## What you see

Your client says the **Accept This Proposal** button (**Accept Proposal** in the side panel and on a phone) is greyed out, nothing happens when they click it, the **I Accept** button in the form stays off, or a message appears after they confirm.

## Why it happens

Accepting takes up to four steps. The button stays off until the step before it is done.

1. **Confirm the configuration**, if the quote has choices.
2. **Tick the agreement box.**
3. **Fill in the acceptance form.**
4. **Click I Accept.**

## What to do

### Step 1: the client has not confirmed their choices

This applies when the quote has an optional item, an optional section, a quantity the client can change, or a choose-one section or group.

The client makes their choices and then clicks **Confirm Configuration** in the **Next Steps** part of the page. The button changes to "Configuration Saved ✓". Until then the page says "Please confirm your configuration above before accepting."

If the client changes anything afterwards, such as a tick, a quantity, an option or a term, the confirmation is withdrawn and they must click **Confirm Configuration** again. This makes sure the price they accept is the price they confirmed.

If confirming fails, the client sees "Unable to save your configuration. Please check your connection and try again." Ask them to reload the page and try again.

![Next Steps on the client page with Confirm Configuration above a grey Accept This Proposal button]({{ "/assets/images/screenshots/troubleshooting/client-cannot-accept/01-confirm-configuration.png" | relative_url }}){: width="2720" height="1720" loading="lazy" }
*The client clicks 1 first. Until then the reason shows in 2 and the Accept button, 3, stays off.*
{: .qo-shot }

### Step 2: the agreement box is not ticked

Above the Accept button is a checkbox: "I have reviewed and agree to accept this proposal." If you have set up terms and conditions, it reads "I have reviewed the Terms & Conditions and agree to accept this proposal." The Accept button works only when it is ticked.

### Step 3: the acceptance form is incomplete

Clicking Accept opens a form titled **Confirm Acceptance**. **I Accept** stays off until all of these are done:

- **Full Name** is filled in.
- **Email Address** is filled in with a valid address.
- The box "I certify that I have the authority to sign this proposal on behalf of the listed organization." is ticked.
- Every extra field you have marked as required is filled in. You define these under **Settings → Quotes → Acceptance Form Fields**.

**Title / Role** is optional.

If you use ZohoSign e-signatures, the button reads **Accept & Sign** instead of **I Accept**.

### A message appears after the client confirms

| The client sees | What it means | What to do |
|---|---|---|
| "This quote has been updated. Please reload the page to see the latest version." | You sent a newer version while their page was open. | The page reloads onto the new version. They review and accept that one. |
| "This proposal has expired." | The valid-until date passed. | Revise the quote and send the new version. See [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }}). |
| "This proposal has already been accepted." | It was already accepted, perhaps by a colleague of theirs or recorded by your team. | Nothing. Open the quote to see the acceptance record. |
| "Proposal not found." | The quote was archived while their page was open. | Restore it from the **Archived** tab if that was a mistake. |
| "This quote has options to confirm. Please reload this page, confirm your selection, then accept." | Their confirmed choices were not on record. | They reload, click **Confirm Configuration**, then accept. |
| "Too many attempts. Please try again later." | Too many tries in a short time. | They wait a while and try again. |
| "Something went wrong. Please check your internet connection and try again." | The page got no answer. | They check their connection, reload and try again. |

### There is no Accept button at all

- **The quote has expired.** The client sees an expiry notice instead of the quote.
- **The quote is already accepted.** The page shows "Proposal Accepted" and the date.
- **You are looking at Preview or the review link.** Both show the client's page with acceptance switched off, and a banner at the top says so. Only the client link can accept.

![Accepted client page with the Accepted marker outlined in the price card]({{ "/assets/images/screenshots/troubleshooting/client-cannot-accept/05-proposal-accepted.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*An accepted quote shows Accepted where the button was.*
{: .qo-shot }

### Record the acceptance yourself

If the client has told you by phone, by email or in person that they accept, you can record it:

1. Open the quote (status **Sent** or **Viewed**) and click **Mark as accepted…**.
2. Choose how the customer accepted and the date, and describe what happened. This note is saved with the acceptance record under your name and cannot be edited later.
3. If the customer wants different choices from the ones offered, tick **The customer chose a different configuration than offered** and set them.
4. Confirm. This cannot be undone.

The quote becomes **Accepted** and everything that follows a client's own acceptance runs: the Syncro push if it is automatic, procurement, the order tracker, notifications and webhooks. The record shows that your team entered it on the customer's behalf. No signature is captured and no e-signature request is sent.

Anyone who can edit the quote can do this. Accepting a quote whose expiry date has passed needs a Manager or Admin.

## What is different on the beta channel

### The reason is always shown

{% include beta.html since="1.22.56" %}

On the beta channel an Accept button that is not ready is a grey button with a padlock, and the reason is written beside it all the time: either the confirm-your-configuration message, or "Please tick the box above to confirm you have reviewed this proposal. Then you can accept it." On the stable channel the button is simply greyed out until the box is ticked.

### Items that need an acknowledgement

{% include beta.html since="1.22.56" %}

If you ticked **Client must acknowledge this item** on a line, the acceptance form lists each such item the client has selected under "Please confirm each of these", with a counter. **I Accept** stays off until every one is ticked. If one is missed, the client sees "Please tick each item listed before accepting."

### Clearer messages for missing fields

{% include beta.html since="1.22.56" %}

When a required field is missing, the beta channel shows the real reason, for example "The PO Number field is required". The stable channel shows the general "check your internet connection" message in that case. If a client on the stable channel sees that message repeatedly, ask them to check that every field marked with a star is filled in.

## Related

- [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }})
- [Record an acceptance yourself]({{ "/docs/after-acceptance/record-acceptance-manually/" | relative_url }})
- [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }})
- [Totals on the client page differ from the quote builder]({{ "/docs/troubleshooting/totals-differ-from-builder/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
