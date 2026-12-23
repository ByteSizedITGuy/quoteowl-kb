---
title: Vendor-billed lines
parent: Building and sending quotes
nav_order: 12
group: pricing
description: Show the client a service they will pay the vendor for directly, without counting it in your totals, margin or invoice.
---

# Vendor-billed lines

Some services are part of the solution you are proposing but are billed to the client by someone else: an internet circuit, a satellite connection, a subscription the client holds in their own name. A vendor-billed line shows the client that cost on the quote, with its price, while keeping it out of your numbers.

## Mark a line as vendor-billed

1. Add the line as usual (a catalog product or a custom item) and set its price.
2. On the line, change **Billed by** from **Us** to **Vendor**.
3. Type the **Vendor name**.

The line now shows a note that it is billed directly by the vendor, and **Not in your total** beside its line total.

## What changes

A vendor-billed line is:

- **Shown to the client** with its price.
- **Not counted** in your one-time or monthly totals.
- **Not counted** in your cost, margin or profit.
- **Never discounted.** The line shows "No discounts on vendor-billed items".
- **Not invoiced by you.** It is left out of what is sent to Syncro when the quote is accepted.
- **Not part of the Cost Summary.**

Your totals bar shows the vendor-billed amount separately under **Vendor-billed**, for example "$120.00/mo + $599.00 one-time", so you can still see what the client will be paying overall.

### Worked example

| Line | Billed by | Monthly |
|---|---|---|
| Managed network | Us | $400.00 |
| Satellite internet service | Vendor | $120.00 |

Your monthly total is **$400.00**. The client's page shows both lines, with the $120.00 marked as billed by the vendor and listed as an estimated vendor cost, not added to the total they accept from you.

## What the client sees

- The line appears in its section with a **Billed by (vendor name)** badge.
- The quote shows an **Estimated vendor cost** figure, separate from your totals.
- Where the page states a total, it adds the vendor estimate in words, for example "(plus est. $120.00/mo billed by the vendor)".

## Where a vendor-billed line cannot go

- **Not a deposit.** A deposit is a payment to you. Change the type first.
- **Not in a term pricing section.** Term pricing is a discount ladder, and a vendor line takes no discount.
- **Not in a project or phase.** A project total is what you invoice.

When a line cannot be vendor-billed where it is, the **Billed by** control is unavailable and its tooltip says why. Move the line to a standard section.

An optional vendor-billed line that starts off is left out of the vendor figure until the client switches it on, just like any other optional item.

## Related

- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }})
