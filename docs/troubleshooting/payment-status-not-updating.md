---
title: Payment status is not updating
parent: Troubleshooting and FAQ
nav_order: 14
group: syncro
description: Find out why a procurement order still shows Unpaid after the client paid, and link the invoice or set the status yourself.
---

# Payment status is not updating

## What you see

A procurement order shows **Unpaid** or **Partial** although the client has paid in Syncro. Or it shows **Paid** when it should not.

![Procurement order page with the One-Time Invoice, the Recurring Invoice and the No Syncro invoice linked line numbered]({{ "/assets/images/screenshots/troubleshooting/payment-status-not-updating/01-syncro-invoices-on-order.png" | relative_url }}){: width="2720" height="1631" loading="lazy" }
*The One-Time Invoice, 1, and Recurring Invoice, 2, are separate. 3 says when no Syncro invoice is linked.*
{: .qo-shot }

## Why it happens

QuoteOwl reads payment status from Syncro invoices. It can only read an invoice it knows about. Open the order and look at the **Syncro Invoices** section: there is a card for the **One-Time Invoice** and one for the **Recurring Invoice**, each with its own status. The line under each status tells you where the status comes from:

| Line under the status | Meaning |
|---|---|
| "Polled from Syncro invoice #…" | A Syncro invoice is linked. QuoteOwl checks it automatically. |
| "No Syncro invoice linked, so payment status cannot update on its own." | QuoteOwl does not know which invoice to read. The status will never change by itself. |
| "Set manually — the nightly Syncro poll will not change it." | Someone set the status by hand. QuoteOwl leaves it alone. |

An invoice is linked automatically only when QuoteOwl itself created it by pushing the accepted quote to Syncro. If the push failed, or you created the invoice in Syncro by hand, no invoice is linked.

{: .note }
The **Invoice Number** box on each card is a free-text label for your own reference. Typing a number there does not link anything.

### Which invoices are linked from version 1.22.58
{% include beta.html since="1.22.58" %}

Every invoice QuoteOwl creates is linked. In earlier versions, including the stable release, an invoice created with the single invoice strategy or pushed by hand is not linked. Link it yourself.

## When QuoteOwl checks

- **When you open the order.** QuoteOwl asks Syncro for the latest status, though not more often than every few minutes for the same order.
- **Every night.** QuoteOwl checks orders that have a linked invoice and are still Unpaid or Partial, if the order was created within the period set under **Settings → Integrations → Nightly Invoice Poll** (180 days unless you change it). Older orders still refresh when you open them.

No check runs while the Syncro connection is paused after repeated failures. A side that already reads **Paid** is not checked again.

An invoice is **Paid** when its balance due in Syncro is zero, **Partial** when the balance is lower than the total, and **Unpaid** otherwise.

## What to do

### No invoice is linked: link it

1. In Syncro, open the invoice and note the numeric ID in the invoice's web address. This is not the invoice number printed on the document.
2. On the order, click **Link Syncro invoice** on the right card (one-time or recurring).
3. Enter the **Syncro invoice ID** and click **Link invoice**.

QuoteOwl checks that the invoice belongs to this order's client and then tracks its payment from then on.

| Message | What to do |
|---|---|
| "That invoice belongs to a different Syncro customer than this order's client." | You entered the ID of another customer's invoice. Check the ID. On a reseller order, the invoice must belong to the reseller. |
| "Syncro has no invoice with that ID" | Check that you used the ID from the web address, not the printed invoice number. |
| "This order's client has no Syncro ID, so an invoice cannot be verified against it." | Link the client to Syncro first. |
| "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." | The connection is paused. See [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }}). |

To remove a link, click **Unlink invoice**. The status returns to Unpaid and nothing changes in Syncro.

### There is no Syncro invoice to link: set the status yourself

Use this when the client paid some other way.

1. On the card, click **Mark paid**, **Mark partially paid** or **Mark unpaid**.
2. Confirm with **Set status**.

From then on QuoteOwl stops checking that side. It stays as you set it until you change it or link an invoice. Linking an invoice later hands the status back to automatic checking.

If the client's order tracker is live, marking the last unpaid side as paid also ticks its "Payment Received" step.

### An invoice is linked but the status is still wrong

1. Open the order. That triggers a fresh check.
2. If a yellow banner appears, read the reason. The banner begins "Could not refresh the payment status from Syncro:" from version 1.22.58. In earlier versions it begins "Syncro sync error:" and you click **View Error Details**. Common reasons: "Invoice not found in Syncro." (the invoice was deleted; unlink it and link the right one) and "Circuit breaker open — Syncro API temporarily unavailable." (the connection is paused).
3. Check the status line. If it says "Set manually", someone fixed the status by hand; link the invoice to return it to automatic checking.
4. Check the invoice in Syncro. If its balance due is not zero there, QuoteOwl is right.

### Orders were marked Paid that were not

If orders show **Paid** although their invoices are not paid in Syncro, re-check them:

1. Go to **Settings → Integrations → Re-check paid invoices**.
2. Click **Re-check paid invoices**.
3. Wait for the result. It lists how many invoices were checked, how many were corrected, and each corrected order.

Statuses you set by hand are left alone. If the re-check stops part-way because Syncro failed, click **Continue re-check** once the connection is working.

An order corrected back to Unpaid or Partial can show its pay button to the client on the order tracker again.

### The order is archived

{% include beta.html since="1.22.56" %}

On the beta channel you can archive procurement orders. The nightly check skips an archived order. Opening the order still refreshes its status. Restore the order from the **Archived** tab if you want it checked every night again.

## Related

- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [The order tracker shows nothing, or the Pay button is missing]({{ "/docs/troubleshooting/order-tracker-empty-or-no-pay-button/" | relative_url }})
- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
