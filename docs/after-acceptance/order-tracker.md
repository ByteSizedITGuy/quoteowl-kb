---
title: The order tracker
parent: After a quote is accepted
nav_order: 14
group: tracker
description: Understand what the client order tracker is, what your client sees on it and what it never shows.
---

# The order tracker

The order tracker is a private page on your website where a client follows their order after accepting a quote: the progress steps, the items you choose to show, an optional note from you and an optional payment button. The client opens it from a link. They do not log in.

Use it when a client would otherwise email you to ask "where is my order?".

## Before you start

- A tracker belongs to a procurement order, and the order must have come from an accepted quote. An order you entered by hand has no quote, so it cannot have a tracker.
- Each order has one tracker.
- You need the QuoteOwl **Admin** role to work with trackers on the **Procurement** screens. Anyone who can edit a quote can switch its tracker on or off in the quote builder.

## What your client sees

From top to bottom the page shows:

1. **Your branding.** Your logo, or your company name when you have no logo. Branding is read each time the page opens, so a change to your logo or colour shows on existing trackers too.
2. **Order for {client company}** with **Accepted {date}** under it.
3. **Order Progress.** The steps of the order as a timeline. See [Tracker steps]({{ "/docs/after-acceptance/order-tracker-steps/" | relative_url }}).
4. **Payment.** A pay button, only when you have set up a payment link and the order is not yet paid. A paid order shows **View Invoice** in its place. See [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }}).
5. **Items.** A table with the columns **Item**, **Status**, **Tracking** and **ETA** for the items you made visible. A tracking number is a link that opens a web search for that number. When no item is visible the client reads "Your order is being processed. We'll update this page as your items are prepared."
6. **Notes.** Your note to the client, when you have written one. See [The client note on the tracker]({{ "/docs/after-acceptance/order-tracker-client-note/" | relative_url }}).
7. **A footer** with "Powered by {your company name}" and your contact email, phone and address, where you have set them in your branding.

The client can switch the page between light and dark with the **Dark mode** button. The page starts in the theme you chose for client pages.

On a phone the items table becomes a stack of cards.

![Client order tracker with its heading, progress steps, payment card and items table numbered 1 to 4]({{ "/assets/images/screenshots/after-acceptance/order-tracker/01-client-order-tracker.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*Your client follows the order on this page: who it is for, 1, progress, 2, payment, 3, and each item, 4. Your note and a dark mode button come below.*
{: .qo-shot }

### The Payment card
{% include beta.html since="1.22.56" %}

The pay button sits in a **Payment** card between **Order Progress** and **Items**, with a line that says whether payment is due, partly paid or paid. On the stable release there is no card: the button is at the bottom of the page, below **Notes**.

## What the tracker never shows

- Prices, costs, margins or the quote total.
- Quantities and item descriptions.
- Vendor names and vendor order numbers. An item the client pays a vendor for directly is labelled "Vendor-arranged", without the vendor's name.
- Your **Internal Notes** on the order.

## How a tracker reaches the client

Nothing is ever sent automatically. Creating a tracker sends no email. The client gets the link only when you send the tracker email or copy the link to them yourself. See [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }}).

## When the link does not open

A tracker link that is hidden or incomplete shows this page:

> **Order Status Unavailable**
> This order is complete or the link is incorrect. Please contact {your company name} for assistance.

Your contact email is shown under it when you have set one. See [Hide or show an order tracker]({{ "/docs/after-acceptance/order-tracker-hide-show/" | relative_url }}).

![Client page with the heading Order Status Unavailable and a message to contact the company]({{ "/assets/images/screenshots/after-acceptance/order-tracker/02-order-status-unavailable.png" | relative_url }}){: width="2720" height="1463" loading="lazy" }
*A hidden or wrong link shows this page and no order details.*
{: .qo-shot }

## Reseller orders

On an order from a reseller quote the end customer's tracker never shows a payment card, a payment button or the payment step. See [Reseller quotes after acceptance]({{ "/docs/after-acceptance/reseller-quotes-after-acceptance/" | relative_url }}).

## Related

- [Create an order tracker and choose what the client sees]({{ "/docs/after-acceptance/order-tracker-create/" | relative_url }})
- [Tracker steps]({{ "/docs/after-acceptance/order-tracker-steps/" | relative_url }})
- [See what your client did on the tracker]({{ "/docs/after-acceptance/order-tracker-activity/" | relative_url }})
- [The order tracker page]({{ "/docs/client-experience/order-tracker/" | relative_url }})
