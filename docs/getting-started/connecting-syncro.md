---
title: Connecting Syncro and the first sync
parent: Getting started
nav_order: 6
group: install
description: Connect QuoteOwl to your Syncro account, run the first sync of customers and products, and know how later syncs work.
---

# Connecting Syncro and the first sync

QuoteOwl takes its customers and its product catalog from Syncro, and creates estimates, invoices and tickets in Syncro after a client accepts a quote. This article covers the connection and the sync of customers and products. What is sent to Syncro after an acceptance is covered under [Integrations]({{ "/docs/integrations/" | relative_url }}).

You do this once during the [setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}), or later from Settings if you skipped that step.

## Before you start

- You have the QuoteOwl **Admin** role.
- You know your Syncro subdomain. For `your-company.syncromsp.com` it is `your-company`.
- You have a Syncro API key. QuoteOwl needs read access to:
  - **Customers**, to bring in the companies you quote for;
  - **Contacts**, for contact details;
  - **Products**, to import your catalog.

  These three are what QuoteOwl asks for and tests when you click **Validate**.

  QuoteOwl also creates estimates, invoices and tickets in Syncro when an accepted quote is pushed, creates a customer when you use **New client**, and reads invoices to follow their payment status. The test does not check these. Give the key permission to create estimates, invoices, tickets and customers, and to read invoices, if you want those features.

## Connect

1. Go to **QuoteOwl → Settings → Integrations**. (In the wizard, this is step 3.)
2. In the **Syncro Connection** card, enter the **Syncro Subdomain**.
3. Paste the **Syncro API Key**. Use the eye button to show what you pasted.
4. Click **Validate**. Under **Endpoint Validation** QuoteOwl lists each area it tested, with a tick or a cross and a short message.
5. When you see **All permissions verified. Ready to save.**, click **Save** (in the wizard, **Save & Continue**).

You see **Syncro connected. Your data is encrypted at rest.** From then on the card shows **Syncro API key is configured** with a masked version of the key. The full key is never shown again.

If validation fails, you see **Some permissions are missing. See details below.** Fix the key's permissions in Syncro and click **Re-validate**. If QuoteOwl cannot reach Syncro at all, check the subdomain for typing mistakes first.

## Run the first sync

In the wizard, step 4 (**Catalog Sync**) runs the first sync and asks which product categories you want to quote from. See [The setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}).

If you connected from Settings instead:

1. Stay on **Settings → Integrations** and find the **Customer & Product Sync** card.
2. Click **Sync customers & products now**.
3. Wait for the message, for example **Synced 42 customers and 310 products.**

The card shows **Last sync**, **Next scheduled**, and how many **Customers** and **Products** QuoteOwl holds.

## How syncing works after that

- **Automatically:** QuoteOwl pulls customers and products from Syncro every 4 hours.
- **On demand:** click **Sync customers & products now** in any of these places:
  - **Settings → Integrations → Customer & Product Sync**;
  - the **Customer & Product Sync** panel at the bottom of the **Dashboard**;
  - **Sync customers from Syncro** at the top of the **Clients** page.

  Running a sync needs the **Admin** role.

Use an on-demand sync when you have just added a customer or a product in Syncro and want it in QuoteOwl now.

{: .tip }
A salesperson who cannot run a sync does not have to wait for one. In the quote builder, searching for a client that is not in QuoteOwl yet also looks in Syncro, and the client can be brought in with one click. The same is true when adding a product. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## What a sync brings in, and what it leaves alone

**Customers** come in with their company name, contact, email, phone and address. Customers are added in Syncro, not in QuoteOwl: the **New client** button on the **Clients** page creates the customer in Syncro first and then links it.

**Products** come in with their name, description, SKU, category, cost and price. Things you set in QuoteOwl are kept on every later sync:

- **Billing type.** Every product arrives as **One-Time**. Set your monthly services to **Recurring** yourself; the setting is never overwritten by a sync.
- **Cost and price you edited.** If you change a product's cost or price in QuoteOwl, later syncs leave your figures alone until you choose **Revert to Syncro prices**.
- **Vendor details**, the **Discount Exempt** setting and the Cost Summary breakdown.
- **Archived products.** A product you archived in QuoteOwl is not updated by a sync.

See [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }}).

{: .important }
Check billing types before your first real quote. A monthly service left as **One-Time** is quoted, totalled and invoiced as a one-time charge.

{: .note }
If a product shows a price of $0.00 after a sync, open it in Syncro and check that both its cost and its retail price are filled in, then sync again.

## When something is removed in Syncro

When a synced product or customer no longer exists in Syncro, the **Dashboard** shows a notice such as **2 products and 1 client removed from Syncro. Review and take action.** Click **Review** to see them.

## The connection status

- The **System Health** row on the **Dashboard** shows **Syncro: Connected**, **Disconnected**, **Not configured** or **Error**.
- **Settings → Integrations → Circuit Breaker Status** shows whether QuoteOwl has paused its calls to Syncro after repeated failures. See [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }}).

## Changing or removing the connection

- **New key:** enter the subdomain and the new key in **Syncro Connection**, click **Validate**, then **Save**.
- **Disconnect:** click **Disconnect**. QuoteOwl removes the saved key. Syncing and the push to Syncro stop until you connect again. Your existing quotes, clients and products stay.

{: .note }
If you see **Syncro credentials could not be decrypted**, your WordPress security keys were changed and the saved key can no longer be read. Enter the API key again. See [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }}) for the same situation with the license.

## Related

- [Integrations]({{ "/docs/integrations/" | relative_url }})
- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [Clients]({{ "/docs/settings/clients/" | relative_url }})
