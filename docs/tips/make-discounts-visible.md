---
title: Making discounts visible so savings sell
parent: Tips and tricks
nav_order: 4
group: structure
description: Set up discounts so the client sees the original price, the saving and the total saved on the quote page.
---

# Making discounts visible so savings sell

A discount persuades only if the client can see it. If you simply type a lower price, the client sees a price and nothing else. QuoteOwl shows a saving in several places when you enter it as a discount. This tip explains how to make each one appear.

## Enter a discount, not a lower price

Keep the item's price at your normal price and add the reduction with the item's **Discount** control. The client then sees:

- the price before the discount, crossed out, above the price they pay;
- a badge on the item;
- the saving counted in **Discount Savings** in the side panel.

If you lower the price instead, none of these appear.

## Pick the discount type that reads best

| Type in the builder | What it does | Badge the client sees |
|---|---|---|
| **% Off** | A percentage off the line | "10% off" |
| **$ Off Line** | A fixed amount off the whole line, whatever the quantity | "$50.00 off" |
| **$ Off Each Unit** | A fixed amount off every unit | The crossed-out price, no amount badge |
| **Tiered** | A percentage that depends on the quantity | "Volume discount" |

{: .warning }
**$ Off Line** and **$ Off Each Unit** give very different results when the quantity is more than one. On 3 units at $425.00, a value of 126 gives $1,149.00 as **$ Off Line** and $897.00 as **$ Off Each Unit**. Check the line total after choosing.

A percentage usually reads better on small amounts ("20% off") and a dollar amount on large ones ("$500.00 off").

![Line item in the quote builder with the discount type, the amount, the old and new price and the line total numbered 1 to 4]({{ "/assets/images/screenshots/tips/make-discounts-visible/01-discount-on-a-line.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*Pick the discount type in 1 and type the amount in 2. 3 shows the old and new unit price, 4 is the line total.*
{: .qo-shot }

## Use a section discount with a label

A discount on a whole section shows a banner under the section heading with your label and the saving, for example "Multi-Year Discount: Save $80.00/mo". On monthly savings the banner adds the yearly figure: "You save $960.00/year".

Give the discount a label that says why the client is getting it: "Bundle discount", "New client offer", "Multi-Year Discount". The label is the first thing the client reads in the banner.

Section discounts are not available on term pricing sections, projects or project phases.

![A section being edited, with the discount type, value, label, show to client box and Save numbered]({{ "/assets/images/screenshots/tips/make-discounts-visible/02-section-discount.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*For a section discount, choose the type (1), the value (2) and a label (3). 4 decides if the client sees it, and 5 is Save.*
{: .qo-shot }

### Check the discount is shown to the client

{% include beta.html since="1.22.57" %}

A section discount has a box in **Edit section**, **Show this discount to the client**. It starts ticked. While it is unticked the client gets the lower prices with no banner, no crossed-out prices and nothing in **Discount Savings**, so the saving does no selling. The section's discount badge in the builder then ends with "hidden from client". If you want the saving seen, check the badge does not say that. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

## Let term pricing show its own savings

A term pricing section shows what each term saves on its card, a banner such as "Choosing 3-Year saves you $540.00/year", and a savings row in its comparison table. You enter only the percentage for each term.

Mark your preferred term as the default. It gets the **Recommended** badge and is selected when the client opens the page.

## Choose how total savings are shown

On each quote you choose how the savings total appears in the side panel:

- **One line: total discount savings.** One **Discount Savings** figure.
- **Two lines: one-time savings and recurring savings.** Separate **Recurring Discount Savings** and **One-Time Discount Savings** figures.

Use two lines when a quote has a large one-time saving and a monthly saving. A single combined figure adds one month of the monthly saving to the one-time saving, which undersells a monthly discount that runs for years.

{: .note }
This setting is fixed when the quote is finalized. To change it afterwards, revise the quote.

![Settings on the Quotes tab with the discount savings and item card choices numbered]({{ "/assets/images/screenshots/tips/make-discounts-visible/04-how-savings-are-shown.png" | relative_url }}){: width="2720" height="2100" loading="lazy" }
*Choose in 1 whether new quotes show savings as one line or as two. 2 sets one or two item cards per row.*
{: .qo-shot }

## Point the client at the breakdown

On a computer the side panel has a **Financials breakdown** button. It lists, section by section, what the client pays, the price before discounts and the saving with a percentage. Mention it when a client asks "where does the saving come from?"

![Client quote page with Due at signing, Balance due at go-live and Monthly from go-live marked]({{ "/assets/images/screenshots/tips/make-discounts-visible/03-client-sees-savings.png" | relative_url }}){: width="2720" height="1958" loading="lazy" }
*The side panel shows the client what they save above the totals. Here the totals are split: at signing, 1, at go-live, 2, and each month, 3.*
{: .qo-shot }

## Things that hide a saving

- **Fixed price items.** An item marked **Fixed price (no discounts)** ignores item, section and term discounts. That is right for pass-through items, but check you have not marked an item you meant to discount.
- **Options that start off.** A discount on an item the client has not ticked is not counted in **Discount Savings** until they tick it.
- **A 100% discount.** The item shows $0.00 with the original price crossed out, which makes a free item look like the gift it is. Do not set the price to zero instead.

## Related

- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [Term pricing choices]({{ "/docs/client-experience/term-pricing/" | relative_url }})
- [Structuring a quote for good, better, best]({{ "/docs/tips/good-better-best/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
