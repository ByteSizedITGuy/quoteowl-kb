---
title: Finalize a quote
parent: Building and sending quotes
nav_order: 27
group: send
description: Finalize a draft so the client's copy is frozen and gets its link, and know what is locked afterwards and what you can still change.
---

# Finalize a quote

Finalizing turns a draft into the document your client will receive. QuoteOwl freezes a copy of the quote exactly as it stands and creates the client's link to it. From that moment the client's copy cannot be edited, by you or by anyone else, so what the client reads and accepts is exactly what you finalized.

Finalizing does **not** email the client. You send the quote as a separate step.

## Before you finalize

**Finalize & Generate Link** appears in the action bar when the quote:

- is a **Draft**,
- has been saved, with no unsaved changes, and
- has at least one line item.

If the button is not there, the quote is not ready: wait for **Saved** in the totals bar (or click **Save**), make sure the quote has at least one line item, and give any credit line an amount.

Check before you click:

- **Preview** the quote. The preview shows what the client will see.
- The client, the title, the **Issue Date** and the **Expires** date are right.
- The address under the client is where the quote should go.
- Optional items and sections start the way you intend.
- Content blocks, ROI blocks, the Cost Summary and display options are as you want them.

![Draft quote with the client, title, dates, Saved label and Finalize and Generate Link button marked in order]({{ "/assets/images/screenshots/quotes/finalize-a-quote/01-check-and-finalize.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 preview the quote, check 2 the email address, 3 the title, 4 the issue date and 5 the expiry date, make sure it says Saved, 6, then finalize, 7.*
{: .qo-shot }

## Finalize

1. Click **Finalize & Generate Link**.
2. One of three things happens:
   - **The quote is finalized.** A window opens titled **Quote Finalized** with the client link. The quote's status becomes **Sent**.
   - **The quote needs internal approval.** A dialog asks for a reason for your approvers. See [Approvals]({{ "/docs/quotes/approvals/" | relative_url }}). The quote is finalized when an approver approves it.
   - **The quote is refused,** with a message saying why (see below).
3. From the **Quote Finalized** window you can copy the client link or click **Send Email to Client**. See [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }}).

![Quote Finalized window over the quote, with the client link, Copy and Send Email to Client]({{ "/assets/images/screenshots/quotes/finalize-a-quote/02-quote-finalized-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Finalizing does not send an email. 1 copies the client link, 2 emails it to the client.*
{: .qo-shot }

{: .note }
The status **Sent** means the quote is finalized and has a client link. It does not by itself mean an email went out. The quote's **Activity** shows "Email sent to client" when one did.

## Why a quote can be refused

| Message is about | What to do |
|---|---|
| Credits larger than the charges the client always pays | Lower the credit, or make more of the charges certain. See [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }}). |
| A line whose total is negative | Fix the line's price or discount. |
| A line item change that has not been saved | Click **Save**, then finalize again. |

### Checks added in the beta

{% include beta.html since="1.22.56" %}

| Message is about | What to do |
|---|---|
| A line that requires an acknowledgement but would not be shown to the client | Move the line or switch the acknowledgement off. See [Item acknowledgement]({{ "/docs/quotes/item-acknowledgement/" | relative_url }}). |
| A client-visible attachment whose file is missing | Remove the attachment or upload it again. See [Attachments]({{ "/docs/quotes/attachments/" | relative_url }}). |

## What is frozen

Everything the client reads is part of the frozen copy:

- the title, the notes, the issue date, the quote number and the expiry date,
- every line item, section, price, discount, optional setting and quantity limit,
- content blocks, ROI blocks and the Cost Summary,
- the totals, savings and card layout display options and the note under the totals,
- the client's name and email address, and the client's logo,
- your branding as it was at that moment,
- the acceptance form fields and the e-signature setting.

Later changes to your catalog, your branding, the client record or a content block in the library do **not** reach a quote that is already finalized.

The builder shows a banner: "This quote has been finalized and sealed. To make changes, use Revise Quote." The form is dimmed, and **Save** is replaced by **Revise Quote**.

![Finalized quote with a yellow sealed message, a dimmed form and a Revise Quote button]({{ "/assets/images/screenshots/quotes/finalize-a-quote/03-sealed-quote.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 says the quote is sealed and the form is dimmed. 2 starts a new version when something must change.*
{: .qo-shot }

## What you can still change

These do not alter the client's copy, so they stay available:

- **Follow-up Reminders** for this quote.
- The **Order Tracker** switch.
- The **Auto-push** override.
- Sending or resending the email, and creating or revoking the review link.
- Tagging an outcome, archiving, expiring.

## Change a finalized quote

Click **Revise Quote**. QuoteOwl creates the next version as a draft with everything copied across. Edit it, finalize it and send it. See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).

## What "sealed" means for you

- The client cannot be shown anything other than what you finalized.
- An accepted quote keeps a permanent record of exactly what was accepted.

## Related

- [Approvals]({{ "/docs/quotes/approvals/" | relative_url }})
- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
