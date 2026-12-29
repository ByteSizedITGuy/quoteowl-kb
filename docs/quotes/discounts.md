---
title: Discounts
parent: Building and sending quotes
nav_order: 9
group: pricing
description: Discount a single line by a percentage, an amount or a quantity tier, discount a whole section, and protect items that must never be discounted.
---

# Discounts

QuoteOwl has two places to put a discount: on a **line**, and on a **section**. This article explains each kind, shows the arithmetic, and lists where discounts are not allowed.

For contract-length discounts, see [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }}). To take a fixed amount off the whole quote, see [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }}).

## Line discounts

1. On the line, click the dash under **Discount**.
2. Choose the type.

   ![A line in the builder with its discount type, value, discounted price and line total numbered]({{ "/assets/images/screenshots/quotes/discounts/01-line-discount.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
   *1 is the discount type, 2 is the value, 3 is the price for each unit before and after, and 4 is the line total.*
   {: .qo-shot }

3. Type the value. For **Tiered**, set up the tiers in the window that opens.

The line shows the discounted price per unit beside the discount, and the line total updates.

| Type | What it does | Formula |
|---|---|---|
| **% Off** | A percentage off the line. 0 to 100. | Qty × Price × (1 − %) |
| **$ Off Line** | One amount off the whole line, whatever the quantity. | (Qty × Price) − Amount |
| **$ Off Each Unit** | An amount off every unit. | Qty × (Price − Amount) |
| **Tiered** | A percentage that depends on the quantity. | Qty × Price × (1 − tier %) |

A line total never goes below $0.00.

### $ Off Line and $ Off Each Unit are different

The same number gives very different results, so check which one you picked.

Three units at $425.00 with a value of 126:

- **$ Off Line:** (3 × $425.00) − $126.00 = **$1,149.00**
- **$ Off Each Unit:** 3 × ($425.00 − $126.00) = **$897.00**

### Percentage example

Ten licences at $30.00 with **% Off** of 15: 10 × $30.00 × 0.85 = **$255.00**.

### Tiered discounts

A tiered discount gives a bigger percentage for a bigger quantity.

1. Choose **Tiered**. The **Tiered Discount** window opens.
2. Add a row for each tier with a **Min Qty** and a **Rate (%)**. The **Effective Price** column shows the price per unit at that tier.
3. Click **Save**.

![The Tiered Discount panel under a line with three tiers and its columns numbered]({{ "/assets/images/screenshots/quotes/discounts/02-tiered-discount.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the smallest quantity for each tier, 2 is its rate, 3 is what each unit then costs, and 4 is Save.*
{: .qo-shot }

Rules:

- Up to 10 tiers.
- **Min Qty** is a whole number, 1 or more, and each tier needs a different one.
- **Rate** is from 0 up to, but not including, 100.
- The tier that applies is the one with the highest **Min Qty** that the quantity reaches. Its rate applies to the **whole line**, not just the units above the threshold.
- A quantity below the lowest tier gets no discount.

Example: a $20.00 licence with tiers of 10% from 10 units and 20% from 25 units.

| Quantity | Tier | Line total |
|---|---|---|
| 5 | None | 5 × $20.00 = $100.00 |
| 10 | 10% | 10 × $20.00 × 0.90 = $180.00 |
| 30 | 20% | 30 × $20.00 × 0.80 = $480.00 |

If the client can adjust the quantity, the tier changes as they do.

## Section discounts

A section discount takes a percentage or an amount off the items in one section.

1. On the section header, click **Edit section**.
2. Under **Discount**, choose **% Off** or **$ Off**.
3. Type the value.
4. Optionally type a label, for example "Multi-Year Discount". The client sees it.
5. Click **Save**.

![A section being edited, with the discount type, value, label, show to client box and Save numbered]({{ "/assets/images/screenshots/quotes/discounts/03-section-discount.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*For a section discount, choose the type (1), the value (2) and a label (3). 4 decides if the client sees it, and 5 is Save.*
{: .qo-shot }

### Which items a section discount reaches

A section discount applies only to items in that section that:

- are **not** marked **Fixed Price**,
- do **not** already have a discount of their own, and
- are not deposits.

Items the client has switched off take no share of it.

### How it is shared

- **% Off:** each eligible item is reduced by that percentage.
- **$ Off:** the amount is shared across the eligible items in proportion to their line totals. The discount can never be more than those items add up to.

Example: a section has three items and a **$ Off** discount of $100.00.

| Item | Line total | Eligible? | Share | After |
|---|---|---|---|---|
| Firewall | $600.00 | Yes | $60.00 | $540.00 |
| Switch | $400.00 | Yes | $40.00 | $360.00 |
| Licence (Fixed Price) | $200.00 | No | — | $200.00 |

The section goes from $1,200.00 to **$1,100.00**.

With **% Off** of 10 instead, the firewall becomes $540.00, the switch $360.00 and the licence stays at $200.00.

### Hide a section discount from the client

{% include beta.html since="1.22.57" %}

You can give the client the lower prices of a section discount without showing that a discount was applied. Use this when the reduced price is simply your price for this client, for example an agreed rate, and you do not want the quote to advertise a discount or a list price.

1. On the section header, click **Edit section**.
2. Under **Discount**, choose **% Off** or **$ Off** and type the value, if the section has no discount yet.
3. Untick **Show this discount to the client**. The box appears only while the section has a discount, and it starts ticked. The text under it reads: "When off, the client sees the lower prices but not the discount: no discount banner, no struck-through original prices, no saving counted for it, and the lines it lowers show no unit price."
4. Click **Save**.

![A section header in the builder with a badge reading 10% off, hidden from client]({{ "/assets/images/screenshots/quotes/discounts/04-discount-hidden.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*The badge beside the section title ends in hidden from client.*
{: .qo-shot }

The discount badge on the section header now ends with "hidden from client", for example "10% off · hidden from client". An option inside a section group shows it as "10% off (hidden from client)". Your own totals in the builder do not change: hiding a discount changes what is displayed, never what is charged.

What the client sees while the discount is hidden, on the quote page and on the PDF:

- the lower prices, in the items and in every total;
- no discount banner on the section, and your label is not shown;
- no struck-through original price on the items the discount lowers;
- nothing for this discount in **Discount Savings** or in the savings figures of the **Financials breakdown**;
- no unit price on the items the discount lowers. Each shows its quantity, for example "Qty 3", and its total;
- no unit price row in the Cost Summary for an item the discount lowers.

An item the section discount does not reach (a fixed-price item, or one with a discount of its own) is shown as usual, and an item's own discount is still shown.

To show the discount again, tick the box and save.

{: .important }
Hiding controls what the quote displays. It does not stop a client from working out that prices were reduced, for example by comparing options or by changing a quantity and comparing the totals. Do not rely on it to keep a price list confidential.

{: .note }
The setting is fixed when the quote is finalized, and it cannot be changed while the quote is awaiting approval. To change it afterwards, revise the quote. If the change cannot be saved, the box goes back to how it was and the builder shows "Not saved: this section’s discount is still shown to the client. Try again." or "Not saved: this section’s discount is still hidden from the client. Try again." Save again before you finalize.

On the stable release every section discount is shown to the client.

## Fixed-price items

Some things must never be discounted: pass-through licences, for example.

- **On a quote:** open the line's **Item options** and tick **Fixed price (no discounts)**. The line shows a **Fixed Price** badge.
- **In the catalog:** a product can be marked as discount exempt, so every line made from it starts as **Fixed Price**. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

A fixed-price item ignores every discount: its own, a term discount and a section discount. It is a guard rail, not a lock. Click **Unlock** on the badge to allow discounts on that line for this quote.

## What the client sees

- On a discounted item, the original total is struck through beside the price they pay.
- A section discount is shown on the section, with your label if you gave one. From version 1.22.57 on the beta channel you can hide a section discount from the client; see [Hide a section discount from the client](#hide-a-section-discount-from-the-client).
- The quote's totals show the **Discount Savings**. You can show this as one line or as separate one-time and recurring lines. See [Display options for the client page]({{ "/docs/quotes/client-page-display-options/" | relative_url }}).
- The PDF shows the same struck-through figures and a savings row.

## Where discounts are not allowed

| Place | Rule |
|---|---|
| Term pricing sections | No section discount. Set the percentage beside each term. Line discounts are allowed and are applied before the term discount. |
| Projects and phases | No section discount. Lower the rates, hours or prices. |
| Vendor-billed lines | No discount of any kind. |
| Credit lines | No discount applies to a credit. |
| Fixed-price items | No discount until you unlock the line. |

## Discounts and approvals

Your administrator can set a maximum discount, overall or per product category. A line priced further below its catalog price than that limit shows a warning, and the quote will need internal approval before it can be finalized. A low margin can trigger approval too. See [Approvals]({{ "/docs/quotes/approvals/" | relative_url }}).

## Related

- [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }})
- [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }})
- [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }})
