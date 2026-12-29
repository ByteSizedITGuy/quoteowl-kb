---
title: Templates
parent: Building and sending quotes
nav_order: 6
group: lines
description: Save a quote's line items and notes as a template, start new quotes from it, and see how each template performs.
---

# Templates

A template is a saved starting point for a quote: a set of line items and notes. Use templates for the quotes you write again and again, such as a standard managed services agreement or a new-office setup.

## Create a template from a quote

1. Open a quote that has the line items you want.

   ![The quote builder with the Save as Template button marked at the top and in the bottom bar]({{ "/assets/images/screenshots/quotes/templates/01-save-as-template-button.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Save as Template is at the top of the builder and in the bar at the bottom.*
   {: .qo-shot }

2. Click **Save as Template** in the action bar.
3. Type a **Template Name**, for example "Standard MSP Bundle". If a template with that name already exists you are told, and you can still save.
4. Optionally add a **Description** and **Template Notes**.
5. Review the list of line items. Click the remove button beside any you do not want in the template.

   ![The Save as Template window over the builder with its fields, line list and save button numbered]({{ "/assets/images/screenshots/quotes/templates/02-save-as-template-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *1 is Template Name, 2 is Description, 3 is Template Notes, 4 removes a line you don't want and 5 is Save Template.*
   {: .qo-shot }

6. Click **Save Template**.

Nothing about the client is saved in the template. The original quote is not changed.

## Create a template from scratch

1. Go to **Templates** in the QuoteOwl menu.
2. Click **Create Template**.
3. Give it a name, and optionally a **Description** and **Notes**.
4. Under **Line Items**, use **+ Add Product** and **+ Custom Item** to build the list. Set each line's type, quantity and price.
5. Click **Save Template**.

![The Create Template screen with its name, notes, line item buttons and save button numbered]({{ "/assets/images/screenshots/quotes/templates/03-create-from-scratch.png" | relative_url }}){: width="2720" height="2454" loading="lazy" }
*1 is Name, 2 is Description, 3 is Notes, 4 is + Add Product, 5 is + Custom Item and 6 is Save Template.*
{: .qo-shot }

## Start a quote from a template

1. Go to **Quotes** and click **Create Quote**.
2. On the **New Quote** screen, click the template. Each one shows its description and how many items it holds. (**Start Blank** gives you an empty quote.)

   ![The New Quote screen with a template card marked beside Start Blank]({{ "/assets/images/screenshots/quotes/templates/04-choose-template.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *1 starts an empty quote. 2 is a template: click it to start with its lines.*
   {: .qo-shot }

3. Choose the client and type a title.
4. Click **Create Quote**.

The new quote is created with the template's line items and notes. From there it is an ordinary quote: change anything you like without affecting the template.

## What a template carries

| Carried | Not carried |
|---|---|
| Line items, with their name, description, type, quantity, price, discount and optional settings | The client |
| Notes | Sections. Items arrive ungrouped; add sections on the quote and move items into them. |
| Standard attachments (beta, see below) | Content blocks and ROI blocks |

{: .tip }
Lines keep the prices that were saved in the template. If your catalog prices have changed since, open the new quote and use **Sync all from catalog** to see what differs and bring it up to date. See [Sync a line from the catalog]({{ "/docs/quotes/sync-from-catalog/" | relative_url }}).

### Standard attachments

{% include beta.html since="1.22.56" %}

A template can hold standard files that are copied onto every new quote made from it. Open the template for editing, save it, and use its **Attachments** panel. See [Attachments]({{ "/docs/quotes/attachments/" | relative_url }}).

## Manage templates

The **Templates** page lists every template with its **Name**, **Description**, number of **Items**, how often it has been **Used**, when it was **Last Used** and who created it.

- **Search templates...** filters the list.
- Sort by **Last Used**, **Most Used**, **Name** or **Newest**.
- **Edit** opens the template editor.
- **Delete** removes the template after you confirm. This cannot be undone. Quotes already made from the template are not affected.

## See how a template performs

Open a template from the list to see its figures:

| Figure | Meaning |
|---|---|
| **Times Used** | How many times the template has started a quote. |
| **Last Used** | When it last started one. |
| **Quotes Created** | Quotes made from it. |
| **Win Rate**, **Won**, **Lost** | Based on the outcomes tagged on those quotes. |
| **Recent Quotes** | The latest quotes made from it, with client, status and outcome. |

If you can only see your own quotes, the quote counts, win rate and list cover only yours, while **Times Used** and **Last Used** count everyone's.

Win rates depend on outcomes being tagged. See [Outcomes: won, lost, no decision]({{ "/docs/quotes/outcomes/" | relative_url }}).

## Templates and cost

If you are not allowed to see cost, templates do not show it to you, and saving a template you edited does not disturb the costs stored in it. See [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }}).

## Templates or bundles?

- A **template** starts a whole quote.
- A **bundle** adds a set of products to a quote you are already building.

See [Bundles]({{ "/docs/quotes/bundles/" | relative_url }}).

## Related

- [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }})
- [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }})
- [Bundles]({{ "/docs/quotes/bundles/" | relative_url }})
