---
title: The procurement list
parent: After a quote is accepted
nav_order: 8
group: procurement
description: Find, filter and archive procurement orders, and act on an order's client tracker straight from the list.
---

# The procurement list

Every accepted quote gets a procurement order: your to-do list for buying, receiving and delivering what the client agreed to. The procurement list shows all of them.

Go to **Procurement**, under **Fulfilment** in the QuoteOwl menu. The page is headed **Procurement Orders**.

![Procurement Orders page with the menu item, New order button and the Open, Complete and Archived tabs numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-list/01-procurement-list.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
*Procurement, 1, lists every order. New order is 2. The tabs show Open orders, 3, Complete ones, 4, and Archived ones, 5.*
{: .qo-shot }

## Before you start

You need the QuoteOwl **Admin** role. Managers and reps do not see **Procurement** or **Vendors**.

## The badge on the menu

The number beside **Procurement** in the menu counts things that need attention. The dashboard shows the same counts in a box headed **Procurement Actions Needed**:

- "N items need tracking": external vendor items that are more than three days old, have no tracking number and have not arrived.
- "N items overdue": items whose latest estimated arrival date has passed with no actual delivery date.
- "N sync errors": quotes with a failed push to Syncro. What is counted depends on your version. See [What counts as a sync error](#what-counts-as-a-sync-error).

Items on orders that are complete, cancelled or archived are not counted. When there is nothing to do, the dashboard reads "Procurement: All clear".

![Dashboard with the Procurement menu item and its badge, and the Procurement Actions Needed box, numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-list/02-procurement-actions-needed.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*The number beside Procurement, 1, and the Procurement Actions Needed box, 2, count the same items.*
{: .qo-shot }

### What counts as a sync error
{% include beta.html since="1.22.58" %}

From version 1.22.58 "N sync errors" counts every quote with something that was not pushed to Syncro, or may not have been: either side of split billing, a single invoice, an estimate or a ticket. The number may rise after you update, because it now includes old failures that were not counted before. **Sync errors only** lists the orders. A quote that has no order is counted too; find it in the **Syncro Push Log** with the filter **Needs attention**.

In earlier versions, including the stable release, only failed invoice and estimate pushes of the single invoice strategy and pushes by hand are counted. Find failed split billing pushes with **Sync errors only**.

## List View and By Vendor

- **List View** shows one row per order.
- **By Vendor** groups items by vendor: "{Vendor name} (N items across M orders)". Click a vendor to see its items with the columns **Item Name**, **Qty**, **Type**, **Status**, **Tracking #** and **Vendor Order #**. Use it to place one purchase with a vendor for several clients. This view is read-only and lists only items marked as external vendor items. See [Vendors]({{ "/docs/after-acceptance/vendors/" | relative_url }}).

![Procurement page in the By Vendor view with two vendors and the items to buy from each]({{ "/assets/images/screenshots/after-acceptance/procurement-list/03-by-vendor.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*By Vendor, 1, groups items by who you buy them from, so you can order for several clients at once.*
{: .qo-shot }

## Find an order

- **Search** by client name, quote title, or the reference of an order entered by hand. Search does not match order numbers or item names.
- **Status** filter: the order statuses.
- **Payment** filter: **Unpaid**, **Partial** or **Paid**. An order matches when either its one-time or its recurring side has that status.
- **Tracker** filter: **No tracker**, **Tracker active**, **Tracker hidden** or **Tracker superseded**.
- **One-Time** and **Recurring** chips: orders with at least one item of that kind.
- **Sync errors only**: orders whose push to Syncro failed.

The list shows 25 orders per page, newest first.

![Procurement list with the search box, the filter menus, the All, One-Time and Recurring buttons and the Sync errors only box numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-list/04-find-an-order.png" | relative_url }}){: width="2720" height="1408" loading="lazy" }
*Search, 1, or narrow the list with the menus, 2, the billing type, 3, and Sync errors only, 4.*
{: .qo-shot }

## Order statuses

| Status | Meaning |
|---|---|
| **Pending** | Nothing started yet. Every new order starts here. |
| **In Progress** | You are working on it. |
| **Partially Complete** | Some of it is done. |
| **Complete** | Finished. |
| **Cancelled** | Not going ahead. Cancelling hides the order's client tracker. |

{: .important }
You set an order's status yourself, on the order page. QuoteOwl never changes it. Item statuses do not roll up into the order status, and the order status does not change its items.

## Open, Complete and Archived tabs
{% include beta.html since="1.22.56" %}

| Tab | Holds |
|---|---|
| **Open** (default) | Orders that are **Pending**, **In Progress** or **Partially Complete** |
| **Complete** | Orders that are **Complete** or **Cancelled** |
| **Archived** | Archived orders of any status |

On the stable release the list has no tabs. A status filter that starts on **Open Orders** does the same job, and the order number is the link to the order.

## What each row shows
{% include beta.html since="1.22.56" %}

| Column | Shows |
|---|---|
| **Order** | The order number and the quote's title. Click it to open the order. Under it are a **Quote** link to the quote and the number of items. An order entered by hand shows a **No quote** label and its reference. |
| **Client** | The client's company name. |
| **Status** | The order status. |
| **Payment** | **OT:** the one-time payment status and **RC:** the recurring payment status, each shown only when the order has items of that kind. |
| **Tracker** | **No tracker**, or **Active**, **Hidden** or **Superseded**, with how often the client opened it and any pay button clicks. |
| **Sync** | A green check when the quote was pushed to Syncro, an amber dot when no push is recorded yet, a red cross when a push failed and has not succeeded since, and a grey dash for an order with no quote. |
| **Updated** | The date of the last change. |

![Procurement list with the Payment, Tracker and Sync columns and the row buttons of one order numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-list/05-row-buttons.png" | relative_url }}){: width="2720" height="1408" loading="lazy" }
*Each row shows the payment, 1, the tracker, 2, and the Syncro push, 3. The buttons, 4, act on that order.*
{: .qo-shot }

### The grey circle in the Sync column
{% include beta.html since="1.22.58" %}

A grey circle means a failed push was dismissed and QuoteOwl has no record of that part in Syncro. The amber dot also shows while a push is running. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

## Actions on a row
{% include beta.html since="1.22.56" %}

Each row ends with icon buttons. Hover over one to read its label.

- **Open order** opens the order page.
- **Preview the client tracker** opens the tracker as the client sees it. Shown while the tracker is active.
- **Copy the client tracker link** copies the link so you can paste it into your own message. Shown while the tracker is active.
- **Send the tracker email** opens the send dialog. Shown while the tracker is active.
- **Hide the client link** closes the tracker link after you confirm. The order itself is unchanged.
- **Show the client link again** reopens a hidden tracker link. Not available on an archived order.
- **Archive order** or **Restore order**.

## Archive and restore orders
{% include beta.html since="1.22.56" %}

Archive an order to clear it out of your working lists without deleting anything.

1. On the order's row, click **Archive order**.
2. Confirm with **Archive order**.

What archiving does:

- The order moves to the **Archived** tab and keeps its status.
- Its client tracker link is hidden, so the client sees "Order Status Unavailable". While the order is archived nothing can show the link.
- The nightly payment check skips it. Opening the order still refreshes its payment status.
- It leaves the **By Vendor** view and the items-to-do counts.

To bring an order back, open the **Archived** tab, click **Restore order** and confirm. The order returns to **Open** or **Complete**. Its tracker link is shown again only if archiving is what hid it. A link you hid yourself stays hidden.

{: .note }
You archive and restore from the list. The order page has no archive button.

## Act on several orders at once
{% include beta.html since="1.22.56" %}

1. Tick the box on each row, or tick the box in the header to select the page.
2. Click **Archive Selected** or **Hide Client Links**. On the **Archived** tab the button is **Restore Selected**.
3. Confirm.

Only orders whose state actually changes are touched. The result tells you how many were already in that state. The selection is cleared when you change page, tab or filter.

## Related

- [A procurement order]({{ "/docs/after-acceptance/procurement-order/" | relative_url }})
- [Create a procurement order without a quote]({{ "/docs/after-acceptance/procurement-order-without-quote/" | relative_url }})
- [Item statuses]({{ "/docs/after-acceptance/item-statuses/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
