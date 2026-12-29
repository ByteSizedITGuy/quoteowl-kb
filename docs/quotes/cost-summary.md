---
title: The Cost Summary
parent: Building and sending quotes
nav_order: 23
group: content
description: Put one headline figure and a chart of what it pays for at the top of a quote, and control how much detail the client sees.
---

# The Cost Summary

The Cost Summary is a short section at the top of a quote: one headline figure for what IT costs each month, a chart of what that money pays for (labour, security, backup and so on), and the unit price of a few items you choose, such as "Per person".

Use it when the person approving the quote wants the answer on one screen before they read the line items.

The summary never changes a price. It is a different view of the same quote.

## Before you start

The chart is built from **categories**, which your administrator sets up under **Settings → Quotes → Cost Summary categories**. If there are none, the panel tells you and links there. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

## Switch the summary on

1. In the quote builder, find the **Cost Summary** panel below the line items.
2. Tick **Show a Cost Summary on this quote**.
3. Set the options (below). The **Preview** in the panel updates as you go.

![The Cost Summary panel, with its settings on the left and a preview chart on the right, each numbered]({{ "/assets/images/screenshots/quotes/cost-summary/01-cost-summary-panel.png" | relative_url }}){: width="2720" height="1656" loading="lazy" }
*1 switches the summary on. 2 to 5 set the title, chart, itemized quote and optional items. 6 and 7 choose what shows next to each category. 8 is the preview.*
{: .qo-shot }

### Cost Summary settings

| Setting | What it does |
|---|---|
| **Summary title** | The heading the client sees, up to 120 characters. Leave it blank for "Your IT costs". |
| **Chart** | **Bar** or **Pie**. The PDF always prints a bar. |
| **Itemized quote** | **Collapsed — the client clicks to see the details**, or **Shown below the summary**. Either way the client can always reach every line they are signing. |
| **Keep optional items visible when the details are collapsed** | Items the client can switch on or off stay on the page with their switch; the rest stays behind **View itemized details**. Only applies when the itemized quote is collapsed. |
| **Show the dollar amount** | Shows each category's amount in the legend. |
| **Show the share (%)** | Shows each category's percentage in the legend. |

With both legend options off, the client sees only the category names. The headline and the unit prices always show.

Until you change the legend options on a quote, it follows your site default from **Settings → Quotes**.

## The headline

- The headline is the quote's own **monthly** total, shown as "$X/mo".
- One-time charges appear beneath it as "plus $X one-time".
- A quote with no monthly charges uses the one-time total as its headline.

Items that are not in the quote's total are not in the summary either: vendor-billed lines, deposits, optional items that start off, and the options the client has not chosen.

## Break items down into categories

Each item can be split across categories by **percentage of its price**. For example, a $56.00 user could be 50% Security, 18% Labor & Support, 18% User Awareness and 14% Backup. On a quote with ten of those users, the chart shows $280.00 of security, and so on.

There are two places to set a breakdown:

- **In the catalog.** Edit a product and fill in its Cost Summary breakdown. New quote lines for that product start with it.
- **On the quote.** Open the line's options and, under **Cost Summary**, click **Edit breakdown**. This changes the breakdown for this quote only.

![A line in the builder with its Cost Summary options open and the breakdown buttons, unit price box and unit label numbered]({{ "/assets/images/screenshots/quotes/cost-summary/02-line-cost-summary.png" | relative_url }}){: width="2720" height="1980" loading="lazy" }
*1 is Edit breakdown, 2 Use product breakdown, 3 Show unit price on the summary, 4 its Unit label.*
{: .qo-shot }

In the breakdown editor:

1. Click **Add component** and choose a category. A breakdown can have up to 12 components.
2. Type a percentage, or a dollar amount.
3. The components always total 100%. When you change one, the others move to make room.

![The breakdown editor with four categories, one of them locked, and its fields and buttons numbered]({{ "/assets/images/screenshots/quotes/cost-summary/03-breakdown-editor.png" | relative_url }}){: width="2720" height="2429" loading="lazy" }
*1 is the category, 2 its percentage and dollar amount, 3 the padlock that holds a share (Security is locked), 4 Add component, 5 how the others change.*
{: .qo-shot }

Under **When I change one component** you choose how they move:

- **(Your balancing category) absorbs it.** One category takes the whole difference.
- **Spread it across the others.** The difference is shared.

Click the padlock on a component to lock it. Locked components keep their share when you change another. A single component is always 100%.

### Items that are not broken down

A line with no breakdown is counted under a neutral **Other** slice, and the panel lists those lines. To fix it:

- open the line's **Cost Summary** and break it down,
- click **Use product breakdown** on the line to copy the breakdown from its catalog product, or
- click **Fill from the catalog** in the panel to do that for every such line at once.

{: .note }
A breakdown you add to a product later does not change lines already on a quote. Use **Use product breakdown** or **Fill from the catalog** to bring it in.

![The Cost Summary preview with an Other category and a message naming one item that is not broken down]({{ "/assets/images/screenshots/quotes/cost-summary/04-lines-without-a-breakdown.png" | relative_url }}){: width="2720" height="2001" loading="lazy" }
*1 is the Other category, 2 names the item with no breakdown.*
{: .qo-shot }

## Show a unit price

To show a figure such as "Per person: $56.00" on the summary:

1. Open the line's **Cost Summary**.
2. Tick **Show unit price on the summary**.
3. Type a **Unit label**, up to 60 characters, for example "Per person".

The summary shows that item's price for one unit, not the line total. If the line is discounted, the list price is struck through beside the discounted price.

### Unit prices and a hidden section discount

{% include beta.html since="1.22.57" %}

An item that is lowered by a section discount you have hidden from the client gets no unit price row on the summary, because the row would show the list price beside the lower one. The item is still counted in the headline and the chart. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

## What the client sees

- The summary sits above the itemized quote, with your title, the headline, the chart, the legend and any unit prices.
- If you chose **Collapsed**, the line items are behind a **View itemized details** link.
- When the client switches optional items on or off, or changes a quantity, the summary updates with the totals.
- On the PDF the summary prints as its own first page, always with a bar chart.
- A credit line is shown as its own **Credit** figure, not inside a category.

## After the quote is finalized

The summary and its categories are fixed in the client's copy when you finalize. The panel then shows "This quote has been sent. Revise it to change the Cost Summary." If your categories change later, the preview in the builder uses today's categories, but the client still sees the version from when the quote was finalized.

## Related

- [Display options for the client page]({{ "/docs/quotes/client-page-display-options/" | relative_url }})
- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
- [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }})
