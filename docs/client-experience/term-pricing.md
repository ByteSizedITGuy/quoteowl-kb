---
title: Term pricing choices
parent: What your client sees
nav_order: 8
group: choices
description: Understand how a client compares commitment terms, picks one, and sees what the longer term saves.
---

# Term pricing choices

A term pricing section offers the same services at different prices for different commitment lengths, for example month-to-month, one year and three years. The client picks a term and every price in the section changes to match. This article describes what the client sees.

## The term cards

At the top of the section is a row of cards, one for each term you defined. Each card shows:

- the term's name, for example "3-Year";
- a **Recommended** badge on the term you set as the default;
- the price at that term:
  - a monthly-only section shows the amount and "per month";
  - a section with monthly and one-time items shows the monthly amount, "+" the one-time amount, and a **First year** figure;
  - a one-time-only section shows the amount and "total";
- what the term saves against the full price, for example "Save $45.00/mo".

The term you set as the default starts selected.

To choose a term, the client clicks its card. They can also move to a card with the Tab key and press Enter.

## What changes when the client picks a term

- A banner under the cards updates, for example "Choosing **3-Year** saves you $540.00/year". On a section with monthly and one-time items it gives the first-year saving instead.
- Each item card in the section shows its price at the chosen term, and a discount badge when the term gives one.
- The side panel shows the chosen term's name beside the totals, and the totals, **Discount Savings** and the headline figure all update.

The client can click an item in the section to open a small window with that item's details at the chosen term.

![Client quote page with four term cards, a savings banner, item cards and the side panel numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/term-pricing/01-term-cards.png" | relative_url }}){: width="2720" height="1609" loading="lazy" }
*1 is the chosen term, 2 what a term saves, 3 the yearly saving, 4 the price at that term, 5 the term in the side panel.*
{: .qo-shot }

## Comparing all terms

On a computer, a table under the item cards lists every item against every term, with the selected term's column highlighted. Its last rows give the totals and the savings for each term:

| Section contains | Rows at the foot of the table |
|---|---|
| Monthly items only | **Monthly Total**, **Monthly Savings**, **Annual Savings** |
| Monthly and one-time items | **Monthly Total**, **One-Time Total**, **First Year Total**, **First Year Savings** |
| One-time items only | **Total**, **Savings** |

On a phone the page shows a simple list for the selected term only, with a **Compare all terms** button that opens the full table.

## Savings are measured against the full price

Every "Save" figure in a term section compares the term's price with the items' full price, before any term discount. If your first term carries no discount, that is the same as comparing with your first term.

## Items with their own discount

An item in a term section can carry its own discount as well. The item's discount is applied first and the term's percentage second, and the term cards, the item cards and the comparison table all show the combined result.

An item marked as fixed price ignores the term discount and shows the same price at every term.

## Confirming and accepting

A term choice on its own does not need the **Confirm Configuration** step. The term the client has selected when they accept is the term that is recorded and billed.

If the quote also has optional items, choose-one sets or optional sections, the client confirms those as usual. Changing the term after confirming withdraws the confirmation, and the client confirms again before accepting.

## Limits

- Items in a term pricing section cannot be optional and cannot have a client-adjustable quantity.
- A term pricing section cannot be an optional section.
- A term pricing section cannot carry a section discount. Use the term percentages instead.

## In print

A printed page shows the term cards with the selected term outlined, the item cards at the selected term, and the table of every term. It adds a heading with a term's name and "Pricing" above the cards, and one line under the table stating the saving "compared to month-to-month".

{: .warning }
The printed heading and the printed saving line are for the term that was selected when the page opened, which is your default term. They do not change when the client picks another term before printing. The cards, item prices and table do show the client's choice.

{: .note }
The printed line always says "month-to-month", whatever you named your terms. So does the saving in the phone list, except in a section with both monthly and one-time items, where it says "first year".

## Related

- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }})
- [Making discounts visible so savings sell]({{ "/docs/tips/make-discounts-visible/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
