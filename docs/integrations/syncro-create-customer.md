---
title: Create a customer in Syncro from QuoteOwl
parent: Integrations
nav_order: 5
group: syncro
description: Add a brand-new customer from QuoteOwl, with a search of Syncro first so you do not create a duplicate.
---

# Create a customer in Syncro from QuoteOwl

Clients live in Syncro. When you need to quote a company that is in neither system, the **New client** dialog creates the customer in Syncro and links it in QuoteOwl in one go. It makes you search Syncro first, which is what stops duplicate customers.

## Before you start

- QuoteOwl must be connected to Syncro. A client cannot be created in QuoteOwl alone.
- The Syncro API token must be allowed to create customers.
- Anyone who can create quotes can do this.

## Steps

1. Click **New client**. The button is on the **Clients** page and in the quote builder's client search when nothing matches.

   ![New Quote page with a client search that found no match and the New client link outlined]({{ "/assets/images/screenshots/integrations/syncro-create-customer/01-new-client-in-quote.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
   *Search for the company in 1. When nothing matches, click New client, 2.*
   {: .qo-shot }

   ![Clients page with the Clients menu item and the New client button outlined]({{ "/assets/images/screenshots/integrations/syncro-create-customer/02-new-client-on-clients-page.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
   *Clients, 1, has a New client button too, 2.*
   {: .qo-shot }

2. Type the **Company name**. It is required.
3. Optional: fill in **Contact name**, **Email**, **Phone** and **Address**.
4. Click **Search Syncro**.
5. Read the results under **Existing Syncro customers**:
   - "No Syncro customers matched … Safe to create a new one." Go on to step 6.
   - A list of customers. One with a very similar name is tagged **Likely duplicate**. If the company is in the list, click **Use this** beside it. That links the existing customer and creates nothing new.

   ![New client window with a clear search result and the Create in Syncro button available]({{ "/assets/images/screenshots/integrations/syncro-create-customer/03-search-syncro.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Type the company name, 1, and click 2. When 3 says it is safe, click Create in Syncro, 4.*
   {: .qo-shot }

   ![New client window listing an existing Syncro customer tagged Likely duplicate and Already in QuoteOwl]({{ "/assets/images/screenshots/integrations/syncro-create-customer/04-likely-duplicate.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *1 lists what Syncro already has. 2 marks the same name. 3 means you can pick the client in the quote's search instead of creating it again.*
   {: .qo-shot }

6. If the company really is new, click **Create in Syncro**.

The customer is created in Syncro, added to QuoteOwl and, in the quote builder, selected on your quote.

{: .important }
**Create in Syncro** stays switched off until you have searched Syncro for exactly the company name in the box. If you change the name, search again.

{: .warning }
After the search, **Create in Syncro** is available even when likely duplicates are listed. Read the list before you click. A duplicate customer in Syncro is awkward to tidy up later.

## If it fails

| Message | What to do |
|---|---|
| "Syncro isn't connected, so customers can't be created." | Ask an admin to connect Syncro. |
| "Syncro refused to create the customer because the API token does not have permission to create customers." | Ask an admin to add that permission to the token in Syncro, then try again. |
| "The email address is not valid." | Correct the email. |
| "The customer was created in Syncro but could not be saved locally. Run a sync to import it." | The customer exists in Syncro. Do not create it again. Ask an admin to run a sync, or search for it in the quote builder and click **Import**. |
| "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." | See [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}). |

## Related

- [Import a customer or product while quoting]({{ "/docs/integrations/syncro-import-while-quoting/" | relative_url }})
- [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }})
