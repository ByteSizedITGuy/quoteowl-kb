---
title: See what your client did on the tracker
parent: After a quote is accepted
nav_order: 21
group: tracker
description: Check whether a client opened their order tracker, clicked the pay button, and when tracker emails were sent.
beta: true
beta_since: "1.22.56"
---

# See what your client did on the tracker
{% include beta.html since="1.22.56" %}

QuoteOwl records when a client opens their order tracker, when they click the pay button, and each tracker email you send. Use it to answer "did they see the update?" before you pick up the phone.

## Before you start

You need the QuoteOwl **Admin** role.

## See activity for one order

1. Go to **Procurement** and open the order.
2. At the bottom of the **Client Order Tracker** section, click **Client activity**.

![Client activity panel on an order with the open, pay button and email lines and the log numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-activity/01-client-activity.png" | relative_url }}){: width="2720" height="1455" loading="lazy" }
*Client activity says whether the client opened the page, clicked Pay Now and was sent the email, 1, with a log below, 2.*
{: .qo-shot }

The panel shows three summary lines and a log:

- "Opened 3 times: first {date and time}, last {date and time}." or "The client has not opened the tracker yet."
- "Pay Now clicked 1 time, last {date and time}. A click is not a payment." or "Pay Now has not been clicked."
- "Tracker email sent 2 times, last {date and time}." or "No tracker email has been sent." Failed sends are counted separately.

The log lists the most recent 100 events, newest first. Each line shows the date and time, what happened, and the network address a visit came from or the email address a message went to.

{: .note }
Right after you create a tracker the panel is not shown. Reload the order page.

## See activity in the procurement list

The **Tracker** column shows, under the tracker's status, "Opened 3 times · last {date}" or "Not opened yet", and the number of pay button clicks when there were any.

![Procurement list with the Tracker column outlined, reading Not opened yet on one order and No tracker on another]({{ "/assets/images/screenshots/after-acceptance/order-tracker-activity/02-tracker-column.png" | relative_url }}){: width="2720" height="1408" loading="lazy" }
*The Tracker column shows whether the client has opened the page, without opening the order.*
{: .qo-shot }

## What is counted and what is not

Counted:

- A visit to a tracker link that showed the page.
- A click on the pay button.
- Every tracker email sent, and every send that failed.

Not counted:

- Your own previews.
- Any visit by someone signed in to your WordPress site with a QuoteOwl role.
- Repeated reloads from the same place in a short time. They count once.
- Visits to a link that was hidden, archived or invalid at the time.
- A click on **View Invoice** on a paid order.

{: .important }
A pay button click means the client went to your payment page. It does not mean they paid. Check the order's payment status for that.

{: .note }
Automated visitors are not filtered out. Some email systems open every link in a message to scan it, so an "opened" a few seconds after you send may be the client's mail filter and not the client.

## Related

- [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
