---
title: Products or customers are missing or out of date after a sync
parent: Troubleshooting and FAQ
nav_order: 13
group: syncro
description: Bring a missing Syncro customer or product into QuoteOwl, and understand why a price or a record did not change after a sync.
---

# Products or customers are missing or out of date after a sync

## What you see

- A customer or product you added in Syncro is not in QuoteOwl.
- A product's price or cost in QuoteOwl does not match Syncro.
- Products show $0.00.
- A record you deleted in Syncro is still in QuoteOwl.
- A quote still shows the old price after the product changed.

## How the sync works

QuoteOwl pulls your customers and products from Syncro automatically every 4 hours. Syncro is the source: customers are created there, and QuoteOwl links to them.

A sync brings in, for products, the name, description, category, SKU, cost and price; and for customers, the company name, contact name, email, phone and address. Everything else you set in QuoteOwl is yours and is never overwritten by a sync: a product's billing type, vendor details, **Discount Exempt**, **Reseller earns on this product** and Cost Summary breakdown, and a client's logo and reseller settings.

## What to do

### A customer or product is missing

**If you are building a quote right now**, you do not need to wait or ask an Admin:

1. In the client picker, type at least two letters of the company name. If QuoteOwl has no match, it checks Syncro for you and lists matches under **Found in Syncro**.
2. Click **Import** next to the right one. (**Use** appears instead when the customer is already in QuoteOwl.)
3. The product picker works the same way: search, and click **Import** under **Found in Syncro**.

Nothing is imported until you click. If the picker says "No match in Syncro either.", the record is not in Syncro under that name.

**To create a customer that is in neither system**, click **New client**. QuoteOwl makes you search Syncro for the company name first, to prevent duplicates, then creates the customer in Syncro and links it. If Syncro already has a similar name, the match is marked **Likely duplicate**; click **Use this** instead of creating another.

![New client window with a similar company marked Likely duplicate and a Use this button]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/03-new-client-duplicate.png" | relative_url }}){: width="2720" height="1656" loading="lazy" }
*Type the company name, 1, and click Search Syncro, 2, first. Likely duplicate, 3, warns you that the customer already exists.*
{: .qo-shot }

**To bring everything up to date**, a QuoteOwl Admin can run a sync at once from any of these:

- **Dashboard → Customer & Product Sync → Sync customers & products now**
- **Settings → Integrations → Customer & Product Sync**
- **Clients → Sync customers from Syncro**

![Integrations tab in Settings with the last and next sync times and the sync button numbered]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/04-customer-and-product-sync.png" | relative_url }}){: width="2720" height="1927" loading="lazy" }
*On the Integrations tab, 1, check when the last sync finished, 2, and when the next is due, 3. Click 4 to run one now.*
{: .qo-shot }

All three run the same sync of customers and products. If you see "A sync is already in progress.", wait for it to finish.

### The sync is not running

Check the **Customer & Product Sync** box:

| You see | What to do |
|---|---|
| **Not connected** | Connect Syncro under **Settings → Integrations**. |
| **Failed**, with **Consecutive failures** | Hover over the **Syncro** badge in **System Health** on the Dashboard to read the reason, then see [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }}). |
| **Never synced** | Click **Sync customers & products now**. |
| **Overdue** (from beta version 1.22.66) | The last good sync is more than a day old. Click **Sync customers & products now**. If it comes back, ask your host to make sure WordPress's scheduled tasks run. |
| **Last sync** is long ago and **Next scheduled** is in the past | Your site's scheduled tasks are not running. Ask your host to make sure WordPress's scheduled tasks run, and sync by hand meanwhile. |

#### The sync says Running and never ends

Before version 1.22.66, a sync that your server interrupted could stay on **Running** for good, and no new one started. Install version 1.22.66 or later, which is on the beta channel now. The sync then starts again by itself within four hours, or at once with **Sync customers & products now**.

If Syncro could not be reached while you searched in a picker, a small grey note says so, for example "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." You can keep working with the records already in QuoteOwl.

### A product's price or cost did not change

**You edited it in QuoteOwl.** Once you change a product's cost or price in QuoteOwl, your figures are protected and a sync no longer overwrites them. On the **Products** list, such a product shows a small "Syncro: $…" line under its cost or price with Syncro's figure.

To go back to Syncro's figures: click **Edit** on the product, then **Revert to Syncro prices**. From then on the product follows Syncro again.

![Edit Product window over the Products page with the Syncro prices box and the revert link numbered]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/06-revert-to-syncro-prices.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Compare your price with Syncro's in 1, then click Revert to Syncro prices, 2, to put it back.*
{: .qo-shot }

**The product is archived.** A sync does not update an archived product. Tick **Show archived** on the Products list and unarchive it.

**The sync has not run since the change.** Run one, or wait for the next scheduled run.

### Products show $0.00

A sync takes a product's cost and retail price from Syncro. If either is empty on the product in Syncro, QuoteOwl stores zero. Fill in the cost and retail price in Syncro and sync again, or set them in QuoteOwl with **Edit** on the product.

If the top of the **Products** page shows a box such as "12 products have a missing cost", some products are recorded as costing nothing although they have a price, which makes their margin read 100%. Click **Review & repair**, tick the products, and confirm. Their cost is restored from Syncro's figure, and prices you set on purpose elsewhere are not touched.

### You want the whole catalog to match Syncro again

Under **Settings → Integrations**, the **Danger zone** box **Revert catalog pricing to Syncro** replaces every product's cost and price with the last figures Syncro sent and removes every protected price. It shows how many products would lose pricing that looks deliberate.

{: .warning }
There is no undo. To confirm you must type the phrase the dialog asks for. Use **Review & repair** instead if only the missing-cost products are wrong.

![Danger zone card on the Integrations tab with the Revert pricing button marked]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/07-danger-zone.png" | relative_url }}){: width="2720" height="2371" loading="lazy" }
*On the Integrations tab, 1, read the Danger zone card before you click 2. It replaces every price you've set.*
{: .qo-shot }

### A record deleted in Syncro is still in QuoteOwl

QuoteOwl never deletes your records on its own. When it notices that a product or client no longer exists in Syncro, the Dashboard shows a box such as "2 products removed from Syncro. Review and take action."

{: .important }
Look in Syncro first. Before beta version 1.22.66 the box could also list records that are still in Syncro.

1. Click **Review**.
2. Click **Archive** to hide the record from new quotes while existing quotes keep it, or **Delete** to remove it.

**Delete** is refused when quotes still use the record; the message tells you to archive it instead. Removals are checked less often than changes, so the box can take a day or so to appear after you delete something in Syncro. From version 1.22.66 it can take up to about two and a half days, because QuoteOwl checks twice.

To remove a client that is not in the box, see [Archive, restore or delete a client]({{ "/docs/settings/clients/" | relative_url }}#archive-restore-or-delete-a-client).

### A quote still shows the old price or name

A sync, or an edit to a product, never changes lines that are already on a quote. This keeps a quote from changing under you.

On a draft, a line whose product has changed shows a yellow **Catalog changed** badge.

![The Line Items area with a Catalog changed badge, the toolbar sync button with a count and the line's sync icon numbered]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/09-catalog-changed.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the badge on a line whose catalog product changed, 2 counts the changed lines and 3 opens the sync window for one line.*
{: .qo-shot }

1. Click **Sync from catalog** on the line, or **Sync all from catalog** above the lines.
2. Tick the values to take from the catalog: for example **Name**, **Description**, **Unit price**, **Unit cost**. Unticked values keep the quote's own.

   ![The sync window for one line with the quote's value, the catalog's value, the tick boxes and the apply button numbered]({{ "/assets/images/screenshots/troubleshooting/products-or-customers-missing-after-sync/10-choose-values-to-sync.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
   *1 is the value on this quote and 2 the value in the catalog. Tick only what you want to bring in (3), then click Apply (4).*
   {: .qo-shot }

3. Click **Apply**.

Quantities, discounts, optional settings and sections are never changed by this. It is not offered on a quote your client already holds; revise the quote first.

### The SKU or description looks wrong

- The SKU is the first SKU on the product in Syncro. A product with no SKU there has none in QuoteOwl.
- On the stable release a product description longer than 255 characters is shortened to 255 characters.
- Name and category always follow Syncro. A change made in QuoteOwl would be overwritten, so change them in Syncro.

#### Long descriptions on the beta channel

{% include beta.html since="1.22.57" %}

Product descriptions come in whole. A product that still has a shortened description gets the full text when a later sync fetches it, and a quote line takes it when you use **Sync from catalog** and tick **Description**. See [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }}).

## Related

- [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }})
- [Repairing catalog pricing]({{ "/docs/settings/repairing-catalog-pricing/" | relative_url }})
- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
