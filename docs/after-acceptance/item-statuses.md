---
title: Item statuses
parent: After a quote is accepted
nav_order: 11
group: procurement
description: Pick the right status for each procurement item and know the exact wording your client reads for it.
---

# Item statuses

Each item on a procurement order has a status. You use it to see where things stand. Your client reads it too, on their order tracker, for every item you made visible. Pick statuses with the client in mind.

## The seven statuses

| You pick | It means | Your client reads |
|---|---|---|
| **Pending** | Not ordered from the vendor yet. Every item starts here. | Pending |
| **Ordered** | You placed the order with the vendor. | Ordered |
| **Backordered** | The vendor cannot supply it yet. | Backordered |
| **Shipped** | The vendor sent it. It is on its way to you. | Shipped |
| **Received (at our facility)** | It reached you. The client does not have it yet. | Arrived — Preparing |
| **Delivered (to client)** | It reached the client. | Delivered |
| **Setup Complete** | It is installed and configured at the client. | Setup Complete |

![Client order tracker with an items table showing a different status for each item, Arrived and Delivered numbered]({{ "/assets/images/screenshots/after-acceptance/item-statuses/02-statuses-the-client-sees.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The client sees Arrived, Preparing, 1, until the item is really theirs, 2.*
{: .qo-shot }

{: .warning }
**Received** and **Delivered** are different events. Choose **Delivered (to client)** only when the client has the item. If you choose it when the item reaches your bench, the client's tracker tells them they already have equipment that is still with you.

On the tracker, **Delivered** and **Setup Complete** are shown in green. **Arrived — Preparing** is shown in a different colour on purpose, so it does not read as finished.

## Change a status

1. Go to **Procurement** and open the order.
2. In the **Order Items** table, pick the new status in the item's **Status** column. It saves at once.

![Order Items table with one item's Status menu and the Actual Delivery column numbered]({{ "/assets/images/screenshots/after-acceptance/item-statuses/01-change-item-status.png" | relative_url }}){: width="2720" height="1043" loading="lazy" }
*Pick the new status here, 1. It saves at once. 2 is the Actual Delivery date.*
{: .qo-shot }

To change several items together, tick them, pick a status in the bar that appears and click **Apply**.

## The actual delivery date

The first time an item is set to **Received (at our facility)**, **Delivered (to client)** or **Setup Complete**, QuoteOwl fills in its **Actual Delivery** date with the current date. The date is taken in UTC, so late in the day in the Americas it can already be tomorrow's date. Correct it by hand if needed.

- A later status change does not overwrite the date. An item received on Monday and delivered on Thursday keeps Monday.
- Moving an item back to an earlier status does not clear the date.
- You can change or clear the date by hand in the **Actual Delivery** column.

An item with an arrived status no longer counts as needing tracking or as overdue.

## What item statuses do not do

- They do not change the order's status. Set that yourself at the top of the order page.
- They do not tick steps on the client's tracker. Tick **Shipping**, **Complete** and your own steps in the step editor. See [Tracker steps]({{ "/docs/after-acceptance/order-tracker-steps/" | relative_url }}).

## Related

- [A procurement order]({{ "/docs/after-acceptance/procurement-order/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
