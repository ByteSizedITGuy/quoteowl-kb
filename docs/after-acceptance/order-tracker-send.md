---
title: Preview and send the order tracker
parent: After a quote is accepted
nav_order: 17
group: tracker
description: Check an order tracker as the client will see it, then email the link or copy it.
---

# Preview and send the order tracker

QuoteOwl never sends a tracker link by itself. You preview the page, then send the tracker email or copy the link into your own message.

## Before you start

- The tracker must be live. A hidden tracker has no send button.
- The client record needs an email address. The email goes to the contact on the client record, and you cannot change the recipient in the dialog.
- You need the QuoteOwl **Admin** role.

## Preview the tracker

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, click **Preview as Client**.

![Client Order Tracker section of an order with the Preview as Client and Send Order Tracker buttons numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-send/01-preview-and-send-buttons.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*Preview the page first, 1, then send it, 2.*
{: .qo-shot }

![Order tracker with a preview banner across the top and a Close Preview button]({{ "/assets/images/screenshots/after-acceptance/order-tracker-send/02-preview-mode.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The banner shows that this is a preview. It does not count as a client visit.*
{: .qo-shot }

The tracker opens in a new tab with a banner "PREVIEW MODE — Viewing as client." and a **Close Preview** button. It shows what the client sees. A preview is never counted as a client visit.

{: .note }
Preview a tracker while it is live. A hidden tracker shows the "Order Status Unavailable" page in preview too.

## Send the tracker email

1. On the order page, click **Send Order Tracker**.
2. In the **Send Order Tracker Email** dialog, check the **To:** address, the **Subject:** and the **Email Preview**.
3. Read any warning at the top of the dialog.
4. Click **Send Email**.

![Send Order Tracker Email window over the order, with the address, the link box, the email preview and the Send Email button numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-send/03-send-tracker-email-window.png" | relative_url }}){: width="2720" height="2075" loading="lazy" }
*Check the address, 1, and the preview, 3, then click Send Email, 4. You can copy the link, 2, instead.*
{: .qo-shot }

After a send the button reads **Resend Order Tracker**, with "Last sent {date and time}" under it. You can send again whenever there is news.

### Warnings in the dialog

Neither warning stops you from sending.

- "No items are currently visible to the client. The order tracker page will appear empty." Tick **Visible** on the items the client should see. See [Create an order tracker and choose what the client sees]({{ "/docs/after-acceptance/order-tracker-create/" | relative_url }}).
- "No milestones beyond "Order Approved" are completed." The timeline has nothing new to show yet. Update the tracker steps first if there is progress to report.

### What the client receives

- Subject: "Your order status from {your company name}".
- A header in your brand colour with your logo or company name.
- A greeting with the contact's first name.
- "You can now track the status of your order online. Click the button below to view your order progress and any updates."
- A short excerpt of your client note under "A note from us", when you wrote one.
- A **View Order Status** button, and the link in plain text below it.
- Your contact email, phone and address, where you have set them.

The email holds no prices, items, vendors or internal notes.

### If the send fails

| Message | What to do |
|---|---|
| "Client has no email address on file." | Add an email address to the client record, then send again. |
| A mail error followed by "The magic link is still active — you can copy it and send manually." | Copy the link and send it yourself, then check your site's email setup. See [Email delivery]({{ "/docs/integrations/email-delivery/" | relative_url }}). |

## Copy the link instead

The **Send Order Tracker Email** dialog has a **Magic Link** box with a **Copy** button. Copy the link there and paste it into your own email, chat or ticket, then click **Cancel**.

{: .warning }
Anyone who has the link can open the tracker. Send it only to the people who should see the order.

## From the procurement list
{% include beta.html since="1.22.56" %}

Each row of the procurement list has buttons for a live tracker: preview the client tracker, copy the client tracker link and send the tracker email. See [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }}).

## Related

- [The client note on the tracker]({{ "/docs/after-acceptance/order-tracker-client-note/" | relative_url }})
- [See what your client did on the tracker]({{ "/docs/after-acceptance/order-tracker-activity/" | relative_url }})
- [Hide or show an order tracker]({{ "/docs/after-acceptance/order-tracker-hide-show/" | relative_url }})
