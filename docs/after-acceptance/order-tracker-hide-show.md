---
title: Hide or show an order tracker
parent: After a quote is accepted
nav_order: 20
group: tracker
description: Close a client's order tracker link, open it again, and know which events hide a tracker for you.
---

# Hide or show an order tracker

Hiding a tracker closes its link. Anyone who opens it, including a client you already sent it to, sees the "Order Status Unavailable" page. Nothing is deleted. The steps, the note and the payment link stay, and you can still edit them.

![Client page with the heading Order Status Unavailable]({{ "/assets/images/screenshots/after-acceptance/order-tracker-hide-show/03-client-sees-unavailable.png" | relative_url }}){: width="2720" height="1463" loading="lazy" }
*This is what the client sees while the tracker is hidden.*
{: .qo-shot }

Hiding a tracker does not cancel or change the order.

## Before you start

You need the QuoteOwl **Admin** role to hide or show a tracker on the **Procurement** screens.

## Hide a tracker

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, click **Hide Tracker**.

   ![Client Order Tracker section of an order with the Hide Tracker button outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-hide-show/01-hide-tracker.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
   *Click Hide Tracker to close the client's link.*
   {: .qo-shot }

3. Confirm with **Hide tracker**.

The section then shows "Order tracker is hidden from clients."

## Show a tracker again

On the order page, click **Show Tracker**. The link works again at once.

Hiding a tracker by hand unticks the quote's **Order Tracker** box, and showing it ticks the box again.

![Client Order Tracker section saying the tracker is hidden from clients, with the Show Tracker button marked]({{ "/assets/images/screenshots/after-acceptance/order-tracker-hide-show/02-hidden-tracker.png" | relative_url }}){: width="2720" height="1495" loading="lazy" }
*Show Tracker opens the link again at once.*
{: .qo-shot }

## Events that hide a tracker for you

| Event | Tracker is hidden |
|---|---|
| The quote is archived | Yes |
| The quote's status is changed to Expired | Yes |
| The order's status is set to **Cancelled** | Yes |
| The quote's **Order Tracker** box is unticked | Yes |

A quote does not become Expired by itself when its expiry date passes. The tracker is hidden only when someone sets that status.

## Archived orders
{% include beta.html since="1.22.56" %}

Archiving a procurement order hides its tracker. While the order is archived, nothing can show the tracker, and **Show Tracker** is switched off. Restore the order first.

## When a tracker comes back by itself
{% include beta.html since="1.22.56" %}

QuoteOwl records what hid a tracker. Undoing that event shows the tracker again only when that event is what hid it, and only when nothing else would hide it now.

- Unarchiving the quote shows a tracker that archiving the quote hid.
- Restoring an archived order shows a tracker that archiving the order hid.
- Ticking the quote's **Order Tracker** box shows a tracker that unticking it hid.

These are never shown again automatically. Use **Show Tracker** on the order page:

- A tracker you hid yourself.
- A tracker hidden because its order was cancelled or its quote was set to Expired. Changing the status back does not show it.
- A tracker that was already hidden when your site was updated to this version.

If you undo one event while another still applies, for example you restore the order while the quote is archived, the tracker stays hidden until the other one is undone too.

When you tick the quote's **Order Tracker** box and the tracker stays hidden, the quote builder says "The client link is still hidden. Use Show tracker on the procurement order (restore the order first if it is archived)."

On the stable release, unarchiving a quote shows any hidden tracker of that quote while its **Order Tracker** box is ticked, and ticking the box shows a hidden tracker.

## Hide and show from the procurement list
{% include beta.html since="1.22.56" %}

Each row of the procurement list has a button to hide the client link of a live tracker and a button to show a hidden one again. You can also tick several orders and click **Hide Client Links**. Links already hidden are left as they are. See [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }}).

![Hide window over the procurement list asking to confirm, with the Hide link button outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-hide-show/04-hide-from-the-list.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*You can also hide the link from the procurement list. Click Hide link to confirm.*
{: .qo-shot }

## Related

- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
- [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }})
