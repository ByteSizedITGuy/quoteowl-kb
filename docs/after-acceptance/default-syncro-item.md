---
title: The default Syncro item for custom lines
parent: After a quote is accepted
nav_order: 7
group: billing
description: Choose the Syncro product that custom quote lines are filed under when they are billed.
---

# The default Syncro item for custom lines

A custom line is a quote line you typed in by hand, with no catalog product behind it. When such a line is billed in Syncro it has no Syncro product to be filed under. The default Syncro item fills that gap: every custom line is filed under the product you choose.

Set it if your Syncro reports or accounting sync depend on every invoice line having a product.

## Before you start

- You need the QuoteOwl **Admin** role.
- The product you choose must be in your QuoteOwl catalog, be active, and have come from Syncro. Many MSPs create a general product in Syncro for this, such as "Miscellaneous", and sync it.

## Steps

1. Go to **Settings** and open the **Integrations** tab.
2. Find **Default Syncro Item**.
3. Type part of a name or SKU in **Filter products** to narrow the list.
4. Pick the product in **Default item**.
5. Click **Save**.

![Settings page, Integrations tab, with the filter box, item list and Save button of the Default Syncro Item section numbered]({{ "/assets/images/screenshots/after-acceptance/default-syncro-item/01-default-syncro-item.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*On the Integrations tab, 1, narrow the list with 2, pick one general product in 3, then click Save, 4.*
{: .qo-shot }

To stop using a default, pick **None — push custom lines unmapped** and save.

## What it changes

- Only which Syncro product a custom line is filed under. The line keeps its own name, quantity and price.
- It applies to automatic pushes with either strategy and to pushes by hand.

What it does not do:

- It is not used for a catalog line. A catalog line whose own product is not linked to Syncro is sent without a Syncro product.
- With no default chosen, custom lines are still billed, with their name and price and no Syncro product.

## Warnings on the card

| Warning | What to do |
|---|---|
| "The saved default item … no longer exists." | Choose another product. Until you do, custom lines are sent without a Syncro product. |
| "The saved default item … is archived in your catalog. It still maps…" | Choose an active product if that was not intended. |
| "The saved default item … has no Syncro id, so it cannot map anything." | Choose a product that came from Syncro, or run a product sync. |

## Related

- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }})
