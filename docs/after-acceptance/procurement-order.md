---
title: A procurement order
parent: After a quote is accepted
nav_order: 9
group: procurement
description: Work through one procurement order, from tracking numbers and delivery dates to internal notes and bulk status updates.
---

# A procurement order

A procurement order holds everything you need to fulfil one accepted quote: the items to buy, where each one is, the invoices in Syncro, your internal notes and the client's order tracker.

Go to **Procurement** and click an order to open it.

## Before you start

You need the QuoteOwl **Admin** role.

## How an order is created

When a client accepts a quote, QuoteOwl creates one procurement order for it. There is no setting to switch this off, and a quote never gets a second order.

Each line the client accepted becomes one item, with its name, the quantity the client accepted and its billing type. If the client changed a quantity on the quote page before accepting, the order carries the changed quantity, the same one that is billed. (Orders created by an earlier version took the quantity written on the quote. They are not corrected, so compare such an order with the accepted quote.) These lines are left out:

- Anything the client declined: an optional item they did not tick, an option they did not choose, and every line of an optional section they left out.
- Credit lines.

Two kinds of item behave differently:

- **External vendor items.** When the product is marked **External vendor item**, the item carries the product's vendor. See [Vendors]({{ "/docs/after-acceptance/vendors/" | relative_url }}).
- **Vendor-billed lines.** A line the client pays a vendor for directly still becomes an item, as a reminder for you to arrange it. It starts visible on the client's tracker.

Every other item starts hidden from the client, with the status **Pending**. The order starts **Pending** with both payment statuses **Unpaid**.

{: .note }
After an order is created you cannot add or remove items, rename them, change a quantity or change an item's vendor. A change to the product later does not change existing orders.

You can also enter an order by hand. See [Create a procurement order without a quote]({{ "/docs/after-acceptance/procurement-order-without-quote/" | relative_url }}).

## The top of the page

- **Procurement Order #N**, the client and a link to the quote.
- The dates the order was created and last updated.
- The order **status**. Pick a new status and it saves at once. See [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }}) for what each status means.

![Procurement order page with its title, status menu, Client Order Tracker and Syncro Invoices sections numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-order/01-order-page.png" | relative_url }}){: width="2720" height="1868" loading="lazy" }
*One page holds everything for one accepted quote: its number, 1, status, 2, client tracker, 3, and Syncro invoices, 4. Notes and items follow below.*
{: .qo-shot }

## Client Order Tracker

This section creates and manages the page your client follows their order on. See [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }}).

## Syncro Invoices

Two blocks, **One-Time Invoice** and **Recurring Invoice**, show the payment status of each side and let you link an invoice or set the status by hand. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

### Not pushed to Syncro
{% include beta.html since="1.22.58" %}

When part of the quote did not reach Syncro, a red box above this section lists each missing part with the reason and its own **Retry**. A part you dismissed is listed in a grey box. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

## Internal Notes

Type anything your team needs to know about the order. The note saves when you leave the box. It is labelled "Never exposed to clients" and it never appears on the tracker or in any email.

## Order Items

Use the tabs **All Items**, **One-Time** and **Recurring** to narrow the table.

| Column | What you do there |
|---|---|
| **Item** | Read only. The name, quantity, **One-Time** or **Recurring**, and the vendor's name on an external vendor item. |
| **Status** | Pick the item's status. See [Item statuses]({{ "/docs/after-acceptance/item-statuses/" | relative_url }}). |
| **Tracking #** | Type the shipment's tracking number. |
| **Carrier** | Pick **UPS**, **FedEx**, **USPS**, **DHL** or **Other**. With **Other**, type the carrier's name. |
| **Vendor Order #** | Type the vendor's order or confirmation number. |
| **ETA Range** | Pick the earliest and latest date you expect the item. |
| **Actual Delivery** | The date the item arrived. Filled in for you the first time the item is set to an arrived status. You can change or clear it. |
| **Visible** | Tick to show the item on the client's order tracker. |
| **Notes** | Click **Add** or **Edit** to write an internal note for the item. |

![Order Items table with its tabs and columns numbered, showing one ordered item and one shipped with a tracking number]({{ "/assets/images/screenshots/after-acceptance/procurement-order/02-order-items.png" | relative_url }}){: width="2720" height="1043" loading="lazy" }
*1 switches between item types. Set the status, 2, tracking and vendor order number, 3, dates, 4, what the client sees, 5, and notes, 6.*
{: .qo-shot }

Every field saves by itself: a pick or a tick at once, a typed field when you leave it. "Saving..." and then "Saved" appear beside the field.

{: .important }
The client sees a visible item's name, status, tracking number and ETA range. They never see the carrier, the vendor order number, the actual delivery date or your notes.

## Update several items at once

1. Tick the items, or tick the box in the header to select every item in the current tab.
2. In the bar that appears, pick a status.
3. Click **Apply**.

![Order Items table with three items ticked and the tick boxes, status menu and Apply button numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-order/03-update-several-items.png" | relative_url }}){: width="2720" height="1121" loading="lazy" }
*Tick the items, 1, pick a status, 2, then click Apply, 3.*
{: .qo-shot }

The change is made at once, without a confirmation. Only the status can be set this way.

## Related

- [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }})
- [Item statuses]({{ "/docs/after-acceptance/item-statuses/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [Create an order tracker and choose what the client sees]({{ "/docs/after-acceptance/order-tracker-create/" | relative_url }})
