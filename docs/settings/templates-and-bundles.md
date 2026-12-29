---
title: Templates and bundles
parent: Settings and administration
nav_order: 14
group: data
description: Manage the templates and product bundles your team uses to build quotes faster.
---

# Templates and bundles

Templates and bundles both save your team from building the same quote line by line.

- A **template** is a reusable starting point for a whole quote: a set of line items with quantities and prices, plus notes.
- A **bundle** is a named group of products that is added to a quote in one click.

This article covers managing them. Using them while building a quote is covered under [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## Templates

### Who can manage templates

Everyone with a QuoteOwl role sees the **Templates** page and can create, edit and delete templates.

### Create a template from a quote

This is the quickest way: build a good quote once, then keep it.

1. Open the quote and click **Save as Template**.

   ![Quote builder with the Save as Template button marked at the top and in the bottom bar]({{ "/assets/images/screenshots/settings/templates-and-bundles/01-save-as-template-button.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Save as Template is at the top of the quote and in the bar at the bottom.*
   {: .qo-shot }

2. Enter a **Template Name**, and optionally a **Description** and **Template Notes**.
3. Review the list of line items that will be saved.
4. Click **Save Template**.

![Save as Template window over the quote builder with its fields and Save Template numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/01-save-as-template-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Name the template, 1, describe it, 2, add notes, 3, remove lines you do not need, 4, then click Save Template, 5.*
{: .qo-shot }

The quote's line items and notes are saved. Client-specific information is not included.

### Create a template from scratch

1. Go to **QuoteOwl → Templates** and click **Create Template**.
2. Enter a **Name** (required), a description and any internal notes.
3. Under **Line Items**, add products from the catalog or create custom items.
4. Click **Save Template**.

![Create Template page with the name, the Line Items buttons and the Save Template button numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/02-create-template-details.png" | relative_url }}){: width="2720" height="2460" loading="lazy" }
*Name the template, 1, add line items, 2, then click Save Template, 3.*
{: .qo-shot }

![Add Products window searched for firewall with two products ticked]({{ "/assets/images/screenshots/settings/templates-and-bundles/03-add-products-window.png" | relative_url }}){: width="726" height="687" loading="lazy" }
*Tick the products you want, then add them all at once.*
{: .qo-shot }

### Find, edit and delete

On the **Templates** page:

- use **Search templates...**, and sort by **Last Used**, **Most Used**, **Name** or **Newest**;
- click a template's name to see how it has performed: how many quotes were created from it, their win rate and the most recent ones;
- click **Edit** to change it;
- click **Delete**, then **Delete template**, to remove it. This cannot be undone. Quotes already created from the template are not affected.

![Templates page with the create button, search box, sort list and row buttons numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/04-templates-page.png" | relative_url }}){: width="2720" height="1426" loading="lazy" }
*1 makes a new template. Search, 2, or sort, 3, the list. 4 changes a template and 5 deletes it.*
{: .qo-shot }

### Good to know

- A template is a copy made at the moment you save it. Changing a template does not change quotes created from it earlier.
- A template carries line items and notes. It does not recreate the sections of the quote it was saved from; arrange sections on the new quote.
- People who cannot see cost do not see cost figures in templates either.

### Use a template

Click **New Quote**. The **New Quote** screen lists your templates; pick one instead of **Start Blank**.

![New Quote page with the Start Blank card and a saved template numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/05-use-a-template.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*Pick a template, 2, instead of Start Blank, 1.*
{: .qo-shot }

## Bundles

### Who can manage bundles

The **Bundles** page is shown to **Managers** and **Admins**. Everyone who builds quotes can add a bundle to a quote.

### Create a bundle

1. Go to **QuoteOwl → Bundles** and click **+ New Bundle**.
2. Enter a **Name** (required, up to 150 characters; each bundle needs its own name) and a **Description**.
3. Leave **Active** ticked.
4. Click **Create Bundle**. The **Bundle Items** section appears.

   ![New Bundle window over the Bundles page with its fields and the Create Bundle button numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/05-new-bundle-window.png" | relative_url }}){: width="2720" height="1562" loading="lazy" }
   *Name the bundle, 1, describe it, 2, keep Active ticked, 3, then click Create Bundle, 4.*
   {: .qo-shot }

5. Click **Add Products**, tick the products for the bundle and add them. A product can be in a bundle only once.
6. Set the quantity for each item. Drag items by the handle to reorder them, and click **×** to remove one.

![Bundle Items section with the Add Products button, quantity, drag handle and remove button numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/07-bundle-items.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Add products with 1, drag 2 to change the order, set each quantity in 3, remove a product with 4, and click Done, 5.*
{: .qo-shot }

### Find, edit and delete

On the **Bundles** page use **Search bundles...** and the **All / Active Only** filter. The table shows each bundle's **Name**, **Description**, number of **Items** and **Status** (**Active** or **Inactive**).

- Click **Edit** to change a bundle.
- Clear **Active** to retire a bundle without deleting it. An inactive bundle is not offered in the quote builder.
- Click **Delete**, then **Delete bundle**, to remove it and its item list.

![Bundles page with the new button, search box, filter and row buttons numbered]({{ "/assets/images/screenshots/settings/templates-and-bundles/08-bundles-page.png" | relative_url }}){: width="2720" height="1592" loading="lazy" }
*Bundles, 1, has the + New Bundle button, 2, a search box, 3, a filter, 4, and Edit, 5, and Delete, 6, on each row.*
{: .qo-shot }

### Good to know

- Adding a bundle to a quote adds its products as ordinary lines, grouped under the bundle's name. Each line can then be edited, or detached from the bundle, like any other.
- Changing or deleting a bundle does not change quotes that already used it.

### Use a bundle

In the quote builder, click **+ Add Product** and open the **Bundles** tab of the product picker.

![Add Products window over the quote builder with the Bundles tab open and a bundle marked]({{ "/assets/images/screenshots/settings/templates-and-bundles/09-use-a-bundle.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*In Add Products, open the Bundles tab, 1, find your bundle, 2, and click Add Bundle, 3.*
{: .qo-shot }

## Related

- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [The content block library]({{ "/docs/settings/content-block-library/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
