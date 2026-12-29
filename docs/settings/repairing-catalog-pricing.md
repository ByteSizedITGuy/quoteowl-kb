---
title: Repairing catalog pricing
parent: Settings and administration
nav_order: 16
group: data
description: Put one product, a handful of products or the whole catalog back to the cost and price held in Syncro.
---

# Repairing catalog pricing

When you change a product's cost or price in QuoteOwl, QuoteOwl stops overwriting it from Syncro. That is what you want for a price you set on purpose. It is not what you want when a figure is simply wrong. QuoteOwl has three ways to hand pricing back to Syncro, from the gentlest to the most sweeping. Use the smallest one that solves your problem.

| Tool | Affects | Where |
|---|---|---|
| **Revert to Syncro prices** | One product | **Products → Edit** |
| **Review & repair** | Only products with a missing cost, and only the ones you tick | **Products** (the notice at the top) |
| **Revert catalog pricing to Syncro** | Every product whose pricing you changed | **Settings → Integrations → Danger zone** |

All three need the **Admin** role.

{: .note }
None of these tools contacts Syncro. They restore the cost and price QuoteOwl recorded at its last sync, which may be as old as that sync. If Syncro's prices have changed since, run a sync first. See [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}).

## One product: Revert to Syncro prices

1. Go to **Products** and click the edit button on the product.
2. Under **Syncro prices**, compare Syncro's cost and price with yours.
3. Click **Revert to Syncro prices**.

![Edit Product window over the Products page with the Syncro prices box and the revert link numbered]({{ "/assets/images/screenshots/settings/repairing-catalog-pricing/01-revert-one-product.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Compare your price with Syncro's in 1, then click Revert to Syncro prices, 2, to put it back.*
{: .qo-shot }

The product takes Syncro's figures and follows Syncro again on later syncs. The link is only shown for a product whose pricing was changed in QuoteOwl.

## Products with a missing cost: Review & repair

If any product sells for a price but is recorded as costing nothing, a notice appears at the top of the **Products** page, for example **3 products have a missing cost**. A zero cost makes the product's margin read as 100%, which hides thin margins from your [pricing rules]({{ "/docs/settings/pricing-governance/" | relative_url }}).

1. Click **Review & repair**. The **Repair product costs** window lists each affected product with its **Price**, its **Cost now** and its **Cost after**.
2. Tick the products to repair.
3. Click **Repair (n) products**.

Each ticked product has its cost restored from the figure Syncro sent and goes back to following Syncro. Prices you set deliberately on other products are not touched.

If **Cost after** reads **next sync**, QuoteOwl has no Syncro cost stored for that product and cannot restore it straight away. Ticking it makes the product follow Syncro again, so the next sync brings the real cost in.

{: .tip }
If a product really does cost you nothing, leave it unticked.

## The whole catalog: Revert catalog pricing to Syncro

This replaces every product's cost and price with the last figures Syncro sent and clears every pricing change made in QuoteOwl. Use it when the catalog's pricing is in a state you no longer trust and you want to start again from Syncro.

The **Danger zone** card appears on **Settings → Integrations** only when at least one product's pricing differs from Syncro by your own change.

1. Read the card. It tells you how many products currently override Syncro, and how many of those look deliberate: prices somebody chose, which you would lose.
2. Click **Revert pricing…**.

   ![Danger zone card on the Integrations tab with the Revert pricing button marked]({{ "/assets/images/screenshots/settings/repairing-catalog-pricing/03-danger-zone.png" | relative_url }}){: width="2720" height="2371" loading="lazy" }
   *On the Integrations tab, 1, read the Danger zone card before you click 2. It replaces every price you've set.*
   {: .qo-shot }

3. In the **Revert the entire catalog to Syncro?** window, check the table headed **Pricing that will be replaced**. It compares **Yours** with **Syncro** for the products that look deliberate.
4. Type the confirmation phrase shown in the window.
5. Click **Revert catalog to Syncro**.

You see how many products were reverted. From then on every product follows Syncro on each sync.

{: .warning }
There is no undo button. QuoteOwl keeps a record of the figures it replaced; contact QuoteOwl support if you need them back. If the card says some overrides look deliberate, write those prices down first, or use **Review & repair** or the single-product revert instead.

## What these tools do not change

- Quotes. A line already on a quote keeps its price and cost. Nothing sent to a client changes.
- Billing type, the **Discount Exempt** setting, vendor details and Cost Summary breakdowns.
- Archived products.

## Related

- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})
