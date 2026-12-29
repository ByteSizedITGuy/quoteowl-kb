---
title: Sync products and customers from Syncro
parent: Integrations
nav_order: 3
group: syncro
description: Keep your QuoteOwl catalog and client list in step with Syncro, and know which of your own settings a sync never overwrites.
---

# Sync products and customers from Syncro

A sync copies your Syncro products and customers into QuoteOwl so you can quote with them. It runs by itself, and you can run it whenever you need a new record straight away.

## Before you start

- QuoteOwl must be connected to Syncro. See [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }}).
- Running a sync needs the QuoteOwl **Admin** role. Reps and managers can instead import one record at a time while quoting. See [Import a customer or product while quoting]({{ "/docs/integrations/syncro-import-while-quoting/" | relative_url }}).

## The automatic sync

QuoteOwl syncs every 4 hours. You cannot change the interval.

Most runs fetch only what changed in Syncro since the last sync. From time to time a run fetches everything.

## Sync now

1. Go to **Settings** and open the **Integrations** tab.
2. In **Customer & Product Sync**, click **Sync customers & products now**.
3. Wait. The button reads "Syncing…" until the sync finishes. A large catalog takes a while.

The result reads "Synced N customers and N products."

You can also start a sync from:

- The **Customer & Product Sync** box on the dashboard.
- The **Sync customers from Syncro** button on the **Clients** page. Despite its name it syncs products too.

The **Customer & Product Sync** card in Settings and the box on the dashboard show **Last sync** and **Next scheduled**.

{: .note }
The customer and product counts shown are the number of records the last run handled, not the size of your catalog. After a run that only fetched changes they can be small, even zero.

## What a sync brings in

**For each product:** name, description, category, cost, price and SKU.

**For each customer:** company name, contact name, email, phone and address.

- A product with no cost or price in Syncro comes in at 0.00.
- On the stable release a product description longer than 255 characters is shortened to 255 characters. See [Long product descriptions](#long-product-descriptions) for the beta channel.
- Each customer has one contact in QuoteOwl: the name, email and phone on the Syncro customer record itself. Syncro's separate contact list is not imported.

If product prices show as $0.00, check that the product's cost and retail price are filled in in Syncro, then sync again.

### Long product descriptions

{% include beta.html since="1.22.57" %}

From version 1.22.57 a product description comes in whole, however long it is in Syncro. This applies to a sync and to importing a single product while quoting.

- A product already in your catalog with a shortened description gets the full text the next time a sync fetches it. Some runs fetch only the records that changed in Syncro, so this can take more than one run.
- A quote line keeps the text it had when the product was added. On a draft, click **Sync from catalog** on the line, or **Sync all from catalog** above the lines, and tick **Description** to take the full text. See [Sync a line from the catalog]({{ "/docs/quotes/sync-from-catalog/" | relative_url }}).

## What a sync overwrites

On every product and customer that is not archived, a sync replaces the fields listed above with Syncro's values. If you rename a product in QuoteOwl, the next sync puts Syncro's name back. Make those changes in Syncro.

## What a sync never overwrites

**On products**

- Billing type, **One-Time** or **Recurring**
- The **Discount Exempt** setting
- The **Reseller earns on this product** setting
- The vendor, vendor SKU and lead time
- The Cost Summary breakdown
- Whether the product is archived
- **Cost and price, once you have edited them in QuoteOwl** (see below)

**On customers**

- The client logo
- Whether the client is archived
- The reseller setting and reseller discount

{: .note }
An archived product or client is not updated by a sync at all.

## Your own cost and price

When you edit a product's **Cost** or **Price** on the **Products** page, QuoteOwl protects both from future syncs. The edit dialog says so: "Edited cost/price are protected from Syncro sync."

- The product list shows Syncro's figure in small type under your own.
- To go back to Syncro's figures for one product, open **Edit** and click **Revert to Syncro prices**.

![Edit Product window over the Products page with the cost and price, Revert to Syncro prices and the protected price line numbered]({{ "/assets/images/screenshots/integrations/syncro-sync/02-own-price-protected.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Change the cost or price in 1. The line at 3 says it is protected from Syncro sync. 2 puts Syncro's prices back.*
{: .qo-shot }

### Revert the whole catalog to Syncro pricing

Use this only when you want to throw away every price you set in QuoteOwl.

1. Go to **Settings** and open the **Integrations** tab.
2. Under **Danger zone**, find **Revert catalog pricing to Syncro**. It appears only when at least one product has its own pricing.
3. Click **Revert pricing…**.

   ![Danger zone on the Integrations tab with the Revert pricing button outlined]({{ "/assets/images/screenshots/integrations/syncro-sync/03-revert-catalog-pricing.png" | relative_url }}){: width="2720" height="2371" loading="lazy" }
   *Revert pricing is in the Danger zone near the middle of the Integrations tab. It shows only when a product has its own price.*
   {: .qo-shot }

4. Read the list of products that will lose pricing you set.
5. Type `RESYNC CATALOG` and click **Revert catalog to Syncro**.

![Window listing products that will lose their own pricing, with the list, the confirmation box and the final button numbered]({{ "/assets/images/screenshots/integrations/syncro-sync/04-revert-catalog-window.png" | relative_url }}){: width="2720" height="2371" loading="lazy" }
*Check the products and prices in 1. Type RESYNC CATALOG in 2, then click 3. There is no undo.*
{: .qo-shot }

{: .warning }
This replaces every product's cost and price with the last figures Syncro sent. It cannot be undone. It does not contact Syncro, so the figures may be as old as your last sync.

## Records removed from Syncro

When a product or customer no longer exists in Syncro, the dashboard shows "N products and N clients removed from Syncro. Review and take action." Click **Review**, then choose **Archive** or **Delete** for each record.

Nothing is removed for you. Because removals are only detected on a run that fetches everything, a deletion in Syncro can take a day or more to appear here.

## If Syncro is not connected

The sync buttons are replaced by "Syncro isn't connected. Connect it in Settings → Integrations to pull your customers and products."

## Related

- [Import a customer or product while quoting]({{ "/docs/integrations/syncro-import-while-quoting/" | relative_url }})
- [Vendors]({{ "/docs/after-acceptance/vendors/" | relative_url }})
- [The default Syncro item for custom lines]({{ "/docs/after-acceptance/default-syncro-item/" | relative_url }})
- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [Clients]({{ "/docs/settings/clients/" | relative_url }})
