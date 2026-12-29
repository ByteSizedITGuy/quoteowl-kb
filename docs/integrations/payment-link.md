---
title: Payment link for the order tracker
parent: Integrations
nav_order: 10
group: other
description: Set a default payment link so new order trackers can show your clients a pay button.
---

# Payment link for the order tracker

QuoteOwl does not take payments. It can show a button on the client's order tracker that opens your own payment page, such as the payment portal of your accounting or payment provider. This page covers the site-wide default link. To set a link on a single order, see [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }}).

## Before you start

- You need the QuoteOwl **Admin** role.
- You need a payment address that starts with `https://`.

## Set the default link

1. Go to **Settings** and open the **Integrations** tab.
2. Find **Default client payment link (optional)**, the last card.
3. Type the address in **Payment link**.
4. Optional: type the button's wording in **Button text**. Left blank, the button reads **Pay Now**.
5. Click **Save**.

To stop using a default, clear **Payment link** and save.

## Put the invoice number in the link

If your payment portal accepts an invoice number in its address, type `{invoice_number}` where the number belongs. For example:

```
https://pay.example.com/invoice/{invoice_number}
```

When a tracker is created, QuoteOwl replaces `{invoice_number}` with the order's Syncro invoice number. It uses the one-time invoice's number, or the recurring invoice's number when there is no one-time invoice.

{: .warning }
If the link uses `{invoice_number}` and the order has no invoice number yet when its tracker is created, no link is put on that tracker. Paste the payment link on the order page for that order.

![Integrations tab with the Default client payment link card, its two fields and the Save button numbered]({{ "/assets/images/screenshots/integrations/payment-link/01-default-payment-link.png" | relative_url }}){: width="2720" height="1561" loading="lazy" }
*On the Integrations tab, 1, add your payment page in 2 and the button's wording in 3, then click Save, 4. QuoteOwl fills in the invoice number.*
{: .qo-shot }

## How the default is used

- The default is copied onto each **new** tracker, once, when the tracker is created.
- Changing the default later does not change trackers that already exist.
- A link that came from the default shows the client a pay button only once the order's invoice is linked in Syncro or its payment status is set by hand. This stops the button from asking for money on an order QuoteOwl knows nothing about.
- A link you save on the order page shows the button until the order is paid.

![Client order tracker page with the Pay Now button outlined]({{ "/assets/images/screenshots/integrations/payment-link/02-pay-button-on-tracker.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The client pays from this button on the order tracker.*
{: .qo-shot }

## Rules for the link

| Rule | Message if broken |
|---|---|
| Must start with `https://` | "Payment URLs must use the HTTPS scheme." |
| Must be a complete web address | "The payment link must be a valid URL." |
| Must not contain a username or password | "Payment URLs must not contain embedded credentials." |
| Up to 500 characters; button text up to 100 | A message naming the limit |

## Related

- [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
