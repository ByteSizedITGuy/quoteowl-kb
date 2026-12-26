---
title: Line item fields
parent: Building and sending quotes
nav_order: 5
group: lines
description: Set a line's name, description, billing type, quantity, cost, price and discount, and read the markers QuoteOwl shows on each line.
---

# Line item fields

Every line on a quote has the same set of fields. This article explains each one, what the client sees, and the small markers that appear on a line.

You can edit a line while the quote is a draft.

## Name and description

- **Name.** Click the name to change it. This is the heading of the item on the client's page.
- **Description.** Click the description (or **+ Add description**) to open the editor, then click **Done**. The toolbar gives you **Bold**, **Italic**, **Heading 3**, **Heading 4**, **Link**, **Bullet List**, **Numbered List** and **Blockquote**. Links must start with `https://`.

The client sees the description with its formatting on the quote page and on the PDF.

## Type

**Type** sets how the line is billed.

| Type | Meaning | Where it counts |
|---|---|---|
| **One-time** | Charged once. | The one-time total (NRR). |
| **Recurring** | Charged every month. | The monthly total (MRR). |
| **Deposit** | A payment the client makes up front. | Shown as **Due at Signing**. It is not added to the one-time or monthly totals. |

When you switch a line between one-time and recurring, a short message shows how much moved between your monthly and one-time totals.

{: .note }
A deposit is a payment toward the quote, not an extra charge. If the deposit is more than the one-time total, the totals bar warns **More than the one-time total**. See "Totals shown to the client" in [Display options for the client page]({{ "/docs/quotes/client-page-display-options/" | relative_url }}).

## Billed by

**Billed by** is **Us** for almost every line. Choose **Vendor** for a service the client pays the vendor for directly. See [Vendor-billed lines]({{ "/docs/quotes/vendor-billed-lines/" | relative_url }}).

## Qty

A whole number, 1 or more. To let the client change it, see [Optional items and adjustable quantities]({{ "/docs/quotes/optional-items-and-quantities/" | relative_url }}).

## Cost and Price

- **Cost** is what the item costs you for one unit. It is shown only to users who can see cost. On a catalog item, click the figure to change it for this quote. On a custom item it is always editable.
- **Price** is what the client pays for one unit before any discount. It cannot be negative. To take money off a quote, use a discount or a [credit line]({{ "/docs/quotes/credit-lines/" | relative_url }}).

While you are changing a quantity or price, the line shows a preview: the line total before and after, the difference, and (if you can see cost) the new margin.

Changing the cost or price here changes this quote only. Your catalog is not touched.

## Discount

Click the dash under **Discount** to add one. Choose **% Off**, **$ Off Line**, **$ Off Each Unit** or **Tiered**. When a discount is set, the price the client pays per unit is shown beside it. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

A line marked **Fixed Price** takes no discounts. Click **Unlock** to allow them on this quote.

## Line total

Quantity times price, less the line's own discount. A vendor-billed line shows **Not in your total** beside its figure.

## Section

The **Assign to section** list moves the line to another section, or to **Ungrouped**. Sections that cannot hold this kind of line are greyed out.

## Item options

Click **Item options (optional, qty range, bundle)** on the line to open:

- **Optional item** and **Client can adjust quantity**, with **Min** and **Max**. See [Optional items and adjustable quantities]({{ "/docs/quotes/optional-items-and-quantities/" | relative_url }}).
- **Fixed price (no discounts)**. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).
- **Detach from bundle**, on a line that came from a bundle.
- **Move to section**.
- **Cost Summary** breakdown, when the quote shows a Cost Summary. See [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }}).

### Client acknowledgement

{% include beta.html since="1.22.55" %}

Item options also holds **Client must acknowledge this item**. See [Item acknowledgement]({{ "/docs/quotes/item-acknowledgement/" | relative_url }}).

## Markers on a line

| Marker | Meaning |
|---|---|
| **Optional**, with **Starts on** or **Starts off** | The client can switch this item on or off. |
| **Fixed Price** | No discount applies to this line. |
| **Catalog changed** | The catalog product changed since the item was added or last synced. Click to review. See [Sync a line from the catalog]({{ "/docs/quotes/sync-from-catalog/" | relative_url }}). |
| **Bundle: (name)** | The line came from that bundle. |
| A coloured dot with a percentage | The line's margin: green, amber or red against your margin floor. |
| A warning triangle beside the margin | The margin is below the floor for the item's category. Hover to read the figures. |
| A warning triangle beside the price | The price is further below the catalog price than your maximum discount allows. |
| A small dot beside the price or cost | The price or cost differs from the catalog. Hover to see the catalog figure. |

Margin, cost and the margin markers are hidden from users who are not allowed to see cost. See [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }}).

## Related

- [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
