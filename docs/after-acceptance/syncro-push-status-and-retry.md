---
title: Push status, failures and Retry
parent: After a quote is accepted
nav_order: 6
group: billing
description: Find out whether a quote reached Syncro, read the push history, and retry a failed push without billing a client twice.
---

# Push status, failures and Retry

This page shows where to see whether an accepted quote was billed in Syncro, what QuoteOwl does when a push fails, and how to retry safely.

Version 1.22.58 changed how failed pushes are shown and retried. If your site runs an earlier version, which includes the stable release, read [Earlier versions and the stable release](#earlier-versions-and-the-stable-release).

{: .important }
Before you retry a push, look at the customer in Syncro. A push that failed may still have left an invoice or estimate behind. Another push on top of it bills the client twice.

## Where to see push status
{% include beta.html since="1.22.58" %}

### On the procurement order

Open the order under **Procurement**. When something did not reach Syncro, a red box headed **Not pushed to Syncro** lists each missing part, for example **One-time invoice**, with the reason, what to do next and its own **Retry** button. A part you dismissed stays in a grey box headed **Dismissed: QuoteOwl has no record of this in Syncro**.

### In the procurement list

| Symbol in the **Sync** column | Meaning |
|---|---|
| Green check | A push succeeded and nothing is waiting for you. |
| Amber dot | No push is recorded yet, or one is running. Normal when automatic push is off. |
| Red cross | Something was not pushed, or QuoteOwl cannot tell whether it was. Open the order. |
| Grey circle | A failed push was dismissed, and QuoteOwl has no record of that part in Syncro. |
| Grey dash | The order has no quote, so there is nothing to push. |

Tick **Sync errors only** to list the orders with a red cross.

![Procurement list with the Sync column and the Sync errors only tick box marked]({{ "/assets/images/screenshots/after-acceptance/syncro-push-status-and-retry/02-sync-column.png" | relative_url }}){: width="2720" height="1408" loading="lazy" }
*The Sync column, 1, shows at a glance which orders need you. Sync errors only, 2, hides the rest.*
{: .qo-shot }

The dashboard and the number beside **Procurement** in the menu count the same failures: split billing, single invoices, estimates, tickets and pushes by hand. Under the dashboard box, **See the sync errors in the Syncro Push Log** opens the log.

### In the Syncro Push Log

Go to **Syncro Push Log**, under **Configuration** in the QuoteOwl menu. You need the **Admin** role. Each row is one push. Choose **Needs attention** in the status filter to see only what is waiting to be dealt with.

| Status | Meaning | What to do |
|---|---|---|
| **Success** | It is done. | Nothing. |
| **In Progress** | The push is running. If it stopped part-way, QuoteOwl changes this to **Check Syncro** after about half an hour and emails your site's administration address. | Wait. |
| **Pending Retry** | Nothing was created in Syncro, and QuoteOwl will try again. Hover to see when. | Nothing yet. |
| **Failed** | This push created nothing in Syncro, and no retry is scheduled. | Fix the cause in the **Error** column, then click **Retry**. |
| **Check Syncro** | Syncro may have created it. | Look at the customer in Syncro first. See [When the status is Check Syncro](#when-the-status-is-check-syncro). |
| **Not Invoiced** | The estimate is in Syncro, but no invoice was made from it. | Click **Retry**. It converts the estimate. |
| **Dismissed** | Somebody dismissed the entry, and QuoteOwl has no record of that part in Syncro. | Nothing, if it was dealt with. **Retry** still works. |
| **Resolved** | It did not go through, but it has been dealt with since. | Nothing. |

Split billing shows its two sides as separate rows: **One-time invoice** and **Recurring invoice**. With **Create an estimate first, then convert it** each side also has an estimate row.

### On the quote

Click **Push to Syncro** on an accepted quote. **Push History** lists every push for that quote with the same statuses. An Admin also sees **Retry** there.

## What QuoteOwl does when a push fails
{% include beta.html since="1.22.58" %}

This is the same for split billing and for the single invoice strategy.

- **Syncro certainly created nothing, and the cause may pass by itself.** Syncro could not be reached, was too busy, or QuoteOwl has paused its requests. An automatic push is tried again by itself up to four times: after 5 minutes, then 30 minutes, then 2 hours, then 12 hours.
- **Syncro certainly created nothing, but something must be fixed.** For example, the client is not linked to Syncro, or Syncro did not accept the API token. It is not retried. Fix the cause, then click **Retry**.
- **Syncro may have created something.** For example, the request timed out, or Syncro answered with an error. It is never retried by itself. The status is **Check Syncro**.

A push by hand is not retried automatically.

### The email

When an automatic push fails, an email goes to your site's **Administration Email Address**, set in WordPress under **Settings → General**. Its subject starts with "[QuoteOwl] Syncro auto-push failed" and names the quote. It says what was not billed, why, and what to do next. If all four retries fail, a second email starts with "[QuoteOwl] Syncro auto-push permanently failed".

A **Retry** you click yourself shows its result on the screen and sends no email.

### Stop the automatic retries

- **For one entry:** click **Dismiss** on its row in the Syncro Push Log.
- **For the whole quote:** set **Auto-push** to **Auto-push: Skip** in the quote builder. When the next retry is due, QuoteOwl dismisses the entry and sends nothing.

## Retry a part that is missing
{% include beta.html since="1.22.58" %}

You need the **Admin** role. Each missing part has its own **Retry**. A part that is already in Syncro is not billed again.

1. Read the reason and fix the cause.
2. Open the procurement order.
3. In **Not pushed to Syncro**, click **Retry** beside the part.
4. Read the confirmation and click **Push it to Syncro**.

You can also click **Retry** on the row in the Syncro Push Log, or in **Push History** on the quote. There it runs at once, without this confirmation.

**Retry All Failed** in the Syncro Push Log retries the entries marked **Failed** or **Pending Retry**. It leaves out entries marked **Check Syncro**: check each of those in Syncro first.

### When the status is Check Syncro

1. Open the customer in Syncro and look for the invoice, estimate or ticket.
2. **The invoice is there and correct:** do not retry. Link it to the right side of the procurement order. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}). The error then goes away.
3. **Something incomplete is there,** such as an invoice with no lines: delete it, then go to step 4.
4. **Nothing is there:** click **Retry**. QuoteOwl warns "This may already be in Syncro". Type `push again` in the box and click **Push anyway**.

QuoteOwl also asks for the phrase when you retry an entry that was dismissed.

{: .warning }
**Push anyway** creates a new record. If the first one is in Syncro after all, the client could be billed twice.

### Dismiss an entry you dealt with yourself

Use **Dismiss** when you dealt with the work in Syncro yourself and there is no order to link an invoice to, or for a ticket you opened by hand.

1. In the **Syncro Push Log**, click **Dismiss** on the row.
2. Read the message and confirm with **Dismiss**.

This stops the retries of that one entry and takes it off the sync errors. Nothing is sent to Syncro, the quote's other entries stay as they are, and **Retry** stays available. **Dismiss** replaces the **Cancel** button of earlier versions, which stopped the retries of the whole quote and set it to **Auto-push: Skip**.

{: .tip }
If you invoiced the work by hand, link the invoice instead of dismissing the entry. Linking also lets QuoteOwl follow the payment.

### What takes a failure off the sync errors

- A retry that succeeds.
- An invoice linked to that side of the order. If your invoice covers both sides, link it to both.
- The side's payment status set by hand to paid or partially paid.
- **Dismiss**.

For a failed ticket only the first and the last apply.

## After you update to version 1.22.58
{% include beta.html since="1.22.58" %}

- **The number of sync errors may go up.** It now also counts failed split billing pushes, failed tickets, and estimates that were never turned into an invoice, including old ones. These are not new failures.
- **Failures from before the update show as Check Syncro,** because earlier versions did not record whether Syncro had created anything.
- **Retries that the earlier version had scheduled do not continue.** Deal with those entries yourself.

In the Syncro Push Log, choose **Needs attention** and work through the list. For each entry, check the customer in Syncro, then link the invoice, dismiss the entry or retry it.

## Messages and what they mean

| Message | Why | What to do |
|---|---|---|
| "This order was entered by hand and has no quote to push to Syncro." | There is no quote to bill. | Create the invoice in Syncro and link it to the order. |
| "Not pushed: the reseller has no buy price on …" | A reseller quote has a line with no price for the reseller. | Set a discount tier on the reseller or type a reseller price on the line, then retry. |
| "Syncro circuit breaker is open — API calls are temporarily blocked." | QuoteOwl has paused its Syncro requests after repeated failures. | See [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}). |

### Messages from version 1.22.58
{% include beta.html since="1.22.58" %}

| Message | Why | What to do |
|---|---|---|
| "This quote was already pushed to Syncro: … Pushing it again would create a duplicate." | The quote is already in Syncro. The message names the invoice. | Nothing. For a deliberate second copy, see [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}). |
| "An earlier push did not finish cleanly, so Syncro may already hold it … Check this customer in Syncro before pushing again." | Nobody has confirmed what the earlier push did. | See [When the status is Check Syncro](#when-the-status-is-check-syncro). |
| "One-time invoice #… is already in Syncro, but QuoteOwl has no recurring invoice for this quote." (or the other way round) | Half of the quote is billed. Pushing the whole quote would bill that half twice. | Click **Retry** beside the missing part. |
| "The payment status of this order was set by hand, so it may already be billed …" | Somebody set the payment status on the order. | Check the customer in Syncro before you push. |
| "Another push of this quote is running …" | Two pushes at the same time. | Wait, then check the push history. |
| "Only an Admin can push it anyway." | You do not have the **Admin** role. | Ask an Admin. |
| "Estimate #… is no longer in Syncro, so it could not be converted to an invoice." | The estimate was deleted in Syncro. | If the work is not billed in Syncro, click **Retry** and type the phrase. A new invoice is created. |

## Earlier versions and the stable release

This section is for version 1.22.57 and earlier, which includes the stable release.

### Where to see push status in earlier versions

#### In the procurement list

The **Sync** column shows the state of each order's quote:

| Symbol | Meaning |
|---|---|
| Green check | A push succeeded and no failed push is outstanding. |
| Amber dot | No push is recorded yet. Normal when automatic push is off. |
| Red cross | A push failed and the same kind of push has not succeeded since. |
| Grey dash | The order has no quote, so there is nothing to push. |

Tick **Sync errors only** to list just the failures.

The dashboard's procurement box and the number beside **Procurement** in the menu also count sync errors, but only failed invoice and estimate pushes of the single invoice strategy and of pushes by hand. A failed split billing push is not counted there. Use the **Sync** column for split billing.

#### In the Syncro Push Log

Go to **Syncro Push Log**, under **Configuration** in the QuoteOwl menu. You need the **Admin** role.

Each row is one push: the **Quote**, the **Push Type**, the **Trigger**, the **Status**, the **Syncro ID** as a link to the record, the **Error** and the number of **Retries**. Filter by status, type and trigger.

| Status | Meaning |
|---|---|
| **Success** | The record was created in Syncro. |
| **Pending Retry** | The push failed and QuoteOwl will try again. Hover to see when. |
| **Failed** | The push failed and will not be retried automatically, or its result is not known. Read the **Error** column. |
| **Permanently Failed** | Every automatic retry failed. |
| **Cancelled** | You stopped the retries for this quote. From stable version 1.22.55 also: QuoteOwl found the bill already in Syncro and closed the entry. |

Split billing shows its two sides as separate rows. The **Push Type** of the one-time invoice ends in "onetime" and that of the recurring invoice ends in "recurring". With **Create an estimate first, then convert it** each side also has an estimate row. These rows show the trigger "Manual" even when the automatic push created them, and the type filter does not list them.

#### On the quote

Click **Push to Syncro** on an accepted quote. The dialog's **Push History** lists every push for that quote.

### When a push fails in earlier versions

It depends on your push strategy.

**Split billing.** When Syncro refuses or cannot be reached, the failed side is recorded as **Failed** with the reason. It is not retried automatically and no email is sent. The quote's activity shows a "Post Acceptance Step Failed" entry. Watch the **Sync** column in **Procurement**.

When Syncro requests are paused, nothing is sent. From stable version 1.22.55 this leaves one **Failed** entry, marked as the one-time invoice, and the **Sync** column shows the red cross. That entry stands for the whole push, so check both sides. Before that version no entry was written and the **Sync** column stayed on the amber dot.

**Single invoice.** This is the only strategy whose failed pushes are repeated automatically. The site's administration email address is sent "[QuoteOwl] Syncro auto-push failed". What happens next depends on why it failed:

- If Syncro definitely did not receive the request, for example it was too busy or could not be reached, QuoteOwl retries by itself: after 5 minutes, then 30 minutes, then 2 hours, then 12 hours. If all of those fail the row becomes **Permanently Failed** and a second email is sent.
- If Syncro may have acted on the request, for example it answered with a refusal or the request timed out, QuoteOwl does **not** retry. The row stays **Failed**. Check the customer in Syncro, remove anything incomplete, then retry.

From stable version 1.22.55 QuoteOwl looks before each automatic retry. It sends nothing when the invoice, estimate or ticket is already in Syncro, when an invoice is linked to the order, or when it cannot tell.

To stop scheduled retries for a quote, click **Cancel** on its row and confirm with **Cancel auto-push**. This sets the quote to **Auto-push: Skip**.

### When the result of a push is not known

A push can stop part-way, for example because the server restarted. From stable version 1.22.55 the Syncro Push Log then says that the result is not known and that you should check in Syncro whether the bill exists.

- QuoteOwl does not repeat such a push. When an automatic retry stopped this way, your site's administration email address gets one email.
- QuoteOwl accepts the next push of that quote after up to 30 minutes. If the push was not a retry, the entry may appear only when somebody pushes the quote again.

Open the customer in Syncro. If the invoice is there, link it to the order. If nothing is there, push again.

### If an automatic push failed and somebody then pushed by hand

Before stable version 1.22.55 the automatic retry could run after a push by hand and bill the client a second time. Look at those customers in Syncro for a second invoice. From version 1.22.55 this no longer happens.

### Retry a failed push in earlier versions

#### Single invoice strategy

In the **Syncro Push Log**, click **Retry** on the **Failed** or **Permanently Failed** row. That one push is run again now. From stable version 1.22.55 nothing is sent when the bill is already in Syncro, and the reason is shown at the top of the log.

#### Split billing

**Retry** in the Syncro Push Log does not work for split billing rows. It creates nothing in Syncro. From stable version 1.22.55 the message says what to do instead: look at the customer in Syncro, create the missing invoice there and link it to the order.

The procurement order has a **Retry Now** button, but only inside its "Syncro sync error" banner. That banner appears when QuoteOwl could not read the payment status of an invoice that is already linked to the order, or while its Syncro requests are paused. A failed push alone does not show it.

When the banner is shown:

1. Go to **Procurement** and open the order.
2. In the "Syncro sync error" banner, click **Retry Now**.
3. Read the confirmation. It warns that a retry runs the push again and creates new records in Syncro.
4. Click **Create new estimate & invoice**.

The retry bills only the sides that are not billed yet. A side that already has a linked invoice is skipped. The new invoices are linked to the order.

When the order shows no banner, bill the missing side in Syncro yourself and link the invoice to the order. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}). Linking is always the safe route when you are not sure what Syncro already holds.

### Why a retry is refused in earlier versions

| Message | Why | What to do |
|---|---|---|
| "This order already has a Syncro invoice linked. Retrying the sync would create a second estimate and invoice for the same work." | A linked invoice means the work is already billed. | Nothing, if the linked invoice is right. If you truly need to push again, unlink the invoice first. |
| "The failed attempt left a record in Syncro (#…). Check it in Syncro and delete it if it is wrong before retrying." | The failed push got far enough to create something. | Open the record in Syncro. Finish it and link it, or delete it and retry. |
| "QuoteOwl is already sending this quote to Syncro, so nothing was sent now…" (from 1.22.55) | Another push of this quote is running, or stopped part-way. | Reload the page and look at the result. If a push stopped part-way, try again after up to 30 minutes. |
| "Nothing was sent: this quote's invoice is already in Syncro…" or "Nothing was sent: Syncro invoice #… is linked to this quote's order." (from 1.22.55) | The work is already billed. | Nothing. |
| "Nothing was sent: QuoteOwl has no failed push on record for this order…" (from 1.22.55) | There is nothing to retry. | If the invoice is missing in Syncro, create it there and link it to the order. |

{: .tip }
If you already invoiced the work in Syncro by hand, do not retry. Link that invoice to the order instead, so payment tracking picks it up without charging the client twice.

### A push by hand that fails in earlier versions

From stable version 1.22.55 the **Push to Syncro** dialog shows the reason when a push or a retry fails or is refused. Before that version it may show only a general error. The reason is then in the **Error** column of the Syncro Push Log.

## Related

- [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
