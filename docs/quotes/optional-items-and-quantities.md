---
title: Optional items and adjustable quantities
parent: Building and sending quotes
nav_order: 15
group: sections
description: Let the client switch an item on or off, choose whether it starts included, and let them change a quantity within limits you set.
---

# Optional items and adjustable quantities

An optional item is one the client can add to or remove from the quote themselves. An adjustable quantity lets the client change how many they want, between a minimum and a maximum. Use them for add-ons, extra licences, spare hardware and anything the client might reasonably want more or fewer of.

Both are set on the line, while the quote is a draft.

## Make an item optional

1. On the line, click **Item options (optional, qty range, bundle)**.
2. Tick **Optional item**.

![A line with Item options open and the quick switch, options icon and Optional item box numbered]({{ "/assets/images/screenshots/quotes/optional-items-and-quantities/01-make-optional.png" | relative_url }}){: width="2720" height="2051" loading="lazy" }
*1 is the switch at the start of the line, 2 opens Item options, 3 is Optional item. 1 and 3 do the same thing.*
{: .qo-shot }

The line now shows an **Optional** badge and a second badge that says how it starts.

You can also click the small switch at the start of the line. Its tooltip reads "Required item (click to make optional)" or "Optional item (click to make required)".

## Choose whether it starts on or off

Click the **Starts on** / **Starts off** badge to flip it.

![Two optional lines, one marked Starts on and one Starts off, with the Excludes 1 opt-in item note in the totals bar]({{ "/assets/images/screenshots/quotes/optional-items-and-quantities/02-starts-on-or-off.png" | relative_url }}){: width="2720" height="2051" loading="lazy" }
*1 is an item that starts on, 2 is one that starts off. Click the badge to flip it. 3 shows what the total leaves out.*
{: .qo-shot }

| Setting | What the client sees | In the total |
|---|---|---|
| **Starts on** | The item is included. The client unticks it to remove it. | Counted until the client removes it. |
| **Starts off** | The item is offered but not included. The client ticks it to add it. | Not counted until the client adds it. |

{: .important }
An item that starts off is not in the quote's total. The total the client sees when they open the quote is always what they would sign if they changed nothing. Your totals bar reminds you with **Excludes N opt-in items**.

### Worked example

A quote has a required service at $1,000.00 a month and two optional add-ons:

- Email archiving, $100.00 a month, **Starts on**
- Dark web monitoring, $50.00 a month, **Starts off**

The client opens the quote and sees a monthly total of **$1,100.00**. If they tick dark web monitoring it becomes $1,150.00. If they also untick email archiving it becomes $1,050.00. Whatever is ticked when they accept is what they have agreed to.

## Let the client change the quantity

1. On the line, open **Item options**.
2. Tick **Client can adjust quantity**.
3. Set **Min** (1 or more) and **Max**. Leave **Max** blank for no upper limit. Max must be equal to or greater than Min.

![Item options on a line with Client can adjust quantity ticked and its Min and Max boxes numbered]({{ "/assets/images/screenshots/quotes/optional-items-and-quantities/03-adjust-quantity.png" | relative_url }}){: width="2720" height="1754" loading="lazy" }
*1 is Client can adjust quantity, 2 is the lowest quantity, 3 is the highest.*
{: .qo-shot }

The quantity you typed on the line is where the client starts. They can move it up or down within your limits, and the line total and quote totals follow.

Example: 25 user licences at $20.00, **Min** 20, **Max** 40. The client starts at 25 ($500.00 a month) and can choose anything from 20 ($400.00) to 40 ($800.00).

{: .tip }
A tiered discount responds to the quantity the client chooses. If the tiers give 10% off from 30 units, a client who moves from 25 to 30 gets the lower rate straight away. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

## What the client sees

- An optional item has a checkbox on its card. An item that is switched off stays on the page so the client can add it.
- An adjustable item has a quantity control with minus and plus buttons.
- The totals on the page update as they make changes.
- When a quote has optional items or adjustable quantities, the client clicks **Confirm Configuration** before they can accept. Accepting then records exactly the items and quantities they confirmed, and that is what is billed.

![The client's quote page with quantity buttons, a ticked optional item and an optional item that is not included, each numbered]({{ "/assets/images/screenshots/quotes/optional-items-and-quantities/04-client-view.png" | relative_url }}){: width="2720" height="1690" loading="lazy" }
*1 changes the quantity, 2 adds or removes an optional item, 3 marks an optional item that is not included.*
{: .qo-shot }

### Changes in the beta

{% include beta.html since="1.22.56" %}

An optional item that is switched off is shown with a dashed border and the words **Optional · not included**, instead of being faded. Items that are included are marked in green.

## Where these are not available

- **Term pricing sections.** Optional items and adjustable quantities cannot be used there. The builder disables both and says so. Put those items in a standard section.
- **Project phases.** Deliverables are not offered to the client individually.
- **Single-select sections.** Every item is already a choice, so the optional setting has no effect.
- **Credit lines.** A credit is always included, at quantity 1.

## Tips

- An item you make required again always starts included.
- To offer a whole group of items with one switch, make the section optional instead. See [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }}).
- To make the client pick exactly one of several items, use a [choose-one section]({{ "/docs/quotes/choose-one-sections/" | relative_url }}).

## Related

- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
- [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
