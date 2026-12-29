---
title: Create a quote and choose the client
parent: Building and sending quotes
nav_order: 2
group: start
description: Start a new quote, from scratch or from a template, and pick, import or create the client it is for.
---

# Create a quote and choose the client

A quote needs two things before it can be saved for the first time: a client and a title. This article covers starting the quote and finding the client, including a client who is in Syncro but not yet in QuoteOwl, and one who is in neither.

## Start the quote

1. Go to **Quotes** and click **Create Quote**.

   ![The Quotes screen with New Quote, the Quotes menu item and the Create Quote button marked]({{ "/assets/images/screenshots/quotes/create-a-quote/01-create-quote-button.png" | relative_url }}){: width="2720" height="2249" loading="lazy" }
   *Click New Quote, 1, or open Quotes, 2, and click Create Quote, 3.*
   {: .qo-shot }

2. On the **New Quote** screen choose **Start Blank** ("Empty quote, add items manually") or click one of your templates. A template starts the quote with that template's line items and notes. See [Templates]({{ "/docs/quotes/templates/" | relative_url }}).

   ![The New Quote screen with a Start Blank card beside a template card]({{ "/assets/images/screenshots/quotes/create-a-quote/02-start-blank-or-template.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *1 starts an empty quote, 2 starts from a template.*
   {: .qo-shot }

3. The quote builder opens with the heading **New Quote**.
4. Choose the **Client** (see below).
5. Type a **Quote Title**, for example "IT Infrastructure Upgrade — Acme Dental".
6. Add line items if you like. See [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }}).
7. Click **Create Quote**.

![The New Quote builder with the client, title, logo upload and Create Quote button numbered]({{ "/assets/images/screenshots/quotes/create-a-quote/03-client-title-create.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*1 choose the client, 2 type a title, 3 add a logo if you like, 4 create the quote.*
{: .qo-shot }

The button stays unavailable until the quote has both a client and a title. After the first save the heading changes to **Edit Quote** and the rest of the builder (issue date, expiry, content blocks, ROI blocks, reminders) becomes available.

{: .note }
Some things need the quote to be saved once before you can use them. Until then the builder says so, for example "Save the quote to assign items to sections" or "Save the quote to add content blocks".

### Title length

{% include beta.html since="1.22.56" %}

A title longer than 255 characters is refused with a message. Shorten it and save again.

## Choose the client

1. Click in the **Client** box and start typing. You can search by company, contact name or email.

   ![The New Quote builder with cedar typed in the Client box and one matching client listed]({{ "/assets/images/screenshots/quotes/create-a-quote/04-search-client.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
   *1 search by company, contact name or email, then 2 click the client.*
   {: .qo-shot }

2. Click the client in the list.

The chosen client appears with a **Change** link in case you picked the wrong one.

Once the quote is saved, a line under the client tells you where the quote will be emailed, for example "Will be sent to Dana Lee <client@example.com> — from the client record, as it stands today." If the client has no email address, you see **No email address on file for this client.** Sending will fail until one is added.

### The client is in Syncro but not in QuoteOwl

Clients come from Syncro. If your search finds nothing in QuoteOwl, QuoteOwl checks Syncro for you and shows **Checking Syncro…**.

- Matches appear under **Found in Syncro**. Click **Import** to bring that customer into QuoteOwl and select it for this quote. If the customer is already in QuoteOwl and your search simply did not find it, the button reads **Use** instead.
- If Syncro has nothing either, you see **No match in Syncro either.**

Importing is never automatic. You always choose which Syncro customer to bring in.

{: .note }
If Syncro is not connected, or cannot be reached at that moment, the Syncro lookup is skipped and you can still pick from the clients already in QuoteOwl.

### The client is new

1. In the client search, click **New client**.

   ![The New Quote builder with no match for Juniper Bakery and a New client link below the search]({{ "/assets/images/screenshots/quotes/create-a-quote/06-client-not-found.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
   *1 says there is no match in Syncro either. Click 2 to add the client.*
   {: .qo-shot }

2. Fill in **Company name**. **Contact name**, **Email**, **Phone** and **Address** are optional, but add the email now if you plan to email the quote.
3. Click **Search Syncro**. QuoteOwl looks for existing Syncro customers with that company name.
   - If it finds any, they are listed under **Existing Syncro customers**. A close match is marked **Likely duplicate**, and one that is already in QuoteOwl is marked **Already in QuoteOwl**. Click **Use this** to use the existing customer instead of creating a second one.
   - If it finds none, you see that it is safe to create a new one.
4. Click **Create in Syncro**. QuoteOwl creates the customer in Syncro, links it in QuoteOwl and selects it for your quote.

![The New client window over the quote builder with its search and create buttons numbered]({{ "/assets/images/screenshots/quotes/create-a-quote/07-new-client-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Type the company name, 1, and click Search Syncro, 2. When 3 says it is safe, click Create in Syncro, 4.*
{: .qo-shot }

{: .important }
**Create in Syncro** stays unavailable until you have searched Syncro for the exact company name in the box. If you change the name, search again. This is what stops duplicate customers.

If Syncro is not connected, the dialog says so and points you to **Settings → Integrations**. A client cannot be created without Syncro.

## Add the client's logo

When a client is selected, a logo upload appears in the builder. Upload a PNG, JPEG or WebP image of up to 2 MB. The logo is stored on the client and shown on that client's quotes.

## Changing the client later

You can change the client while the quote is a draft. After the quote is finalized, the client's copy is fixed, including the email address it goes to. Changing the client record afterwards does not redirect the quote. Revise the quote instead.

![A draft quote in the builder with the client box and the address the quote will be sent to marked]({{ "/assets/images/screenshots/quotes/create-a-quote/08-change-client.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Pick a different client in 1 while the quote is a draft. 2 shows where the quote will be sent.*
{: .qo-shot }

## Related

- [A tour of the quote builder]({{ "/docs/quotes/quote-builder-tour/" | relative_url }})
- [Reseller quotes]({{ "/docs/quotes/reseller-quotes/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }}) for connecting Syncro
