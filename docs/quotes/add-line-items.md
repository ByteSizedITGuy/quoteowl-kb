---
title: Add line items
parent: Building and sending quotes
nav_order: 4
group: lines
description: Add catalog products, several products at once, bundles and custom lines to a quote, and import a product from Syncro without leaving the quote.
---

# Add line items

A line item is one thing you are charging for. You can add products from your catalog (one or many at a time), whole bundles, or custom lines you type yourself.

You can add line items while a quote is a draft. Once it is finalized, revise it to change its lines.

## Add products from the catalog

1. In the quote builder, click **+ Add Product** next to the **Line Items** heading. To add straight into a section, use **Add item from catalog to (section name)** at the foot of that section instead.

   ![The Line Items area with the add buttons at the top and at the foot of a section numbered]({{ "/assets/images/screenshots/quotes/add-line-items/01-add-buttons.png" | relative_url }}){: width="2720" height="1582" loading="lazy" }
   *Buttons at the top of Line Items: 1 + Add Product, 2 + Custom Item, 3 + Credit. At the foot of a section: 4 Add item from catalog, 5 Add Custom Item.*
   {: .qo-shot }

2. The **Add Products** window opens on the **Products** tab.
3. Find what you need: type in the search box (it searches name, SKU and description) and, if you like, pick a category from **All Categories**.
4. Click each product you want. You can select as many as you like; the window shows how many are selected.
5. Click **Add Selected (N)**.

![The Add Products window over the builder with the search box, category list, ticked products and Add Selected button numbered]({{ "/assets/images/screenshots/quotes/add-line-items/02-add-products-window.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the search box and 2 the category list. Tick products (3), then click Add Selected (4).*
{: .qo-shot }

Each product becomes a line with the product's name, description, price, cost and billing type from the catalog, and a quantity of 1.

{: .note }
Adding a product into a term pricing section gives the new line that section's default discount for each term. See [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }}).

### The product is in Syncro but not in your catalog

If your search finds nothing in the catalog, QuoteOwl checks Syncro and shows **Checking Syncro…**. Matches are listed under **Found in Syncro**.

- Click **Import** to bring that one product into your catalog. It then appears in the list and you can select it.
- If the product is already in your catalog and the search simply missed it, the button reads **Use**.
- If Syncro has nothing either, you see **Nothing matching in Syncro either.**

This imports a single product. It does not run a full catalog sync, so it is safe to use in the middle of a quote.

## Add a bundle

A bundle is a saved set of products you often sell together.

1. Click **+ Add Product**.
2. Switch to the **Bundles** tab.
3. Expand a bundle to see what is in it.
4. Click **Add Bundle**.

![The Bundles tab of the Add Products window with a saved bundle and its Add Bundle button numbered]({{ "/assets/images/screenshots/quotes/add-line-items/04-add-bundle.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the Bundles tab and 2 a saved bundle with its number of items and price. Click Add Bundle (3) to add it all.*
{: .qo-shot }

Every active product in the bundle is added as its own line, with the bundle's quantity for that product. The lines are grouped under a **Bundle: (name)** label so you can see where they came from. If a product in the bundle is inactive it is skipped, and QuoteOwl tells you which ones were left out.

Bundle lines are ordinary lines. You can edit, move or remove each one. To take a line out of the group without removing it, open the line's options and click **Detach from bundle**.

See [Bundles]({{ "/docs/quotes/bundles/" | relative_url }}) for creating them.

## Add a custom item

Use a custom item for something that is not in your catalog, such as a one-off labour charge.

1. Click **+ Custom Item** (or **Add Custom Item** at the foot of a section).
2. A blank line appears. Type its name.
3. Set the **Type**, **Qty**, **Cost** and **Price**. A custom item starts as one-time, quantity 1, price $0.00.
4. Click the description to add one.

A custom item exists only on this quote. It is not added to your catalog.

{: .note }
If you cannot see cost, a custom item you add has no cost recorded. Ask someone who can see cost to enter it.

## Add a credit

**+ Credit** adds an amount taken off the total. See [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }}).

## Add items to a section

- Use the buttons at the foot of the section, or
- add the item anywhere and then pick the section from the **Assign to section** list on the line.

A brand-new quote must be saved once before items can be assigned to sections.

## Arrange, copy and remove lines

Each line has small buttons on its right-hand side:

- **Move up** and **Move down** change the order.
- **Duplicate item** makes a copy directly below.
- **Remove item** removes the line. An **Undo** button appears for about five seconds. It brings back only the line you removed last, and it ends sooner when you remove another line or choose Finalize, Preview, Clone, Save as Template, Export JSON or Duplicate Section. If QuoteOwl cannot delete a removed line, for example while your connection is down, it says so and tries again when you save. Finalize waits until the line is deleted.
- **Item options (optional, qty range, bundle)** opens the line's extra settings.

## Start from a template instead

If you build the same kind of quote often, save it as a template and start new quotes from it. See [Templates]({{ "/docs/quotes/templates/" | relative_url }}).

## Related

- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Sync a line from the catalog]({{ "/docs/quotes/sync-from-catalog/" | relative_url }})
