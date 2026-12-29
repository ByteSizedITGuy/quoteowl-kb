---
title: Payment status
parent: After a quote is accepted
nav_order: 12
group: procurement
description: See whether an order's invoices are paid, link an invoice you created in Syncro, or set the payment status yourself.
---

# Payment status

QuoteOwl shows whether the invoices for an order have been paid. It reads the answer from Syncro for invoices it knows about. For anything else you can link the invoice or set the status yourself.

## Before you start

- You need the QuoteOwl **Admin** role.
- Reading payment status from Syncro needs a working Syncro connection. See [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }}).

## How payment status works

Each order has two sides, shown on the order page under **Syncro Invoices**:

- **One-Time Invoice**
- **Recurring Invoice**

Each side is **Unpaid**, **Partial** or **Paid**. Every order starts with both sides **Unpaid**.

![Syncro Invoices section of an order with the One-Time Invoice, Recurring Invoice and Unpaid status numbered]({{ "/assets/images/screenshots/after-acceptance/payment-status/01-syncro-invoices.png" | relative_url }}){: width="2720" height="1631" loading="lazy" }
*The One-Time Invoice, 1, and Recurring Invoice, 2, each have their own payment status, 3.*
{: .qo-shot }

A line under each side tells you where its status comes from:

| Line | Meaning |
|---|---|
| "Polled from Syncro invoice #…" | QuoteOwl reads the status from that invoice. |
| "Set manually — the nightly Syncro poll will not change it." | You set it. QuoteOwl leaves it alone. |
| "No Syncro invoice linked, so payment status cannot update on its own." | QuoteOwl has no invoice to read. Link one or set the status by hand. |

An invoice is linked for you when split billing creates it in Syncro after acceptance. An invoice you created yourself in Syncro is not linked until you link it.

{: .note }
Both blocks always appear, even when the order has only one-time or only recurring items. Ignore the side the order has no items for.

### Which invoices are linked for you
{% include beta.html since="1.22.58" %}

From version 1.22.58 every invoice QuoteOwl creates is linked, also with the single invoice strategy and when you push by hand. A single invoice that holds one-time and recurring items is linked to both sides. In earlier versions, including the stable release, link those invoices yourself.

## When QuoteOwl reads from Syncro

- **When you open the order page.** Opening the same order again shortly afterwards does not ask Syncro again.
- **Every night**, for orders created within the nightly check window.

A side is read as **Paid** when the invoice has nothing left to pay, **Partial** when part of it has been paid, and **Unpaid** otherwise. If QuoteOwl cannot read the invoice's amounts it leaves the status as it was. It never guesses that an invoice is paid.

A side is not read when:

- it has no linked invoice,
- you set its status by hand, or
- it is already **Paid**. A paid side is not checked again, so a refund in Syncro does not change it. Set the status by hand in that case.

### Archived orders
{% include beta.html since="1.22.56" %}

Archived orders are skipped by the nightly check. Opening an archived order still refreshes it.

## Link an invoice you created in Syncro

Use this when you invoiced the work in Syncro yourself, or when QuoteOwl's own push did not succeed and you billed by hand.

1. In Syncro, open the invoice and note its ID. This is the number in the invoice's web address in Syncro. It is not the invoice number printed on the document.
2. In QuoteOwl, open the order.
3. Under the right side, click **Link Syncro invoice**.
4. Type the ID in **Syncro invoice ID**.
5. Click **Link invoice**.

QuoteOwl checks that the invoice belongs to this order's client, reads its payment status at once, and keeps tracking it from then on. The **Invoice Number** box fills in and an **Open in Syncro** link appears.

{: .warning }
The **Invoice Number** box is only a label. Typing a number there does not link an invoice and does not start payment tracking. Use **Link Syncro invoice**.

If the link is refused, the dialog says why:

| Message | What to do |
|---|---|
| "That invoice belongs to a different Syncro customer than this order's client." | Check the ID. On a reseller order the invoice must belong to the reseller, who is the party billed. |
| "Syncro has no invoice with that ID…" | You may have typed the printed invoice number. Use the ID from the invoice's web address. |
| "Syncro returned that invoice without a readable total and balance… Nothing was linked." | Open the invoice in Syncro and check it. |
| "This order's client has no Syncro ID, so an invoice cannot be verified against it." | Link the client to a Syncro customer first. |
| "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." | See [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}). |

### Unlink an invoice

Click **Unlink invoice** and confirm with **Unlink**. QuoteOwl stops tracking payment for that side and its status returns to **Unpaid**. Nothing changes in Syncro.

## Set the payment status by hand

Use this when the client paid in a way QuoteOwl cannot see, or when there is no Syncro invoice to link.

1. Open the order.
2. Under the side, click **Mark paid**, **Mark partially paid** or **Mark unpaid**.
3. Confirm with **Set status**.

The side now stays exactly as you set it. Both the page refresh and the nightly check skip it, even when an invoice is linked.

To hand a side back to Syncro, link an invoice. If one is already linked, unlink it and link it again.

## When an order is fully paid

An order counts as fully paid when each side is either **Paid** or has nothing to collect, meaning no linked invoice and no status set by hand.

When that happens:

- The **Payment Received** step on the client's order tracker is ticked and dated today.
- The client's pay button goes away.

No email is sent and the order's status does not change. On a reseller order the step is not ticked, because the reseller paying says nothing to the end customer.

{: .note }
Marking one side paid by hand can complete the order when the other side has no invoice at all. Check the tracker if that is not what you meant.

The tick is never removed automatically, even if a status later goes back to unpaid.

## Change how far back the nightly check looks

1. Go to **Settings** and open the **Integrations** tab.
2. In **Nightly Invoice Poll**, set **Check orders created in the last (days)**. The default is 180. You can enter 30 to 3650.
3. Click **Save**.

![Settings page, Integrations tab, with the days box and Save button of the Nightly Invoice Poll card numbered]({{ "/assets/images/screenshots/after-acceptance/payment-status/05-nightly-invoice-poll.png" | relative_url }}){: width="2720" height="2419" loading="lazy" }
*On the Integrations tab, 1, set how many days back the nightly check looks, 2, then click Save, 3.*
{: .qo-shot }

Orders older than this are not checked overnight. Each still refreshes when you open its order page.

## Re-check invoices marked Paid

**Re-check paid invoices** re-reads from Syncro every invoice QuoteOwl marked **Paid** and corrects the ones Syncro says are not paid. Use it if you see orders marked **Paid** that are not paid in Syncro.

1. Go to **Settings** and open the **Integrations** tab.
2. In **Re-check paid invoices**, click **Re-check paid invoices**.

   ![Settings page, Integrations tab, with the Re-check paid invoices button outlined]({{ "/assets/images/screenshots/after-acceptance/payment-status/06-recheck-paid-invoices.png" | relative_url }}){: width="2720" height="2419" loading="lazy" }
   *This button reads every invoice marked Paid from Syncro again and corrects the ones that are not paid.*
   {: .qo-shot }

3. Wait for the result. It lists every order that was corrected, with a link to each.

What to know:

- It never runs by itself, and it changes nothing in Syncro.
- Statuses you set by hand are left alone.
- It checks orders of any age.
- A corrected order can show its pay button on the client's tracker again.
- It does not untick a **Payment Received** step that is already ticked. The result tells you which orders are in that position so you can fix the step yourself.
- If it stops part-way, for example because Syncro stopped answering, click **Continue re-check** to carry on, or **Start over**.

## Related

- [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
- [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
