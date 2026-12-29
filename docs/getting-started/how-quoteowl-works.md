---
title: How QuoteOwl works
parent: Getting started
nav_order: 1
group: before
description: Understand the path a quote takes from your catalog to a client link, an acceptance and billing in Syncro.
---

# How QuoteOwl works

QuoteOwl is a WordPress plugin for managed service providers. You build a quote inside WordPress, send the client a private link, the client accepts on that page, and QuoteOwl then creates the billing records in Syncro. This article explains how those pieces fit together, so the rest of the help center makes sense.

## The pieces

| Piece | What it is | Where you work with it |
|---|---|---|
| Catalog | Your products and their cost, price and billing type. They are pulled in from Syncro. | **Products** |
| Clients | Your customers. They are pulled in from Syncro, and a new client is created in Syncro first. | **Clients** |
| Quote | Line items for one client, with optional sections, discounts, written content and terms. | **Quotes** |
| Client link | A private web page for one quote. The client needs no login. | Created when you finalize a quote |
| Acceptance | The client's recorded agreement: who accepted, when, and what they chose. | On the quote, after the client accepts |
| After acceptance | Estimates, invoices and a ticket in Syncro, a procurement order for your team, notifications, and an order tracker page for the client if you switched one on for the quote. | **Procurement**, **Syncro Push Log**, the quote itself |

![QuoteOwl Dashboard with Quotes, Clients, Products, Procurement and Syncro Push Log numbered in the left menu]({{ "/assets/images/screenshots/getting-started/how-quoteowl-works/01-where-the-pieces-are.png" | relative_url }}){: width="2720" height="2417" loading="lazy" }
*Each main piece has its place in the left menu: Quotes, 1, Clients, 2, Products, 3, Procurement, 4, and Syncro Push Log, 5.*
{: .qo-shot }

## The path of a quote

1. **You build the quote.** In **Quotes**, you choose a client, give the quote a title and add line items from your catalog. A new quote is a **Draft**. You can edit a draft freely.
2. **You finalize it.** **Finalize & Generate Link** freezes the quote, creates its client link and changes the status to **Sent**. From this point the quote cannot be edited; to change it you create a revision, which is a new version with its own link. If the quote breaks one of your pricing rules (for example a margin below your floor), QuoteOwl asks for an internal approval first.
3. **You send the link.** **Send Email to Client** sends a branded email with a button that opens the quote. The email contains no prices. You can also copy the link and send it yourself.
4. **The client reads the quote.** The first time the client opens the link the quote becomes **Viewed**. If you made items optional, offered a choice between options or allowed quantities to change, the client makes those choices on the page and the totals update as they go.

   ![Client quote page with the quote title, cost summary, totals and the Accept Proposal button outlined]({{ "/assets/images/screenshots/getting-started/how-quoteowl-works/02-client-quote-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
   *The client reads and accepts the quote on one private page.*
   {: .qo-shot }

5. **The client accepts.** The client ticks the agreement box, enters their name and email address, and accepts. The quote becomes **Accepted**. The accepted quote is kept exactly as the client saw it.
6. **QuoteOwl does the follow-up work.** After an acceptance QuoteOwl, on its own:
   - pushes the accepted items to Syncro as estimates and invoices, one-time and recurring charges separately, and can open a ticket (if you have switched automatic push on);
   - creates a procurement order so your team can track what has to be ordered;
   - creates an order tracker page the client can follow, if **Give the client an order tracker for this quote** is ticked on the quote (it is off on a new quote, and the tracker link is never emailed automatically);
   - emails the person who created the quote, and anyone else on your notification list;
   - calls your webhook, if you set one up.

   Each of these runs separately. If Syncro cannot be reached, the procurement order and the notifications are still created. For the billing in Syncro, see [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

{: .note }
QuoteOwl bills what the client accepted, not everything that was on the quote. An optional item the client left out is not invoiced.

## Where Syncro fits

Syncro is the source of your customers and products, and it is where invoices are created. QuoteOwl does not replace it:

- **Coming in:** customers and products are copied from Syncro on a schedule, and whenever you ask for a sync.
- **Going out:** estimates, invoices and tickets are created in Syncro after a client accepts.

You can open QuoteOwl without connecting Syncro, but you cannot create clients or sync a catalog until it is connected. See [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}).

## Who can do what

QuoteOwl has its own three roles: **Admin**, **Manager** and **Rep**. A WordPress user with no QuoteOwl role does not see QuoteOwl at all. See [Adding your team]({{ "/docs/getting-started/adding-your-team/" | relative_url }}).

## Where to go next

- [Requirements]({{ "/docs/getting-started/requirements/" | relative_url }})
- [Your first quote, from start to accepted]({{ "/docs/getting-started/first-quote/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
