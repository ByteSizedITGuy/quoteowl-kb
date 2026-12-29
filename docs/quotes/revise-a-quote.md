---
title: Revise a quote
parent: Building and sending quotes
nav_order: 32
group: after
description: Change a quote the client already has by creating a new version, and understand what happens to the old version and its link.
---

# Revise a quote

Once a quote is finalized, the client's copy cannot be edited. To change it you **revise** it: QuoteOwl creates the next version as a new draft, you make your changes, and you finalize and send that version. The client always ends up with one current offer.

Revise when the client asks for a change, when a price has moved, or when a sent quote has expired and you want to offer it again.

## Which quotes can be revised

| Status | Can it be revised? |
|---|---|
| Draft | No need. Just edit it. |
| Pending Approval | Withdraw it, then edit it. |
| **Sent**, **Viewed** | Yes. |
| **Expired** | Yes, from the **Quotes** list. |
| Accepted | No. An accepted quote is a record of what was agreed. Create a new quote, or clone this one. |

## Create a revision

1. Open the quote and click **Revise Quote** in the action bar. Or, on the **Quotes** list, click the **Revise quote — creates a new version** icon on the row.

   ![Finalized quote with the Revise Quote button marked in the header]({{ "/assets/images/screenshots/quotes/revise-a-quote/01-revise-quote-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *Revise Quote is in the header of a finalized quote.*
   {: .qo-shot }

2. QuoteOwl creates the new version and opens it. The heading shows the version, for example **v2**.
3. Make your changes.

   ![Draft marked v2 with a new quote number, fresh dates and the Finalize and Generate Link button]({{ "/assets/images/screenshots/quotes/revise-a-quote/02-new-version-draft.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *1 shows this is version 2. It opens as a draft with its own quote number, 2, and expiry date, 3. Finalize it with 4.*
   {: .qo-shot }

4. Click **Finalize & Generate Link**. If the new version breaks a pricing rule it goes for approval like any other quote.
5. Send it. See [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }}).

To revise an archived quote, use **Restore & Revise** on the **Archived** tab.

## What the new version starts with

The new version is a full copy of the one you revised:

- the client, title and notes,
- every section and line item, with prices, discounts and optional settings,
- content blocks, ROI blocks and the Cost Summary,
- the display options, the password and the view limit,
- the follow-up reminder choices and the order tracker switch.

It is a **Draft**, so everything can be changed. It has its own quote number and, once finalized, its own client link and review link. Its issue date and expiry start fresh.

The quote stays with whoever created the original, even if a manager does the revising.

### Attachments on a revision

{% include beta.html since="1.22.56" %}

The new version also carries the same attachments, with the same internal or client-visible settings. See [Attachments]({{ "/docs/quotes/attachments/" | relative_url }}).

## What happens to the old version

Until you finalize the new version, nothing changes for the client. The old link still opens the old version.

Once the new version is finalized:

- **The old link takes the client to the new version.** Clients who click the link in your first email see the current offer, not the stale one.
- **The old version can no longer be accepted.** If a client still has the old page open and tries to accept it, they are told it has been replaced and the page reloads to the current version.

This applies when the new version is for the same client. If you change the client on a revision, it is treated as a separate offer and the old version is left alone.

### Once a later version has been sent, earlier versions stay closed

An earlier version does not come back if the later version itself stops being available, for example because you marked it **Expired**. The earlier link then shows a notice with no prices:

> This proposal has been replaced by a later version and is no longer available. Please contact your account manager at (your company) for a current quote.

The same applies to the earlier version's review link. To put an offer back in front of the client, revise again and send the new version.

## Versions on the Quotes list

The list shows one row for the whole chain: the newest version that matches the tab you are on. Click the caret at the start of the row to see the other versions. Each row shows its version (**v1**, **v2**) and its own quote number.

![Quotes list with one row expanded to show versions 1 and 2, and the revise icon marked on version 1]({{ "/assets/images/screenshots/quotes/revise-a-quote/03-versions-on-the-list.png" | relative_url }}){: width="2720" height="1822" loading="lazy" }
*1 opens the list of versions, 2 is the earlier version, 3 starts a new version from it.*
{: .qo-shot }

## Compare versions

1. Open any version of the quote and scroll to **Version History**.
2. Each version is listed, with **Current** on the one you are viewing and **View** to open another.

   ![Version History section with two versions selected and the Compare button]({{ "/assets/images/screenshots/quotes/revise-a-quote/04-version-history.png" | relative_url }}){: width="2720" height="1928" loading="lazy" }
   *1 select two versions, then 2 compare them.*
   {: .qo-shot }

3. Select two versions and click **Compare**.

The **Version Comparison** window shows **Line Item Changes**, marked **Added**, **Removed**, **Changed** or **Unchanged**, and **Quote-Level Changes** such as the title. Users who cannot see cost are not shown cost changes.

## Tips

- Tell the client what changed. They get a new email if you send one, and their old link quietly shows the new version; a sentence in your message saves confusion.
- Make all your changes in one revision. Each finalized version replaces the last.
- For a different offer to the same client that should stand alongside this one, do not revise. [Clone the quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }}) instead.

## Related

- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
- [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }})
- [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})
- [The quotes list]({{ "/docs/quotes/quotes-list/" | relative_url }})
