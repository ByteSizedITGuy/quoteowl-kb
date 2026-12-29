---
title: Import a customer or product while quoting
parent: Integrations
nav_order: 4
group: syncro
description: Bring one customer or one product in from Syncro at the moment you need it, without running a full sync.
---

# Import a customer or product while quoting

When you are building a quote and the customer or product you need is in Syncro but not yet in QuoteOwl, you can bring in just that one record. You do not need to wait for the next sync or ask an admin to run one.

## Before you start

- QuoteOwl must be connected to Syncro.
- Anyone who can create quotes can do this, including reps.

## Import a customer

1. In the quote builder, type the company name in the client search box. Type at least two characters.
2. If QuoteOwl has no matching client, it checks Syncro by itself. You see "Checking Syncro…".
3. Under **Found in Syncro**, click **Import** beside the right customer.

The customer is brought in and selected on the quote.

Some rows show **Use** in place of **Import**. That customer is already in QuoteOwl and your search words simply did not find it. **Use** selects it.

From beta version 1.22.66, a customer whose client is archived in QuoteOwl is marked as such. An administrator can click **Restore** there to bring the client back and use it; other people see that an administrator can restore it.

If the customer is not in Syncro either, you see "No match in Syncro either." Click **New client** to create them. See [Create a customer in Syncro from QuoteOwl]({{ "/docs/integrations/syncro-create-customer/" | relative_url }}).

## Import a product

1. In the product picker, type part of the product's name, SKU or description. Type at least two characters.
2. If your catalog has no match, QuoteOwl checks Syncro by itself.
3. Under **Found in Syncro**, click **Import** beside the right product.

The product is saved to your catalog exactly as a sync would save it, with Syncro's current cost and price, and selected.

## What to know

- QuoteOwl checks Syncro only when your own list has no match at all.
- Nothing is imported until you click **Import**. QuoteOwl never picks a match for you.
- Up to 10 matches are listed. Type more of the name to narrow them.
- Importing the same record twice does not create a duplicate.

![New Quote page with a client search that found no match in QuoteOwl or Syncro and the New client link below it]({{ "/assets/images/screenshots/integrations/syncro-import-while-quoting/03-no-match-new-client.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*If the company is not in Syncro either, 1, create it with New client, 2.*
{: .qo-shot }

## If the Syncro check does not appear

| What you see | Meaning |
|---|---|
| No Syncro section at all | Syncro is not connected. Ask an admin to connect it. |
| "Couldn't reach Syncro to check for a matching customer." | Syncro did not answer. Try again shortly. |
| "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." | QuoteOwl has paused its Syncro requests. See [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}). |

Your own client list and catalog keep working in every one of these cases.

## Related

- [Create a customer in Syncro from QuoteOwl]({{ "/docs/integrations/syncro-create-customer/" | relative_url }})
- [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
