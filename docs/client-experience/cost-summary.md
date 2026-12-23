---
title: How the Cost Summary looks to your client
parent: What your client sees
nav_order: 10
group: figures
description: Understand the summary a client sees at the top of a quote when you switch the Cost Summary on.
---

# How the Cost Summary looks to your client

The Cost Summary is an optional panel at the top of the quote that answers two questions before the client reads a single line item: what does this cost, and what is the money for. You switch it on per quote. This article describes what the client sees.

## What the client sees

The summary is the first thing in the main column, and the progress rail lists it as **Cost Summary**. It contains:

1. **A title.** The title you gave the summary.
2. **The headline amount.** The monthly total with "/mo" when the quote has monthly charges; otherwise the one-time total with "one-time". When a quote has both, a second line reads "plus" the one-time amount "one-time".
3. **A chart.** The headline divided into your categories, each in its own colour.
4. **A legend.** A table with a **Category** column and, as you chose, an **Amount** column, a **Share** column (a percentage), both or neither.
5. **Unit pricing.** A short list of unit prices you chose to feature, for example "Per person $85.00/mo". A discounted unit price shows the list price crossed out beside it.

A category can carry a short description. The client sees it from a small information control beside the category name.

Items you have not broken down into categories are gathered into an **Other** slice.

On a quote that includes a credit, a **Credit** line under the legend shows the credit as a minus amount.

### Unit prices and a hidden section discount

{% include beta.html since="1.22.57" %}

An item lowered by a section discount you have hidden from the client has no unit price in the **Unit pricing** list. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

## It follows the client's choices

The summary is a view of the same totals as the rest of the page. When the client ticks an item, changes a quantity, picks an option or picks a term, the headline, the chart, the legend and the unit prices redraw to match. The slices always add up to the headline amount.

## Hiding the itemized quote behind one click

You can set the summary so the itemized quote starts folded away. The client then sees the summary and a **View itemized details** button. Clicking it opens the full quote; the button then reads **Hide itemized details**.

When the quote has anything the client can change, a note beside the button says "This quote has options you can change".

If you chose to keep optional items visible, the folded page still shows them under the heading **Optional items**, with the hint "Tick what you want to include. Your total updates as you choose."

{: .note }
The totals and the **Next Steps** area stay visible when the details are folded, so a client can accept without opening them.

## On an accepted quote

An accepted quote opens with its confirmation. The Cost Summary moves inside **View Proposal Details**, with the rest of what was agreed, and shows the figures for the configuration the client accepted.

## On the PDF

On the PDF the Cost Summary is the first page, with the line "The itemized quote follows on the next page."

## Related

- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [Printing and the PDF]({{ "/docs/client-experience/printing-and-pdf/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [The Cost Summary (building the quote)]({{ "/docs/quotes/cost-summary/" | relative_url }})
