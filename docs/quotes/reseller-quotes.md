---
title: Reseller quotes
parent: Building and sending quotes
nav_order: 13
group: pricing
description: Write a quote for an end customer on behalf of a reseller, with the reseller's buy price worked out on every line.
---

# Reseller quotes

A reseller quote is a quote you write for an **end customer** on behalf of a **reseller**: a partner who sells your services to their own customer. The end customer sees the quote and its prices. The reseller pays you a lower buy price and keeps the difference.

Use a reseller quote only for that arrangement. For a client you bill directly, create an ordinary quote.

## Before you start

- Both the reseller and the end customer must be clients in QuoteOwl.
- The reseller must be marked as a reseller on the **Clients** page, with their discount percentage (their tier) if they have one. An administrator does this. If no client is marked, the builder says "No resellers yet. Mark a client as a reseller on the Clients page first."

![A client's page with the reseller tick box, discount and save button marked]({{ "/assets/images/screenshots/quotes/reseller-quotes/01-mark-a-reseller.png" | relative_url }}){: width="2720" height="2139" loading="lazy" }
*On the Clients page, 1, tick This client is a reseller, 2, enter the discount, 3, and save, 4.*
{: .qo-shot }

## Create a reseller quote

1. On the **Quotes** list, click **Create Reseller Quote**.

   ![The Quotes screen with the Create Reseller Quote button marked]({{ "/assets/images/screenshots/quotes/reseller-quotes/02-create-reseller-quote.png" | relative_url }}){: width="2720" height="1845" loading="lazy" }
   *Create Reseller Quote is beside Create Quote on the Quotes page.*
   {: .qo-shot }

2. Choose a template or **Start Blank**.
3. In the reseller box, **Select the reseller**.
4. In **End customer**, choose the customer the quote is for.
5. Type a **Quote Title**.
6. Click **Create Quote**. A reseller quote cannot be created without a reseller.

![The new reseller quote with the reseller, end customer, title and Create Quote button numbered]({{ "/assets/images/screenshots/quotes/reseller-quotes/03-reseller-and-customer.png" | relative_url }}){: width="2720" height="1856" loading="lazy" }
*Choose the reseller (1) and the end customer (2), type a title (3), then click Create Quote (4).*
{: .qo-shot }

From here you build the quote as usual. The prices you set are what the **end customer** pays.

## The reseller's buy price on each line

Each line has a **Reseller** figure: what the reseller pays you for that line. The end customer never sees it.

| Control | What it does |
|---|---|
| **Earns** ticked | The reseller earns on this line. Their buy price is the list price less their tier. |
| **Earns** not ticked | Pass-through. The reseller is billed what the customer pays and earns nothing on this line. |
| Click the **Reseller** figure | Type a buy price for this line yourself. The line is marked **Manual**. |
| **Auto** | Drops your typed price and works the buy price out from the reseller's tier again. |

A line shows "No reseller buy price — set a tier on the reseller or type a price" when the reseller should earn on it but there is nothing to work the price out from.

![Lines on a reseller quote with the reseller's price, Earns box, Manual marker, Auto link and margins numbered]({{ "/assets/images/screenshots/quotes/reseller-quotes/04-buy-price-on-a-line.png" | relative_url }}){: width="2720" height="1822" loading="lazy" }
*1 is what the reseller pays you, 2 is Earns, 3 marks a price you typed, 4 goes back to the automatic price, 5 is your margin and 6 the reseller's.*
{: .qo-shot }

### Worked example

A reseller has a tier of 20%. A line has a list price of $100.00, quantity 10, and costs you $55.00 a unit.

| | **Earns** ticked | **Earns** not ticked |
|---|---|---|
| End customer pays | $1,000.00 | $1,000.00 |
| Reseller pays you | 10 × $80.00 = $800.00 | $1,000.00 |
| Reseller keeps | $200.00 | $0.00 |
| Your margin | $800.00 − $550.00 = $250.00 | $1,000.00 − $550.00 = $450.00 |

{: .note }
A tier of 0% is a real tier: that reseller buys at list price. It is not the same as having no tier set.

## Margins on a reseller quote

Each section with reseller lines shows a band with:

- **Reseller lines:** how many there are,
- **MSP margin:** what you make, shown only to users who can see cost, and
- **Reseller margin:** what the reseller makes.

If the reseller would lose money on a line or a section, because the customer's price has been discounted below the reseller's buy price, the figure turns red with a warning. Lower the reseller's price on the line if that is not intended.

### Your margin in the totals bar

From stable version 1.22.67 and beta version 1.22.68, the totals bar of a reseller quote shows **Reseller pays**, and your profit and margin are worked out from that figure. The margin is labelled **Your margin on the reseller price**. The customer's totals beside it are unchanged. As on any quote, cost, profit and margin show only to users who can see cost.

- After you change the reseller or a list price, the bar reads **worked out when the quote is saved** until the quote has been saved.
- If a line the reseller earns on has no reseller price, the bar says **No reseller price on** with the line's name, or the number of lines, and your margin reads **not known yet**. Type a price in that line's reseller price field.
- **Below N% floor** appears when your margin on the reseller price is under your margin floor.

In earlier versions the bar used the end customer's price, so it could show a higher margin than you really make on a reseller quote.

### Approval on a reseller quote

The internal approval check uses the same figure: your margin on what the reseller pays, for the quote as it is offered. A line the reseller earns on (**Earns** ticked) that has no reseller price also asks for approval, shown as **Reseller Price Missing**. This counts for every such line the client could choose, optional ones included, because Syncro bills nothing for the quote when the client accepts such a line and you would have to bill the reseller by hand. See [Approvals]({{ "/docs/quotes/approvals/" | relative_url }}).

## Time-and-materials projects

On a time-and-materials phase, a reseller quote adds **Reseller rate ($/hr)**: what the reseller pays you per hour. Leave it empty to pass the customer's rate through, so the reseller earns nothing on that phase.

## What the end customer sees

The end customer's quote page and PDF show the customer's prices only. The reseller's name, and logo if they have one, appear on the quote alongside yours. The reseller's buy prices, their tier and your costs are never shown.

![The client's page for a reseller quote with both company names marked]({{ "/assets/images/screenshots/quotes/reseller-quotes/05-client-view.png" | relative_url }}){: width="2720" height="1638" loading="lazy" }
*The end customer sees your name and the reseller's name together at the top of the quote.*
{: .qo-shot }

## After acceptance

When the end customer accepts, billing goes to the **reseller** at the reseller's prices, not to the end customer. See [Reseller quotes after acceptance]({{ "/docs/after-acceptance/reseller-quotes-after-acceptance/" | relative_url }}) and [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Good to know

- The reseller's buy prices are included in a [JSON export]({{ "/docs/quotes/export-a-quote/" | relative_url }}). Keep that file internal.
- A buy price you typed belongs to that reseller. If you change the reseller on the quote, buy prices are worked out again from the new reseller's tier.

### Search by reseller

{% include beta.html since="1.22.56" %}

You can find a reseller quote on the **Quotes** list by searching for the reseller's name.

## Related

- [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }})
- [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }})
- [Project sections]({{ "/docs/quotes/project-sections/" | relative_url }})
