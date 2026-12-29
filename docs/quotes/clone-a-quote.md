---
title: Clone a quote
parent: Building and sending quotes
nav_order: 34
group: after
description: Copy a quote into a new, independent draft to reuse its contents for another offer.
---

# Clone a quote

Cloning copies a quote into a brand-new draft. The copy is a separate quote with its own number and its own life: changing or sending it has no effect on the original.

## Clone or revise?

| You want to | Use |
|---|---|
| Change a quote the client already has, so the new one **replaces** it | [Revise]({{ "/docs/quotes/revise-a-quote/" | relative_url }}) |
| Make a **second, separate** offer, for the same client or another | Clone |
| Reuse a quote's line items for many future quotes | [Save it as a template]({{ "/docs/quotes/templates/" | relative_url }}) |
| Write a follow-on quote to a client who already accepted | Clone |

A revision takes over the original's client link. A clone never does.

From beta version 1.22.66 a quote cannot be cloned for an archived client or reseller. Restore the client first, or revise the quote. See [Clients]({{ "/docs/settings/clients/" | relative_url }}).

## Clone a quote

1. Open the quote. It can be in any status, including accepted.
2. Click **Clone Quote** in the action bar.

   ![Finalized quote with the Clone Quote button marked in the header]({{ "/assets/images/screenshots/quotes/clone-a-quote/01-clone-quote-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *Clone Quote is in the header, whatever the quote's status.*
   {: .qo-shot }

3. QuoteOwl creates the copy and opens it. Its title is "Copy of (original title)".
4. Change the title, and change the client if the copy is for someone else.

   ![Draft quote with a title starting Copy of, the client's Change link and a new quote number]({{ "/assets/images/screenshots/quotes/clone-a-quote/02-the-copy.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *1 change the title, 2 change the client if needed. The copy gets its own quote number, 3.*
   {: .qo-shot }

5. Edit, finalize and send it like any other quote.

## What is copied

| Copied | Not copied |
|---|---|
| The client | The status. The copy is always a **Draft**. |
| The title, with "Copy of" in front | The quote number, issue date and expiry. The copy gets its own. |
| Notes | Views, activity, emails and reminders sent |
| Sections and line items, with prices, discounts and optional settings | The acceptance, if the original was accepted |
| Content blocks, including changes you made to them on the original | The outcome tag |
| ROI blocks | The password and view limit |
| The Cost Summary settings and display options | |
| The acceptance form choices and e-signature setting | |

The copy belongs to you, whoever created the original.

### Attachments on a clone

{% include beta.html since="1.22.56" %}

Attachments are copied, but every file becomes **internal only** on the copy. A clone may be going to a different client, so nothing is shown to a client until you tick **Client can download** again. See [Attachments]({{ "/docs/quotes/attachments/" | relative_url }}).

## After cloning

- **Check prices.** The copy carries the original's prices. If the original is old, click **Sync all from catalog** to see what has changed in your catalog since. See [Sync a line from the catalog]({{ "/docs/quotes/sync-from-catalog/" | relative_url }}).
- **Check the client-specific wording** in notes and content blocks if you changed the client.
- **Check reminders and security.** The copy starts with reminders off and your site's default view limit.

![Line Items section of the copied quote with the Sync all from catalog button marked]({{ "/assets/images/screenshots/quotes/clone-a-quote/03-sync-all-from-catalog.png" | relative_url }}){: width="2720" height="2415" loading="lazy" }
*If the original is old, click Sync all from catalog to update its prices.*
{: .qo-shot }

## Related

- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
- [Templates]({{ "/docs/quotes/templates/" | relative_url }})
- [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }})
