---
title: Choose-one options, option cards and the comparison table
parent: What your client sees
nav_order: 6
group: choices
description: Understand how a client picks one option from a set, and when the options appear as cards or as a comparison table.
---

# Choose-one options, option cards and the comparison table

A choose-one set offers the client several options and lets them take exactly one, for example Good, Better and Best. The client picks an option on the quote page and the totals change to match. This article describes the three ways a choose-one set can appear and how the client uses each.

## Which form the client sees

| What you built | What the client sees |
|---|---|
| A **Single-Select** section, where each item is an option | A list of item cards, one of them selected |
| A section group whose options contain differently named items | Option cards, with the selected option's details shown with them |
| A section group whose options all contain items with the same names | A comparison table, one column per option |

QuoteOwl chooses between option cards and the comparison table for you. If every option holds items with the same names, for example every option has "Laptop", "Dock" and "Warranty" at different prices, the client gets the table. If the names differ, the client gets cards.

One option is always selected. The page never shows a choose-one set with nothing chosen.

## A Single-Select section

The section header reads **Choose one option**, and above the items the page says "Select your preferred option — pick one".

Each item is a card with a round selector. The first item starts selected.

To choose, the client clicks a card or its round selector. The previous choice is cleared.

![Client quote page with a Single-Select section of three item cards, one marked Selected]({{ "/assets/images/screenshots/client-experience/choose-one-options/01-single-select-section.png" | relative_url }}){: width="2720" height="1535" loading="lazy" }
*1 says the client picks one item. 2 is the selected item, 3 is one they can choose instead.*
{: .qo-shot }

### The Selected marker
{% include beta.html since="1.22.56" %}

From version 1.22.56 the selected card also carries a **Selected** marker.

## Option cards

The group's header shows its title and the words **Choose one option**.

Each option is a card showing:

- the option's title, with a star when it is the recommended option;
- a **★ Recommended** badge on the recommended option;
- what the option costs if chosen, for example "$450.00/mo" or "$450.00/mo + $1,200.00 one-time";
- **Save** and an amount, when the option is cheaper than the most expensive option;
- a count such as "4 items included".

The option that starts selected is the one you marked as recommended; if you marked none, it is the first option.

The selected option's details are shown below the row of cards. They begin "Included with" and the option's title, then show the option's description and its items as ordinary item cards, with their descriptions, quantities, prices and discounts.

![Client quote page with three option cards, one selected and recommended, its included items below and the side panel totals, numbered 1 to 6]({{ "/assets/images/screenshots/client-experience/choose-one-options/02-option-cards.png" | relative_url }}){: width="2720" height="1999" loading="lazy" }
*1 is the choice, 2 your recommendation, 3 the selected option, 4 its saving, 5 its details, 6 the totals, which change with it.*
{: .qo-shot }

To choose a different option, the client clicks its card. The details change to the new option and every total updates.

{: .note }
An item inside the selected option can itself be optional or have an adjustable quantity. The option's price on its card updates as the client ticks items within it.

### How the selected option is marked
{% include beta.html since="1.22.56" %}

From version 1.22.56:

- the selected card has a heavier frame, a filled check and the word **Selected**, and the details are marked **Your selection**;
- the client can move between the options with the arrow keys;
- the cards follow the group's card layout setting, one per row or two per row;
- the group's header reads **Choose 1 of 3** (with the real number of options) in place of **Choose one option**;
- the frame and check on the selected card are green;
- the selected option's details open directly under its card, joined to it by one outline, and move to sit under the new card when the client chooses another;
- cards are laid out at most two to a row.

## The comparison table

The table has one row per item and one column per option:

- the first column, **Service**, names each item;
- each option column shows that option's price for the item, or a dash when the option does not charge for it;
- a **Total** row shows what each option costs;
- a **Savings** row shows what each cheaper option saves against the most expensive one, when there is a saving.

A star marks the recommended option. The selected column is highlighted.

### Choosing from the table
{% include beta.html since="1.22.56" %}

From version 1.22.56 each option's column header has a round selector, and the selected column's header carries the word **Selected**. To choose a different option, the client can:

1. click the round selector in the column's header; or
2. click anywhere in that option's column; or
3. move between options with the arrow keys.

{: .warning }
On the stable release the comparison table is display only. The client can read it but cannot change the option from it, so the option that starts selected (your recommended option, or the first option if you marked none) is the one that is accepted. If you are on the stable release and want the client to choose, give the items in each option different names so the options appear as cards. See [Structuring a quote for good, better, best]({{ "/docs/tips/good-better-best/" | relative_url }}).

## Vendor-billed items in an option

When an option includes an item the vendor bills directly, its card shows **Est. vendor cost** and an amount, separate from the option's own price. An option made up only of vendor-billed items shows **Billed by vendor** in place of a price.

## The client must confirm their choice

Any quote with a choose-one set has a **Confirm Configuration** button under **Next Steps**. The client cannot accept until they click it, even if they keep the option that was already selected. See [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }}).

## After acceptance

On the accepted quote the client sees the option they took. The options they did not take are not shown.

### The Selected option label
{% include beta.html since="1.22.56" %}

From version 1.22.56 the option is labelled **Selected option** and can no longer be clicked.

## Related

- [Structuring a quote for good, better, best]({{ "/docs/tips/good-better-best/" | relative_url }})
- [Optional items, optional sections or choose-one?]({{ "/docs/tips/optional-items-sections-or-choose-one/" | relative_url }})
- [How clients use optional sections]({{ "/docs/client-experience/optional-sections/" | relative_url }})
- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
