---
title: Reseller quotes after acceptance
parent: After a quote is accepted
nav_order: 23
group: more
description: Know who is invoiced, what paperwork you receive and what the end customer sees when a reseller quote is accepted.
---

# Reseller quotes after acceptance

On a reseller quote you quote an end customer on behalf of a reseller. The end customer accepts the quote. You invoice the reseller, and the reseller bills their own customer. This page covers what changes after acceptance.

A quote is a reseller quote when it was created with **Create Reseller Quote** and has a reseller selected. Clients are marked as resellers, and given a discount tier, on the **Clients** page.

## Who is invoiced in Syncro

The **reseller**. Nothing is created on the end customer's record in Syncro.

The invoice identifies the end customer so the reseller can match it to their own billing:

- The invoice's PO number is the end customer's company name.
- The invoice's note reads "End customer: {company} (QuoteOwl quote {number})".

No Syncro ticket is created for a reseller quote.

## What the reseller is charged

The lines and quantities are the ones the end customer accepted. The price for each line is worked out in this order:

1. A reseller price typed on the line, if there is one.
2. For a line the reseller earns on: the reseller's buy price, which is list price less the reseller's discount tier. Discounts given to the end customer do not reduce it.
3. For every other line: exactly what the end customer pays.

{: .warning }
If a line the reseller earns on has no buy price, because the reseller has no discount tier and no price was typed on the line, nothing is sent to Syncro. The push fails with "Not pushed: the reseller has no buy price on …". Set a discount tier on the reseller or type a reseller price on the line, then retry.

## The reseller paperwork email

After acceptance QuoteOwl emails your own team two PDFs to forward to the reseller. It goes to the person who created the quote and to your acceptance notification list. **QuoteOwl does not email the reseller.**

- **Subject:** Reseller paperwork: quote {number} for {end customer} (via {reseller})
- **Reseller pricing** PDF: what you will invoice the reseller, line by line. It carries no cost or margin.
- **Customer approved** PDF: the quote the end customer accepted, so the reseller knows what to bill.

{: .important }
The reseller pricing PDF shows the reseller's prices. Forward it only to the reseller, never to the end customer.

### Resend the paperwork

1. Open the accepted quote.
2. In **Acceptance Details**, find the **Reseller paperwork** row. It shows the last result, such as **Sent** or **Send failed**.
3. Click **Resend paperwork** and confirm with **Resend**.

The paperwork is not sent when a line has no buy price, or when the quote's creator has no email address and the notification list is empty.

## What the end customer sees

- **On the quote:** your company and the reseller under "Prepared by", and the end customer under "Prepared for". The end customer never sees the reseller's buy price.
- **On the order tracker:** delivery progress only. There is no payment card, no pay button and no payment step, because the end customer pays the reseller and not you.
- **From Syncro:** nothing. The invoice goes to the reseller.

## Payment status and the tracker

- Payment status on the procurement order follows the reseller's invoices.
- When the reseller pays, the tracker's **Payment Received** step is not ticked.
- If you link an invoice by hand on a reseller order, it must belong to the reseller in Syncro.

## Signed copies

If you use Zoho Sign, the switch **The reseller (reseller quotes only)** emails the reseller a copy of the signed document. See [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }}).

## Related

- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
- [Reseller quotes]({{ "/docs/quotes/reseller-quotes/" | relative_url }})
