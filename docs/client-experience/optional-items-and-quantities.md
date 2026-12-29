---
title: Optional items and quantity changes
parent: What your client sees
nav_order: 5
group: choices
description: Understand how a client adds or removes optional items and changes quantities, and what happens to the totals.
---

# Optional items and quantity changes

You can let a client leave an item out, add an item you offered, or change how many they want. The client makes these changes on the quote page and every total updates at once. This article describes what the client sees and does.

## Optional items

An optional item is a card with a checkbox at its top left and an **Optional** badge.

- **Ticked** means the item is in the quote and in the totals.
- **Unticked** means the item is not in the quote and not in the totals.

Whether the box starts ticked is your choice in the quote builder (**Starts on** or **Starts off**).

To add or remove an optional item, the client ticks or unticks its checkbox. The item's price stays on the card either way, so the client can see what adding it would cost.

### How an unticked item looks
{% include beta.html since="1.22.56" %}

An unticked optional item has a dashed border and its badge reads **Optional · not included**. Its text stays at full strength so it remains easy to read. On the stable release an unticked item is faded instead.

## Quantity changes

An item whose quantity the client can change shows an **Adjustable Qty** badge and a quantity control: a minus button, a number box and a plus button.

To change a quantity, the client can:

1. click **+** or **−**; or
2. type a number into the box.

![Client quote page with a quantity control, a ticked item, an item marked Optional and not included, the totals and the item count numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/optional-items-and-quantities/01-optional-and-adjustable-items.png" | relative_url }}){: width="2720" height="1690" loading="lazy" }
*1 changes a quantity, 2 is an optional item that is ticked, 3 one that is not. 4 and 5 follow every change.*
{: .qo-shot }

The line total and all the totals update straight away.

Limits you set apply:

- The minus button switches off at your minimum, and the plus button at your maximum.
- A typed number below the minimum becomes the minimum. A number above the maximum becomes the maximum.
- If the client clears the box and moves on, the quantity returns to the minimum.
- With no maximum set, the client can raise the quantity without limit.

An item with a volume discount is repriced as the quantity changes, so the client sees the price for the quantity they chose.

An item whose quantity is fixed shows it as text, for example "5 × $20.00/mo".

## What changes on the page

When the client ticks, unticks or changes a quantity:

- the item's line total changes;
- **One-Time**, **Monthly Recurring** and the headline total change in every place they appear;
- **Discount Savings** changes;
- the item count changes, for example "6 of 8 items";
- the Cost Summary redraws, when the quote has one.

## The client must confirm their choices

A quote with optional items or adjustable quantities has a **Confirm Configuration** button under **Next Steps**. The client cannot accept until they click it. If they change anything afterwards, they must confirm again. See [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }}).

{: .note }
This applies even when the client changes nothing. A quote with one optional item still asks the client to confirm before they accept.

![Next Steps on the client quote page with Configuration pending, Confirm Configuration and a grey Accept button numbered 1 to 3]({{ "/assets/images/screenshots/client-experience/optional-items-and-quantities/02-confirm-configuration.png" | relative_url }}){: width="2720" height="1720" loading="lazy" }
*While 1 shows, the client clicks 2 to confirm their choices. Then they can use 3.*
{: .qo-shot }

## Limits

- Items in a term pricing section cannot be optional and cannot have an adjustable quantity. The quote builder switches both options off there.
- Inside an optional section that is switched off, item checkboxes and quantity controls cannot be used. They keep their settings and work again when the section is switched back on.
- On an accepted quote nothing can be changed. Items the client left out are not shown.

## Related

- [How clients use optional sections]({{ "/docs/client-experience/optional-sections/" | relative_url }})
- [Choose-one options, option cards and the comparison table]({{ "/docs/client-experience/choose-one-options/" | relative_url }})
- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [Using options that start off without confusing totals]({{ "/docs/tips/default-off-options/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
