---
title: The order tracker page
parent: What your client sees
nav_order: 17
group: accepting
description: Know what a client sees on the order tracker page after they accept a quote.
---

# The order tracker page

After a client accepts, you can give them a second private page that shows how their order is progressing. This article is a short description of that page from the client's side. Setting it up, updating it and sending it are covered in [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

## How the client reaches it

The order tracker has its own link, separate from the quote link. The client does not reach it from the quote page. You send it, usually with the tracker email from the procurement order. Like the quote, it needs no account.

A tracker exists only for a quote where you switched on **Give the client an order tracker for this quote**.

![Quote builder with the Order Tracker panel and its tick box marked]({{ "/assets/images/screenshots/client-experience/order-tracker/01-turn-on-the-tracker.png" | relative_url }}){: width="2720" height="1803" loading="lazy" }
*The client gets a tracker only when this box is ticked on the quote.*
{: .qo-shot }

## What the client sees

From top to bottom:

1. **Your logo** or company name, then the heading "Order for" and the client's name, and "Accepted" with the acceptance date.
2. **Order Progress.** A timeline of steps. Completed steps are marked done, and the current step is marked **In progress**.
3. **Payment**, when the page asks for payment.
4. **Items.** A table with **Item**, **Status**, **Tracking** and **ETA** columns. Only the items you chose to show the client are listed. A tracking number is a link that searches for that number on the web. An item the vendor arranges directly is marked **Vendor-arranged**.
5. **Notes.** Your note to the client, when you wrote one.
6. **A footer** with your company name and contact details.

![Order tracker page with the header, progress timeline, payment card and items table numbered 1 to 4]({{ "/assets/images/screenshots/client-experience/order-tracker/02-order-tracker-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*One page shows progress, 2, payment, 3, and the status of each item, 4, with no prices or costs.*
{: .qo-shot }

Until you make items visible, the **Items** card reads: "Your order is being processed. We'll update this page as your items are prepared."

The page never shows prices, costs, vendor names or your internal notes.

### The Payment card and waiting steps
{% include beta.html since="1.22.56" %}

When the tracker asks for payment, a **Payment** card sits between **Order Progress** and **Items**. It says "Payment due", "Partially paid — balance due" or "Paid", and carries a pay button in your brand colour. On a paid order the button reads **View Invoice**. On the stable release the pay button sits below the cards instead.

A step that is still open although a later step is done is shown as **Waiting**, and the page lists these under the timeline, for example "Still waiting on: Payment Received". A timeline of more than six steps is shown as a vertical list.

![Client order tracker with a Waiting badge on Payment Received and the Still waiting on message numbered]({{ "/assets/images/screenshots/client-experience/order-tracker/03-waiting-step.png" | relative_url }}){: width="2720" height="1566" loading="lazy" }
*A step that holds things up is marked Waiting, 1, and named below, 2.*
{: .qo-shot }

## When the tracker link does not open

A tracker you have hidden, or one whose order or quote is archived, shows the client an "Order Status Unavailable" page.

![Client page with the heading Order Status Unavailable]({{ "/assets/images/screenshots/client-experience/order-tracker/04-order-status-unavailable.png" | relative_url }}){: width="2720" height="1463" loading="lazy" }
*If the link is wrong or closed, the client sees this page instead.*
{: .qo-shot }

## Related

- [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }})
- [Light and dark mode]({{ "/docs/client-experience/light-and-dark-mode/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
