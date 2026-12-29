---
title: Term pricing sections
parent: Building and sending quotes
nav_order: 17
group: sections
description: Offer a lower price for a longer commitment by giving a section contract terms, each with its own discount.
---

# Term pricing sections

A term pricing section lets the client choose a contract length, such as month-to-month, one year or three years, and see the price change. Each term carries a discount percentage, and you can fine-tune that percentage for each item.

Use it when the same services are offered at different prices depending on commitment.

## Create a term pricing section

1. Click **+ Term Pricing** next to the **Line Items** heading.
2. Type a **Title**.
3. Under **Terms**, set up the terms. A new section starts with four:

   | Label | Discount |
   |---|---|
   | M2M | 0% |
   | 1-Year | 5% |
   | 3-Year (default) | 10% |
   | 5-Year | 15% |

   - Change a **Label** to whatever you call the term.
   - Change the discount percentage (0 to 100). This is the default discount for new items added to the section.
   - Click the radio button beside a term to make it the **default term**. The default term is the one selected when the client opens the quote, and the one your totals use.
   - Click **×** to remove a term, or **+ Add Term** to add one. A section can have up to 10 terms and must keep at least one.
4. Optionally add a description and an icon.
5. Click **Add Term Pricing Section**.

![The new term pricing form with its title, term labels, discounts, default choice and buttons numbered]({{ "/assets/images/screenshots/quotes/term-pricing/01-create-term-section.png" | relative_url }}){: width="2720" height="2049" loading="lazy" }
*1 is the title, 2 the term labels, 3 their discounts, 4 the default term, 5 + Add Term, 6 Add Term Pricing Section.*
{: .qo-shot }

## Add items

Add items with the buttons at the foot of the section. Each new item starts with the section's default discount for every term.

Under each item is a **Term discounts:** row with one percentage per term. Change any of them to price that item differently. For example, hardware you cannot discount could be 0% on every term while the service lines keep 10% on the 3-Year term.

At the foot of the section the builder lists the section's total at each term, for example "3-Year: $1800.00/mo ★". The star marks the default term.

![A term pricing section in the builder with its badge, default term, an item's term discounts and the totals numbered]({{ "/assets/images/screenshots/quotes/term-pricing/02-term-section.png" | relative_url }}){: width="2720" height="1994" loading="lazy" }
*1 is the Term Pricing badge, 2 the starred default term, 3 an item's term discounts, 4 the total for each term.*
{: .qo-shot }

## How the price is worked out

For each item, at the chosen term:

1. Quantity times price.
2. Less the item's own discount, if it has one.
3. Less the item's term discount percentage for that term.

A **Fixed Price** item ignores both discounts and is charged at quantity times price on every term.

### Worked example

A section has two recurring items and the standard four terms.

| Item | Qty | Price | Item discount | M2M | 1-Year | 3-Year |
|---|---|---|---|---|---|---|
| Managed workstation | 20 | $50.00 | None | 0% | 5% | 10% |
| Backup, per device | 20 | $10.00 | None | 0% | 5% | 10% |

- M2M: $1,000.00 + $200.00 = **$1,200.00 a month**
- 1-Year: $950.00 + $190.00 = **$1,140.00 a month**
- 3-Year: $900.00 + $180.00 = **$1,080.00 a month**

Now add an item-level discount. A one-off setup item at $425.00 with **$ Off Each Unit** of $85.00 and a 3-Year term discount of 20%:

- After the item discount: $425.00 − $85.00 = $340.00
- After the term discount: $340.00 × 0.80 = **$272.00**

The item discount is always applied first, then the term percentage.

## Change the terms later

Click **Edit section** and change the **Terms**. When you remove a term or add one, QuoteOwl keeps each item's discounts lined up with the right term. A term you add gives every item in the section that term's default discount.

Always check the per-term totals at the foot of the section after editing terms.

## What the client sees

- A card for each term with its price and what the client saves on it.
- The default term selected and marked **Recommended**. Clicking another term changes every price in the section and the quote totals.
- Sections with both monthly and one-time items show both, for example "$1,080.00 per month + $272.00 one-time", with the first-year total beneath.

The term the client has selected when they accept is the term they are billed at.

![The client's quote page with a card for each term, the recommended term and its saving numbered]({{ "/assets/images/screenshots/quotes/term-pricing/03-client-view.png" | relative_url }}){: width="2720" height="1609" loading="lazy" }
*1 is one card per term, 2 marks the recommended term, 3 is what that term saves.*
{: .qo-shot }

## Limits

{: .important }
Inside a term pricing section there are no optional items, no client-adjustable quantities, and the section itself cannot be optional. The client's page has no control for them there. Put those items in a standard section.

Also not available in a term pricing section:

- **A section discount.** Each term carries its own discount. Set the percentage beside each term instead.
- **Credit lines.**
- **Vendor-billed lines.** A vendor-billed line takes no discount.

## Terms as packages instead

If the terms differ by more than price, for example the 3-year plan includes extra services, build a [section group]({{ "/docs/quotes/choose-one-sections/" | relative_url }}) instead, with one option per term.

## Related

- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [Choose-one sections and section groups]({{ "/docs/quotes/choose-one-sections/" | relative_url }})
