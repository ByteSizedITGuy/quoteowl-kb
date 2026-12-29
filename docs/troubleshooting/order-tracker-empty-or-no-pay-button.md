---
title: The order tracker shows nothing, or the Pay button is missing
parent: Troubleshooting and FAQ
nav_order: 6
group: client
description: Work out why your client's order tracker is empty, unavailable or has no payment button, and fix it from the procurement order.
---

# The order tracker shows nothing, or the Pay button is missing

## What you see

- An accepted quote has no order tracker.
- The client's tracker page says "Your order is being processed" and lists no items.
- The client sees "Order Status Unavailable".
- The tracker has no pay button, or the button will not go away.

Everything below is done from the procurement order: open **Procurement**, open the order, and find the **Client Order Tracker** section.

## There is no tracker

**Why:** a tracker is created at acceptance only when **Give the client an order tracker for this quote** is ticked on the quote. That box is in the quote's **Order Tracker** panel and is off unless you tick it.

![Sealed quote with the Order Tracker panel and its tick box]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/01-tracker-box-on-quote.png" | relative_url }}){: width="2720" height="1918" loading="lazy" }
*This box on the quote decides whether the client gets a tracker.*
{: .qo-shot }

**What to do:**

1. On the order, the section reads "This order has no client order tracker."
2. Click **Create tracker** and confirm.

![Procurement order whose Client Order Tracker section says it has no tracker, with the Create tracker button numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/02-create-tracker.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*If the section says the order has no tracker, 1, click Create tracker, 2.*
{: .qo-shot }

Creating a tracker sends nothing to the client. An order you entered by hand, without a quote, cannot have a tracker.

## The client has not received the link

**Why:** the tracker link is never emailed automatically.

**What to do:** click **Send Order Tracker**. The dialog shows who it goes to, the subject and a preview. Click **Send Email**, or click **Copy** next to the link and send it yourself. If the dialog says "Client has no email address on file.", copy the link instead.

![Send Order Tracker Email window over the order, with the link box and the Send Email button numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/03-send-order-tracker.png" | relative_url }}){: width="2720" height="2075" loading="lazy" }
*Copy the link, 1, or send the email, 2.*
{: .qo-shot }

## The tracker page lists no items

**Why:** every item starts hidden from the client. You choose what they see. Until you do, the page shows "Your order is being processed. We'll update this page as your items are prepared." QuoteOwl warns you on the order: "No items on this order are visible to the client yet, so the tracker page would render empty."

**What to do:**

1. In the **Order Items** table, tick **Visible** on each item the client should see.
2. Click **Preview as Client** to check the page.

![Order Items table with the Visible column outlined and four of five items ticked]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/05-visible-items.png" | relative_url }}){: width="2720" height="2366" loading="lazy" }
*Only items with Visible ticked show on the client's page.*
{: .qo-shot }

The client sees the item, its status, tracking and expected date. They never see your vendor, your cost, prices or internal notes.

## The progress steps are missing or wrong

Use **Tracker steps** on the order.

- A step appears on the client's page only when **Client sees** is ticked.
- Tick **Done** when a step is finished. Set a **Target** date to show the client when to expect it.
- Add a step with **Add step**. If there are no steps, the client sees no timeline.

![Tracker steps on an order with the Done box, the target date and the Client sees box numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/06-tracker-steps.png" | relative_url }}){: width="2720" height="1667" loading="lazy" }
*Check Done, 1, the target date, 2, and Client sees, 3, on each step.*
{: .qo-shot }

To tell the client something in words, write it under **Note shown to the customer** and click **Save note**. Anything written there is published on the tracker page. Use **Internal Notes** for anything the client must not read.

## The client sees "Order Status Unavailable"

**Why:** the tracker is hidden, or the link is incomplete.

On the order, a hidden tracker reads "Order tracker is hidden from clients." A tracker is hidden when:

- someone clicked **Hide Tracker**;
- **Give the client an order tracker for this quote** was unticked on the quote;
- the quote was archived or expired;
- the order was cancelled.

**What to do:** undo the cause, then click **Show Tracker** on the order. Check with **Preview as Client**.

![Client Order Tracker section saying the tracker is hidden from clients, with the Show Tracker button numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/07-show-tracker.png" | relative_url }}){: width="2720" height="1495" loading="lazy" }
*When the tracker is hidden, 1, click Show Tracker, 2.*
{: .qo-shot }

If the section says the tracker "was superseded by a newer revision of the quote", the old link already takes the client to the current tracker. Nothing needs doing.

### Hidden trackers on the beta channel

{% include beta.html since="1.22.56" %}

On the beta channel you can also archive a procurement order, which hides its tracker link. While the order is archived, nothing can show the link: restore the order from the **Archived** tab first.

Showing a tracker again never undoes a hide it did not cause. Unarchiving a quote brings the link back only if archiving the quote is what hid it. Ticking the quote's order tracker box again brings it back only if unticking it is what hid it. A link you hid yourself stays hidden until you click **Show Tracker** on the order. If the quote's **Order Tracker** panel says "The client link is still hidden", go to the order and use **Show Tracker**.

## The Pay button is missing

**Why:** the button appears only when all of these are true.

1. **The tracker has a payment link.** Either you saved one under **Payment link** on the order, or a site-wide link was set under **Settings → Integrations → Default client payment link (optional)** before the tracker was created.
2. **The order is not paid.** Its payment status is Unpaid or Partial.
3. **The "Payment Received" step is not ticked.**
4. **QuoteOwl has a reason to believe payment is still due.** A link you saved on the order itself always counts. A link that came from the site-wide default shows the button only once the order's Syncro invoice is linked or its payment status has been set by hand. This stops the page from asking for money from a client who may already have paid.
5. **It is not a reseller order.** The end customer of a reseller quote never sees a payment button or the payment step.

The status sentence under **Payment link** on the order tells you which case you are in, for example "No payment link: the client sees no payment button."

**What to do:**

1. On the order, paste the invoice's pay link into **Payment link**. It must start with `https://`.
2. Optionally set **Button text**. Left blank, the button reads "Pay Now", or "Complete Payment" on a partly paid order.
3. Click **Save payment link**.
4. Click **Preview as Client** to confirm.

![Payment link section of an order with the link box and the Save payment link button numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/09-payment-link-on-order.png" | relative_url }}){: width="2720" height="1368" loading="lazy" }
*Paste the payment link, 1, and save it, 2. The line below says what the client sees.*
{: .qo-shot }

Changing the site-wide default link does not change trackers that already exist. Save the link on the order instead.

{: .note }
QuoteOwl does not take payments. The button sends the client to the payment page you linked.

## The Pay button will not go away

The button disappears when the order's payment status becomes **Paid** or the "Payment Received" step is ticked **Done**. Once the status is **Paid**, the page shows a **View Invoice** link to the same address instead; **Remove link** takes that away too. If the client has paid:

- make sure the payment status updates (see [Payment status is not updating]({{ "/docs/troubleshooting/payment-status-not-updating/" | relative_url }})), or
- tick **Done** on the payment step, or
- click **Remove link** under **Payment link**.

The payment step is ticked for you when the order is paid, as long as the step has not been deleted.

## What is different on the beta channel

### The Payment card and Waiting steps

{% include beta.html since="1.22.56" %}

On the beta channel the client's tracker shows a **Payment** card between the progress and the items. It reads "Payment due", "Partially paid — balance due" or "Paid", and holds the pay button, or the **View Invoice** link on a paid order. On the stable channel the button or link is shown on its own, without a card.

A step that is still open although a later step is done is shown as **Waiting**, and the page lists such steps after "Still waiting on:". The payment step is never shown as waiting when the client has no pay button.

![Client order tracker with the Waiting badge, the Payment card and the Pay Now button numbered]({{ "/assets/images/screenshots/troubleshooting/order-tracker-empty-or-no-pay-button/10-payment-card-on-tracker.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*A payment that is still due shows as a Waiting step, 1, and in the Payment card, 2, with its button, 3.*
{: .qo-shot }

### Only https payment links

{% include beta.html since="1.22.56" %}

On the beta channel a payment link that does not start with `https://` shows no button.

### Client activity

{% include beta.html since="1.22.56" %}

The **Client activity** panel on the order shows whether the client has opened the tracker and whether they clicked the pay button. A click is not a payment. Your own previews are not counted. Use it to tell "the client never opened it" apart from "the client opened it and saw nothing".

## Related

- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
- [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
- [Payment status is not updating]({{ "/docs/troubleshooting/payment-status-not-updating/" | relative_url }})
- [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
