---
title: Create an order tracker and choose what the client sees
parent: After a quote is accepted
nav_order: 15
group: tracker
description: Switch the order tracker on for a quote, create one for an existing order and pick the items your client can see.
---

# Create an order tracker and choose what the client sees

A tracker is created in one of two ways: automatically when the client accepts a quote that has the tracker switched on, or by hand on the procurement order. Either way the page starts with no items on it, and you tick the items the client may see.

## Before you start

- The quote must be saved before the **Order Tracker** box appears in the quote builder.
- There is no site-wide setting that turns trackers on for every quote. You choose per quote. A new quote starts with the tracker off.
- Creating a tracker by hand needs the QuoteOwl **Admin** role.

## Switch the tracker on for a quote

1. Open the quote in the quote builder.
2. Find the **Order Tracker** box, below the follow-up reminders.
3. Tick **Give the client an order tracker for this quote**. It saves at once.

![Quote builder with the tick box in the Order Tracker section outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-create/01-order-tracker-box.png" | relative_url }}){: width="2720" height="1803" loading="lazy" }
*Tick this box, in the Order Tracker card below the follow-up reminders. It saves at once.*
{: .qo-shot }

You can change this at any time, including after the quote was sent or accepted.

What the switch does depends on where the quote is:

- **Before acceptance** it only records your choice. When the client accepts, QuoteOwl creates the procurement order and then the tracker.
- **After acceptance, switching on** creates the tracker if the order has none. It never replaces an existing tracker.
- **After acceptance, switching off** hides the tracker. The client sees the "Order Status Unavailable" page. Nothing is deleted.

{: .note }
The link is never emailed automatically. Send it from the procurement order when you are ready.

## Create a tracker on an existing order

Use this for an order whose quote was accepted with the tracker off.

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, click **Create tracker**.

   ![Procurement order with the Create tracker button in the Client Order Tracker section outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-create/02-create-tracker-button.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *Click Create tracker on an order that has none.*
   {: .qo-shot }

3. Read the confirmation and click **Create tracker**.

No email is sent. If the order already has a tracker, that tracker is returned unchanged. Creating a tracker here also ticks the quote's **Order Tracker** box.

{: .note }
A tracker created for an order that is cancelled, or whose quote is archived or expired, starts hidden.

An order entered by hand shows "This order was entered by hand and has no quote, so it cannot have a client order tracker. Trackers are created from accepted quotes."

## Choose the items the client sees

Items are hidden from the client until you show them.

1. Open the order.
2. In the **Order Items** table, tick the box in the **Visible** column for each item the client should see. Each tick saves at once.

![Order Items table with the Visible column outlined and four of five items ticked]({{ "/assets/images/screenshots/after-acceptance/order-tracker-create/03-visible-items.png" | relative_url }}){: width="2720" height="2366" loading="lazy" }
*Tick Visible for each item the client may see.*
{: .qo-shot }

For a visible item the client sees its name, status, tracking number and estimated arrival. They never see its price, quantity, vendor or your notes. See [Item statuses]({{ "/docs/after-acceptance/item-statuses/" | relative_url }}) for the wording the client reads for each status.

{: .warning }
While no item is visible the order page warns "No items on this order are visible to the client yet, so the tracker page would render empty." The client would read "Your order is being processed. We'll update this page as your items are prepared." You can still send the tracker in that state.

## The states of the Client Order Tracker section

| What you see | What it means |
|---|---|
| **Create tracker** button | The order has no tracker yet. |
| "This tracker is live. Anyone with the link can view it." | The client link works. You can preview, hide or send it. |
| "Order tracker is hidden from clients." | The link shows the client "Order Status Unavailable". Click **Show Tracker** to open it again. |
| "This tracker was superseded by a newer revision of the quote." | The old link now redirects to the current tracker. A superseded tracker cannot be shown, hidden, edited or re-sent. |

![Client Order Tracker section saying the tracker is live, with its Preview, Hide and Send buttons numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-create/04-live-tracker-section.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*Once the tracker is live, 1, you can preview, hide or send it, 2.*
{: .qo-shot }

For a live or hidden tracker the section also holds the client note, the tracker steps and the payment link.

### Archived orders
{% include beta.html since="1.22.56" %}

On an archived order the section reads "This order is archived. Its client tracker link stays hidden until the order is restored from the Archived tab of the order list." A tracker created for an archived order starts hidden.

## What happens next

- [Edit the tracker steps]({{ "/docs/after-acceptance/order-tracker-steps/" | relative_url }})
- [Write a note for the client]({{ "/docs/after-acceptance/order-tracker-client-note/" | relative_url }})
- [Add a payment button]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
- [Preview and send the tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }})
