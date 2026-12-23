---
title: Bundles
parent: Building and sending quotes
nav_order: 7
group: lines
description: Group products you usually sell together into a bundle and add them all to a quote in one click.
---

# Bundles

A bundle is a saved set of catalog products, each with a quantity. Adding a bundle to a quote adds every product in it as its own line. Use bundles for things like a "New user kit" (laptop, dock, monitor, licence) or a standard security stack.

Anyone who can create quotes can add a bundle to a quote. Creating and editing bundles needs permission to manage bundles; the **Bundles** menu item appears only for those users.

## Create a bundle

1. Go to **Bundles** in the QuoteOwl menu.
2. Click **+ New Bundle**.
3. Type a name (up to 150 characters) and, optionally, a **Description**.
4. Leave **Active** ticked.
5. Click **Create Bundle**.
6. Under **Bundle Items**, click **Add Products**, select the products, and add them. A product can be in a bundle only once; duplicates are skipped.
7. Set the **Qty** for each product.
8. Click **Done**.

Drag an item by its handle to change the order. Use the remove button to take a product out.

## Add a bundle to a quote

1. In the quote builder, click **+ Add Product** (or **Add item from catalog** at the foot of a section).
2. Switch to the **Bundles** tab.
3. Expand the bundle to check its contents.
4. Click **Add Bundle**.

Each product becomes a line with the bundle's quantity for it. The lines sit together under a **Bundle: (name)** label.

Products that are inactive are skipped. QuoteOwl tells you which ones were not added. If every product in the bundle is inactive, nothing is added.

## After a bundle is on a quote

The lines are ordinary lines:

- Change any line's quantity, price or discount.
- Remove lines you do not need for this client.
- Open a line's options and click **Detach from bundle** to keep the line but drop it from the bundle group.

The bundle label is for your convenience in the builder. Changing the bundle later does not change quotes that already used it.

## Manage bundles

On the **Bundles** page:

- **Search bundles...** filters by name.
- The filter switches between **All** and **Active Only**.
- **Edit** changes the name, description, active status and items.
- **Delete** removes the bundle and its item list after you confirm. Quotes that used it keep their lines.

## Tips

- Keep bundles small and specific. Several focused bundles are easier to combine than one large one.
- For a whole starting quote, with custom lines and notes, use a [template]({{ "/docs/quotes/templates/" | relative_url }}) instead.
- To offer the client a choice between packages, add each bundle into its own option of a [section group]({{ "/docs/quotes/choose-one-sections/" | relative_url }}).

## Related

- [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }})
- [Templates]({{ "/docs/quotes/templates/" | relative_url }})
