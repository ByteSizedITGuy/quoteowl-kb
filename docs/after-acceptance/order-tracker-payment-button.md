---
title: The payment button on the tracker
parent: After a quote is accepted
nav_order: 19
group: tracker
description: Give a client a pay button on their order tracker and know exactly when it shows and when it goes away.
---

# The payment button on the tracker

The order tracker can show the client a button that opens your payment page, for example the pay link of the invoice in your accounting or payment system. QuoteOwl does not take payments. It shows a link you supply and removes it when the order is paid.

## Before you start

- The order needs a tracker that is live or hidden.
- You need a payment link that starts with `https://`.
- You need the QuoteOwl **Admin** role.
- A reseller order never shows a payment button to the end customer. The fields are switched off on those orders.

## Save a payment link on one order

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, find **Payment link**.
3. Paste the invoice's payment link into **Payment link**.
4. Optional: type the button's wording in **Button text (optional)**. Left blank, the button reads **Pay Now**.
5. Click **Save payment link**.

![Client Order Tracker section with the payment link box, button text box, and Save payment link button numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-payment-button/01-payment-link-fields.png" | relative_url }}){: width="2720" height="1368" loading="lazy" }
*Paste the link, 1, change the button text if you like, 2, then click Save payment link, 3.*
{: .qo-shot }

The line under the buttons confirms the result: "The client sees a payment button on their tracker until this order is marked paid or its Payment Received step is done."

To take the button away, click **Remove link**.

{: .note }
A link saved on the order is used exactly as you entered it. It cannot contain the `{invoice_number}` placeholder. That placeholder only works in the site-wide default.

## Use a site-wide default link

If every invoice is paid through one portal, save a default once and each new tracker receives it. See [Payment link for the order tracker]({{ "/docs/integrations/payment-link/" | relative_url }}).

A link that came from the default behaves differently from one saved on the order. The order page tells you which you have: "This link was copied from the site-wide default. The client sees it only once this order's invoice is linked in Syncro or its payment status is set by hand. Save it here to show it until the order is paid."

To make a copied link behave like a link of the order's own, click **Save payment link** without changing it.

## When the client sees the button

The button shows only when all of these are true:

1. The tracker has a payment link that starts with `https://`.
2. The order is not fully paid.
3. The **Payment Received** step is not done.
4. Either you saved the link on the order page, or QuoteOwl has a payment status it can rely on: a Syncro invoice is linked to the order, or you set the payment status by hand.

The fourth rule exists because "unpaid" is also the starting state of every order. Without it, a default link would ask for payment from a client whose invoice QuoteOwl knows nothing about.

{: .tip }
To remove the button for a client who paid you another way, tick the **Payment Received** step or set the order's payment status to paid. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

### Invoices QuoteOwl creates are linked
{% include beta.html since="1.22.58" %}

From version 1.22.58 every invoice QuoteOwl creates is linked to the order, also with the single invoice strategy and when you push by hand. In earlier versions, including the stable release, only split billing links them. If you use a site-wide default link, a client may therefore see the button on orders where it did not show before.

If you had set a side's payment status by hand and an invoice is then pushed for it, the side follows the new invoice from then on and starts as **Unpaid**.

## What the client sees

### The Payment card
{% include beta.html since="1.22.56" %}

When the button shows, the tracker has a **Payment** card between **Order Progress** and **Items**:

| Order's payment status | Card says | Button |
|---|---|---|
| Unpaid | **Payment due** | Your button text, or **Pay Now** |
| Partly paid | **Partially paid — balance due** | Your button text, or **Complete Payment** |
| Paid | **Paid** | **View Invoice**, which opens the same stored link |

The pay button is filled in your brand colour, with white or black text, whichever is readable on it. It pulses gently three times when the page opens.

The card never shows an amount.

![Client order tracker with a Payment card reading Payment due and a Pay Now button outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-payment-button/02-payment-card.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The client sees the button between the progress steps and the items.*
{: .qo-shot }

On the stable release the same buttons appear as a plain button at the bottom of the tracker, without the card or the status wording.

### Clicks on the button
{% include beta.html since="1.22.56" %}

When the client clicks the pay button, QuoteOwl records the click and then sends them to the payment link saved for that order, and nowhere else. The click appears under **Client activity** on the order. A click is not a payment. See [See what your client did on the tracker]({{ "/docs/after-acceptance/order-tracker-activity/" | relative_url }}).

## If the button does not show

Work through the four rules above. The common causes are:

- The link came from the site-wide default and the order has no linked Syncro invoice and no payment status set by hand.
- The **Payment Received** step is already ticked.
- The order is a reseller order.
- The default link uses `{invoice_number}` and the order had no invoice number when the tracker was created, so no link was copied. The order page then reads "No payment link: the client sees no payment button." Paste the link on the order.

## Related

- [Payment link for the order tracker]({{ "/docs/integrations/payment-link/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [Tracker steps]({{ "/docs/after-acceptance/order-tracker-steps/" | relative_url }})
