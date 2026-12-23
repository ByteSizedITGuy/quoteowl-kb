---
title: Push status, failures and Retry
parent: After a quote is accepted
nav_order: 6
group: billing
description: Find out whether a quote reached Syncro, read the push history, and retry a failed push without billing a client twice.
---

# Push status, failures and Retry

This page shows where to see whether an accepted quote was billed in Syncro, what QuoteOwl does when a push fails, and how to retry safely.

{: .important }
Before you retry anything, look in Syncro. A push that failed may still have left an invoice or estimate behind. Retrying on top of it bills the client twice.

## Where to see push status

### In the procurement list

The **Sync** column shows the state of each order's quote:

| Symbol | Meaning |
|---|---|
| Green check | A push succeeded and no failed push is outstanding. |
| Amber dot | No push is recorded yet. Normal when automatic push is off. |
| Red cross | A push failed and the same kind of push has not succeeded since. |
| Grey dash | The order has no quote, so there is nothing to push. |

Tick **Sync errors only** to list just the failures.

The dashboard's procurement box and the number beside **Procurement** in the menu also count sync errors, but only failed invoice and estimate pushes of the single invoice strategy and of pushes by hand. A failed split billing push is not counted there. Use the **Sync** column for split billing.

### In the Syncro Push Log

Go to **Syncro Push Log**, under **Configuration** in the QuoteOwl menu. You need the **Admin** role.

Each row is one push: the **Quote**, the **Push Type**, the **Trigger**, the **Status**, the **Syncro ID** as a link to the record, the **Error** and the number of **Retries**. Filter by status, type and trigger.

| Status | Meaning |
|---|---|
| **Success** | The record was created in Syncro. |
| **Pending Retry** | The push failed and QuoteOwl will try again. Hover to see when. |
| **Failed** | The push failed and will not be retried automatically. |
| **Permanently Failed** | Every automatic retry failed. |
| **Cancelled** | You stopped the retries for this quote. |

Split billing shows its two sides as separate rows. The **Push Type** of the one-time invoice ends in "onetime" and that of the recurring invoice ends in "recurring". With **Create an estimate first, then convert it** each side also has an estimate row. These rows show the trigger "Manual" even when the automatic push created them, and the type filter does not list them.

### On the quote

Click **Push to Syncro** on an accepted quote. The dialog's **Push History** lists every push for that quote.

## What QuoteOwl does when a push fails

It depends on your push strategy.

**Split billing.** When Syncro refuses or cannot be reached, the failed side is recorded as **Failed** with the reason. It is not retried automatically and no email is sent. The quote's activity shows a "Post Acceptance Step Failed" entry. Watch the **Sync** column in **Procurement**.

When the push stops before anything is sent to Syncro, for example because Syncro requests are paused, no row is written to the Syncro Push Log. The **Sync** column then stays on the amber dot.

**Single invoice.** The site's administration email address is sent "[QuoteOwl] Syncro auto-push failed". What happens next depends on why it failed:

- If Syncro definitely did not receive the request, for example it was too busy or could not be reached, QuoteOwl retries by itself: after 5 minutes, then 30 minutes, then 2 hours, then 12 hours. If all of those fail the row becomes **Permanently Failed** and a second email is sent.
- If Syncro may have acted on the request, for example it answered with a refusal or the request timed out, QuoteOwl does **not** retry. The row stays **Failed**. Check the customer in Syncro, remove anything incomplete, then retry.

To stop scheduled retries for a quote, click **Cancel** on its row and confirm with **Cancel auto-push**. This sets the quote to **Auto-push: Skip**.

## Retry a failed push

### Single invoice strategy

In the **Syncro Push Log**, click **Retry** on the **Failed** or **Permanently Failed** row. That one push is run again now.

### Split billing

**Retry** in the Syncro Push Log does not work for split billing rows. It fails and creates nothing in Syncro.

The procurement order has a **Retry Now** button, but only inside its "Syncro sync error" banner. That banner appears when QuoteOwl could not read the payment status of an invoice that is already linked to the order, or while its Syncro requests are paused. A failed push alone does not show it.

When the banner is shown:

1. Go to **Procurement** and open the order.
2. In the "Syncro sync error" banner, click **Retry Now**.
3. Read the confirmation. It warns that a retry runs the push again and creates new records in Syncro.
4. Click **Create new estimate & invoice**.

The retry bills only the sides that are not billed yet. A side that already has a linked invoice is skipped. The new invoices are linked to the order.

When the order shows no banner, bill the missing side in Syncro yourself and link the invoice to the order. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}). Linking is always the safe route when you are not sure what Syncro already holds.

## Why a retry is refused

| Message | Why | What to do |
|---|---|---|
| "This order already has a Syncro invoice linked. Retrying the sync would create a second estimate and invoice for the same work." | A linked invoice means the work is already billed. | Nothing, if the linked invoice is right. If you truly need to push again, unlink the invoice first. |
| "The failed attempt left a record in Syncro (#…). Check it in Syncro and delete it if it is wrong before retrying." | The failed push got far enough to create something. | Open the record in Syncro. Finish it and link it, or delete it and retry. |
| "This order was entered by hand and has no quote to push to Syncro." | There is no quote to bill. | Create the invoice in Syncro and link it to the order. |
| "Not pushed: the reseller has no buy price on …" | A reseller quote has a line with no price for the reseller. | Set a discount tier on the reseller or type a reseller price on the line, then retry. |
| "Syncro circuit breaker is open — API calls are temporarily blocked." | QuoteOwl has paused its Syncro requests after repeated failures. | See [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}). |

{: .tip }
If you already invoiced the work in Syncro by hand, do not retry. Link that invoice to the order instead, so payment tracking picks it up without charging the client twice.

## A push by hand that fails

When a push from the **Push to Syncro** dialog fails, the dialog may show only a general error. The reason is in the **Error** column of the Syncro Push Log.

## Related

- [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
