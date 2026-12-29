---
title: Cost Summary categories and defaults
parent: Settings and administration
nav_order: 7
group: quotes
description: Manage the categories a quote's cost is broken down into on the Cost Summary, and choose what new quotes show beside each one.
---

# Cost Summary categories and defaults

The Cost Summary is an optional section at the top of a quote: one headline monthly figure and a chart of what that money pays for. The chart's slices are **categories** such as Security or Backup. This article covers the site-wide part: the list of categories, and what new quotes show beside each one. Adding a Cost Summary to a quote and breaking items down is covered under [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## Before you start

- You have the QuoteOwl **Admin** role.
- Both cards are on **QuoteOwl → Settings → Quotes**.

## The categories you start with

QuoteOwl creates six categories for you: **Labor & Support**, **Security**, **Backup & Recovery**, **Productivity & Licensing**, **User Awareness & Training** and **Hardware**. **Labor & Support** starts as the balancer (explained below). Rename, recolour, reorder or archive them to suit how you describe your services.

## Manage categories

In the **Cost Summary categories** card, the table lists the categories in the order the client sees them.

| To | Do this |
|---|---|
| Add a category | At the bottom, type a name in **New category**, optionally a **Description**, pick a colour, and click **Add category**. |
| Rename | Edit the name in the **Name** column. |
| Add or change a description | Type in the description box under the name. It is optional plain text. |
| Change the colour | Use the colour picker in the **Colour** column, or type a six-digit hex colour such as `#4F46E5`. |
| Reorder | Use the up and down arrows in the **Order** column. |
| Choose the balancer | Select the category in the **Balancer** column. |
| Archive | Click the archive button in **Actions**, then **Archive**. |
| Restore | Click the restore button on an archived category. |

Each change saves as you make it and is confirmed under the table, for example **Order saved.**

![Cost Summary categories card on the Quotes tab with each editable column numbered]({{ "/assets/images/screenshots/settings/cost-summary-settings/01-categories-table.png" | relative_url }}){: width="2720" height="2994" loading="lazy" }
*1 moves a category up or down, 2 sets its colour, 3 its name and description, 4 makes it the balancer, and 5 archives it.*
{: .qo-shot }

![New category fields under the categories table with the name, description, colour and Add category button numbered]({{ "/assets/images/screenshots/settings/cost-summary-settings/02-add-category.png" | relative_url }}){: width="2720" height="2065" loading="lazy" }
*Under the table, type a name, 1, and description, 2, pick a colour, 3, then click Add category, 4.*
{: .qo-shot }

### The balancer

Every item's breakdown must add up to 100% of its price. When someone changes one share of an item, another share has to absorb the difference. The **balancer** is the category that does that by default.

If no balancer is set, changes are spread across the item's other categories instead.

### Archiving

Archiving stops a category being offered when you break an item down.

- Items already using it keep it.
- Quotes already sent do not change.
- You can restore it later.
- If you archive the balancer, no balancer is set until you choose another.

Categories are archived, not deleted, so past quotes always keep their meaning.

## Defaults for new quotes

The **Cost Summary defaults for new quotes** card sets what a new quote shows next to each category in the chart's legend.

1. Under **Next to each category**, tick or clear:
   - **Show the dollar amount**
   - **Show the share (%)**
2. Click **Save**. You see **Saved. New quotes start with these; existing quotes keep their own.**

![Cost Summary defaults card on the Quotes tab with its two tick boxes and Save button numbered]({{ "/assets/images/screenshots/settings/cost-summary-settings/03-defaults-for-new-quotes.png" | relative_url }}){: width="2720" height="2033" loading="lazy" }
*Choose whether new quotes show the dollar amount, 1, and the share, 2, next to each category, then click Save, 3.*
{: .qo-shot }

Both start ticked. With both off, the client sees only the category names. The headline figure and the unit prices always show.

Each quote can change this in the builder. Changing the default does not affect quotes that already exist.

## What your client sees

- The categories appear in your order, in your colours, in the chart on quotes that show a Cost Summary.
- Where you wrote a description, the client can open it beside the category name.
- A finalized quote keeps the category names, colours and descriptions it was finalized with. Renaming a category later does not change quotes already sent.

{: .note }
Categories and breakdowns only describe a price. They never change what an item costs the client.

## If the cards say they are not available

If a card reads **Cost Summary categories are not available on this site yet**, a QuoteOwl update has not finished updating its data. Reload the page. If the message stays, see [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }}).

## Related

- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }}), where you set each product's breakdown
- [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
