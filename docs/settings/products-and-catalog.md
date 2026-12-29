---
title: Products and the catalog
parent: Settings and administration
nav_order: 12
group: data
description: Find products, set their price, cost and billing type, protect them from discounts, record vendor details and archive what you no longer sell.
---

# Products and the catalog

The **Products** page is your catalog: everything you can put on a quote. Products come from Syncro. In QuoteOwl you add what Syncro does not hold: whether an item is billed once or monthly, whether it may be discounted, who supplies it, and how its price is described on a Cost Summary.

## Before you start

- Everyone with a QuoteOwl role can view the **Products** page.
- Editing or archiving a product needs the **Admin** role.
- Cost and margin are shown only to people with the **View Cost** permission.
- The vendor fields are shown to people who can manage procurement (Admins).

## Find a product

Go to **QuoteOwl → Products**. The heading shows how many products have been synced from Syncro.

- **Search:** type in the search box to match the name, SKU, description or category. Matches are highlighted.
- **Category:** choose one under **Filter by category**, or **All Categories**.
- **Billing:** click **All Billing**, **One-Time** or **Recurring**.
- **Show archived** (Admins): tick to include archived products.

The list shows 25 products per page.

![Products page searched for firewall, with the search box, category filter, Show archived and billing buttons numbered]({{ "/assets/images/screenshots/settings/products-and-catalog/01-search-products.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
*Search the catalog, 1, pick a category, 2, include archived products, 3, or show one billing type, 4.*
{: .qo-shot }

### What the columns mean

| Column | Meaning |
|---|---|
| **Product** | Name and description. |
| **SKU** | The product's SKU from Syncro, or a dash if it has none. |
| **Category** | The product category from Syncro. |
| **Cost** | What the item costs you. Needs **View Cost**. |
| **Price** | What you charge. |
| **Margin** | The margin between cost and price, as a percentage. Needs **View Cost**. |
| **Billing** | **One-Time** or **Recurring**. |
| **Vendor** | The supplier, if you recorded one. |
| **Synced** | Whether the product has been synced from Syncro. Hover to see when. |
| **Actions** | Edit and archive buttons (Admins). |

When a product's cost or price has been changed in QuoteOwl, the figure from Syncro is shown beneath it.

## Edit a product

1. Click the edit button on the product's row. The **Edit Product** window opens.
2. Change what you need (each field is described below).
3. Click **Save**.

### Cost and Price

Type the new figures. The **Margin** line updates as you type.

Once you change a cost or price here, QuoteOwl treats your figures as deliberate: later syncs from Syncro leave them alone. The window shows the **Syncro prices** for comparison. Click **Revert to Syncro prices** to drop your change and follow Syncro again.

{: .note }
Changing a product's price does not change quotes that already contain it. A line on a draft quote keeps the price it was added with until someone updates the line.

### Billing Type

- **One-Time:** charged once.
- **Recurring:** charged every month.

When the product is added to a quote or a template, the line starts with this billing type. Syncro does not supply it, so every product arrives as **One-Time**; set it once and it is kept through every sync.

{: .important }
Go through your monthly services and set them to **Recurring** before you start quoting. A recurring service left as **One-Time** lands in the wrong total and on the wrong invoice.

![Edit Product window over the Products page with the pricing fields, tick boxes and margin numbered]({{ "/assets/images/screenshots/settings/products-and-catalog/02-edit-product-window.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Change the cost, 1, price, 2, and billing type, 3. 4 blocks discounts, 5 lets resellers earn, and 6 shows the margin.*
{: .qo-shot }

### Discount Exempt

Tick **Discount Exempt** for a product whose price must not be discounted, for example a licence you resell at a fixed price. It prevents every kind of discount on the product: line discounts, section discounts and term pricing.

On a quote the line shows a **Fixed Price** badge. The person building the quote can unlock an individual line if they have a reason to; the setting is a guard rail, not a lock.

### Reseller earns on this product

This only matters if you quote through resellers. When ticked, on a reseller quote the reseller buys the product at their discount off list price and keeps the difference. When clear, the product passes through at the customer's price and the reseller earns nothing on it. It can be changed on any quote line. See [Clients]({{ "/docs/settings/clients/" | relative_url }}) for reseller settings.

### Cost Summary breakdown

What the product's price is made of, as shares of the price across your [Cost Summary categories]({{ "/docs/settings/cost-summary-settings/" | relative_url }}). Quotes that show a Cost Summary start from this breakdown, and it can be changed on any quote line. It never changes the price.

- Tick **Show unit price on the summary** to list this item's price per unit under the chart, for example "Per person $59".
- **Unit label** is the wording shown, such as "Per person". Leave it blank to use the product name.

A breakdown you add to a product later does not change lines already on quotes.

![Edit Product window scrolled to Cost Summary breakdown with the category shares, unit price tick box and unit label numbered]({{ "/assets/images/screenshots/settings/products-and-catalog/03-cost-summary-breakdown.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Split the price into categories, 1. Tick 2 to show a price per unit on the summary, and name the unit in 3.*
{: .qo-shot }

### Procurement vendor

Record who supplies the product, so procurement orders created after an acceptance are filled in for you.

- **External vendor item:** tick if the item is ordered from a supplier.
- **Vendor:** choose from your vendor list.
- **Vendor SKU:** the supplier's part number.
- **Lead Time (days):** how long the supplier usually takes.

Click **Save Vendor Info**. This section has its own button and is saved separately from **Save**. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

## Archive a product

Click the archive button on the product's row. An archived product:

- is hidden from the catalog and can no longer be added to quotes;
- stays on quotes that already use it;
- is left untouched by Syncro syncs.

To bring it back, tick **Show archived** and click the unarchive button.

## Add a product

Products are created in Syncro. Add the product there, then either wait for the next automatic sync (every 4 hours) or run one now. See [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}).

Someone building a quote can also search for a product that is in Syncro but not yet in QuoteOwl and bring that one product in from the product picker.

For a one-off item that does not belong in your catalog, add a custom line to the quote instead. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## If costs look wrong

If a notice at the top of the page says some products have a missing cost, see [Repairing catalog pricing]({{ "/docs/settings/repairing-catalog-pricing/" | relative_url }}).

## Related

- [Templates and bundles]({{ "/docs/settings/templates-and-bundles/" | relative_url }})
- [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }})
- [Cost Summary categories and defaults]({{ "/docs/settings/cost-summary-settings/" | relative_url }})
