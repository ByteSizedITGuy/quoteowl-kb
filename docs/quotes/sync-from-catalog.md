---
title: Sync a line from the catalog
parent: Building and sending quotes
nav_order: 8
group: lines
description: Bring a quote's catalog items up to date with your current catalog, choosing exactly which values to replace.
---

# Sync a line from the catalog

When you add a product to a quote, the line takes a copy of the product's details at that moment. If the product changes later (a new price from your distributor, a better description), the quote does not change by itself. **Sync from catalog** shows you what differs and lets you choose what to bring in.

Use it on a draft that has been open for a while, on a quote started from an older template, or on a clone of last year's quote.

## How you know something changed

- A line shows a **Catalog changed** badge when its catalog product has changed since the item was added or last synced, and the line now differs from it.
- The toolbar button reads **Sync all from catalog (N changed)** with the number of lines affected.

A line you changed on purpose, such as a special price for this client, is not flagged just because it differs from the catalog. The badge appears only when the **catalog** has moved.

![The Line Items area with a Catalog changed badge, the toolbar sync button with a count and the line's sync icon numbered]({{ "/assets/images/screenshots/quotes/sync-from-catalog/01-catalog-changed.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the badge on a line whose catalog product changed, 2 counts the changed lines and 3 opens the sync window for one line.*
{: .qo-shot }

## Sync one line

1. On the line, click **Sync from catalog** (or click the **Catalog changed** badge).
2. The window lists each value that differs, with this quote's value and the catalog's.
3. Tick the values you want replaced with the catalog's. Leave the others unticked to keep this quote's own.

   ![The sync window for one line with the quote's value, the catalog's value, the tick boxes and the apply button numbered]({{ "/assets/images/screenshots/quotes/sync-from-catalog/02-sync-one-line.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
   *1 is the value on this quote and 2 the value in the catalog. Tick only what you want to bring in (3), then click Apply (4).*
   {: .qo-shot }

4. Click **Apply N changes**.

![The sync window with nothing ticked and the Keep this quote's values button marked]({{ "/assets/images/screenshots/quotes/sync-from-catalog/03-keep-values.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*With nothing ticked, the button reads Keep this quote's values. Click it to clear the badge.*
{: .qo-shot }

If you want to keep everything as it is, tick nothing and click **Keep this quote's values**. The line is marked as reviewed and the badge clears until the product changes again.

If the line already matches, the window says "This item matches the catalog."

## Sync every line at once

1. Click **Sync all from catalog** next to the **Line Items** heading. The button appears when the quote has catalog items.
2. The window shows every catalog item on the quote that differs, one block per item. Items whose product changed are marked **changed in catalog**.
3. Tick what to bring in, item by item.

   ![The Sync all from catalog window with one block for each changed item, its tick boxes and the apply button numbered]({{ "/assets/images/screenshots/quotes/sync-from-catalog/04-sync-all.png" | relative_url }}){: width="2720" height="1964" loading="lazy" }
   *1 marks a value that changed in the catalog. Untick (2) anything you want to keep, then click Apply (3).*
   {: .qo-shot }

4. Click **Apply N changes**.

If nothing differs you see "Every catalog item on this quote matches the catalog."

## What can be synced

| Value | Notes |
|---|---|
| **Name** | |
| **Description** | |
| **Unit price** | |
| **Unit cost** | Offered only to users who can see cost. |
| **Billing** | One-time or recurring. |
| **Fixed price (no discounts)** | |
| **Cost summary breakdown** | |
| **Reseller earns on this item** | On reseller quotes. |

## What is never changed

Quantity, discounts, optional settings and the section a line is in are never touched by a sync.

The new values always come from your catalog as it is now. You choose which values to take, not what they are.

## Where it is not offered

- **Custom items** and **credit lines**. They have no catalog product.
- **Finalized quotes** and quotes **awaiting approval**. Revise or withdraw the quote first.

## If a sync does not go through

If one line is refused, the others still sync, and the builder tells you which line was not synced and why. If the answer from your site was lost, the quote is reloaded and you are asked to open the sync again to see what still differs.

## Related

- [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }})
- [Templates]({{ "/docs/quotes/templates/" | relative_url }})
- [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }})
- [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }})
