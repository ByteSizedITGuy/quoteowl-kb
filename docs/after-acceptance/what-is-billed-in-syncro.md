---
title: What is billed in Syncro
parent: After a quote is accepted
nav_order: 5
group: billing
description: Know exactly which lines, quantities and prices of an accepted quote end up on the Syncro invoice.
---

# What is billed in Syncro

QuoteOwl bills what the client accepted, not everything that was on the quote. This page lists what goes onto the Syncro invoice and what is left off.

## Who is billed

The Syncro customer linked to the quote's client. On a reseller quote the reseller is billed instead. See [Reseller quotes after acceptance]({{ "/docs/after-acceptance/reseller-quotes-after-acceptance/" | relative_url }}).

If the client is not linked to a Syncro customer the push is refused with "Client has no Syncro ID".

## What goes on the invoice

| On the quote | On the Syncro invoice |
|---|---|
| A required line | Billed at the accepted quantity and price. |
| An optional item the client ticked | Billed. |
| An optional item the client left unticked | Left off. |
| A choice between options | Only the option the client chose is billed. |
| An optional section the client left out | None of its lines are billed. |
| A quantity the client changed | The quantity they confirmed is billed. |
| A term the client chose | The price for the chosen term is billed. |
| Discounts | The discounted price is billed. |
| A credit line | Sent as a line with a negative price. |

Each Syncro line carries the name, quantity and price. A line from a catalog product that is linked to Syncro is filed under that Syncro product. A custom line is filed under your default Syncro item if you set one. See [The default Syncro item for custom lines]({{ "/docs/after-acceptance/default-syncro-item/" | relative_url }}).

## What is never invoiced

- **Vendor-billed lines.** A line the client pays a vendor for directly is shown on the quote but is never sent to Syncro.
- **Deposit lines.** A deposit is a payment instruction, not a charge of its own, so it is not put on an invoice or estimate.
- **Anything the client declined.**

If nothing is left to bill, nothing is created in Syncro.

## Projects

- **Fixed-price project:** the deliverables are billed as ordinary lines.
- **Time-and-materials project:** the deliverables describe the scope and are not billed. Each phase is billed as one fee line on the one-time invoice: the phase's hours as the quantity and the hourly rate as the price. A phase with no rate or hours is billed as one line at the phase total.

## One-time and recurring

With split billing, one-time lines go on one invoice and recurring lines on another. With the single invoice strategy, and with any push by hand, everything goes on one record. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).

## What is not written to Syncro

For an ordinary quote, the invoice or estimate carries the customer and the lines only. QuoteOwl does not add the quote's title, number or notes to it. A reseller invoice is the exception: it names the end customer.

## See what was accepted

On the accepted quote, the **Acceptance Details** panel has a **What Was Accepted** table. For each line it shows **Included**, **Declined** or **Scope**, and marks lines billed by a vendor. Compare it with the Syncro invoice if a client questions a bill.

![What Was Accepted table on an accepted quote, with lines marked Included or Declined and a line billed by the vendor]({{ "/assets/images/screenshots/after-acceptance/what-is-billed-in-syncro/01-what-was-accepted.png" | relative_url }}){: width="2720" height="2130" loading="lazy" }
*Compare this table with the Syncro invoice.*
{: .qo-shot }

## An acceptance you recorded yourself

A quote you marked as accepted is billed as offered, with the default choice for every option and term, unless you set the customer's configuration in the dialog. See [Record an acceptance yourself]({{ "/docs/after-acceptance/record-acceptance-manually/" | relative_url }}).

## Related

- [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }})
- [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }})
- [Vendor-billed lines]({{ "/docs/quotes/vendor-billed-lines/" | relative_url }})
- [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }})
