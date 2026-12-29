---
title: What happens when a client accepts
parent: After a quote is accepted
nav_order: 1
group: accepted
description: Follow what QuoteOwl does, and in what order, from the moment a client accepts a quote.
---

# What happens when a client accepts

When a client accepts a quote, QuoteOwl records the acceptance, tells your team, and then starts the follow-up work: a procurement order, billing in Syncro, an order tracker and more. This page lists each step in the order it happens, and which of them you control.

The same things happen when you record an acceptance yourself. See [Record an acceptance yourself]({{ "/docs/after-acceptance/record-acceptance-manually/" | relative_url }}).

## At the moment of acceptance

These happen straight away:

1. **The acceptance is recorded** with who accepted and when. The record cannot be edited afterwards.
2. **The quote's status becomes Accepted** and the quote is locked. To change anything you revise the quote.
3. **Your team is emailed.** The person who created the quote, and anyone on your notification list, gets an email. See [The acceptance email]({{ "/docs/after-acceptance/acceptance-notifications/" | relative_url }}).
4. **The client sees a confirmation** on the quote page. QuoteOwl does not email the client.

## Shortly afterwards, in the background

The rest runs in the background, usually within a minute or so, in this order:

| Step | What happens | When it runs |
|---|---|---|
| 1. Procurement order | An order is created with one item for each line the client accepted. | Always. |
| 2. Billing in Syncro | Invoices are created in Syncro for what the client accepted. | Only when automatic push is switched on, or the quote is set to **Auto-push: Force**. |
| 3. Order tracker | A private progress page for the client is created. | Only when **Give the client an order tracker for this quote** is ticked on the quote. |
| 4. Signature request | Zoho Sign emails the client a signature request, if they have not already signed on the page. | Only when the quote requires a signature. |
| 5. Webhook | A message is sent to the web address you configured. | Only when webhooks are switched on. |
| 6. Reseller paperwork | Two PDFs are emailed to your team to forward to the reseller. | Only on a reseller quote. |

Each step is independent. If one fails, the acceptance stands and the later steps still run.

{: .note }
The background work relies on your WordPress site's scheduled tasks. On a site with very few visitors and no real scheduled-task setup, it can start late. If follow-up steps are often delayed, ask whoever hosts your site to run WordPress's scheduled tasks from a server timer.

## What you control

| Setting | Where | Effect |
|---|---|---|
| Automatic push | **Settings**, **Integrations** tab, **Syncro Automation** | Whether accepted quotes are billed in Syncro without you clicking anything. Off by default. |
| **Auto-push** for one quote | The quote builder, top of a saved quote | **Auto-push: Default** follows the setting, **Auto-push: Skip** never pushes this quote automatically, **Auto-push: Force** always does. |
| **Order Tracker** for one quote | The quote builder, **Order Tracker** section, **Give the client an order tracker for this quote** | Whether a tracker is created for this quote. Off by default. |
| **E-Signature** for one quote | The quote builder, when Zoho Sign is switched on | **E-Signature: Default**, **E-Signature: Required** or **E-Signature: Disabled**. Fixed once the quote is sent. |
| Notification list | **Settings**, **Quotes** tab, **Acceptance Notifications** | Who else is emailed. |
| Webhook | **Settings**, **Integrations** tab | Whether and where a webhook is sent. |

There is no setting to switch off the procurement order. Every accepted quote gets one.

![Settings page, Integrations tab, with the automatic push tick box in the Syncro Automation card outlined]({{ "/assets/images/screenshots/after-acceptance/what-happens-on-acceptance/01-automatic-push-setting.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*Automatic billing in Syncro stays off until you tick this box and save.*
{: .qo-shot }

![Quote builder with the Auto-push menu and the Order Tracker box outlined]({{ "/assets/images/screenshots/after-acceptance/what-happens-on-acceptance/02-per-quote-controls.png" | relative_url }}){: width="2720" height="1803" loading="lazy" }
*Each quote has its own Auto-push menu, 1, and Order Tracker box, 2.*
{: .qo-shot }

## What you see on the quote afterwards

- The status **Accepted**, and a banner explaining that the quote is sealed and that you use **Revise Quote** to make changes.
- **Push to Syncro** in the action bar. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).
- An **Acceptance Details** panel with who accepted and when, whether the client accepted on the page or a team member recorded it, and **What Was Accepted**: each line with **Included**, **Declined** or **Scope**.
- A "Quote accepted" entry in the quote's activity.

![Accepted quote in the quote builder with its Accepted status, the Push to Syncro button and the yellow sealed message numbered 1 to 3]({{ "/assets/images/screenshots/after-acceptance/what-happens-on-acceptance/03-accepted-quote.png" | relative_url }}){: width="2720" height="2059" loading="lazy" }
*An accepted quote is marked Accepted, 1, gains a Push to Syncro button, 2, and is sealed against changes, 3.*
{: .qo-shot }

![Acceptance Details panel on an accepted quote with the acceptance summary and the document integrity check numbered]({{ "/assets/images/screenshots/after-acceptance/what-happens-on-acceptance/04-acceptance-details.png" | relative_url }}){: width="2720" height="2643" loading="lazy" }
*Acceptance Details shows who accepted and when, 1, and proves the quote has not changed since, 2.*
{: .qo-shot }

## If a step fails

The quote's activity shows a "Post Acceptance Step Failed" entry. It does not say which step, and the step is not run again for you. Check each area:

| Check | Where |
|---|---|
| Procurement order exists | **Procurement** |
| Billing reached Syncro | **Syncro Push Log**, or the **Sync** column in **Procurement**. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}). |
| Tracker exists | The order's **Client Order Tracker** section. You can create it there. |
| Reseller paperwork was sent | **Acceptance Details** on the quote, where you can resend it. |

### When billing in Syncro fails
{% include beta.html since="1.22.58" %}

From version 1.22.58 a failed automatic push is emailed to your site's administration email address and shown on the procurement order and in the Syncro Push Log. QuoteOwl tries again by itself when Syncro certainly created nothing and the cause may pass, for example when Syncro could not be reached. Everything else waits for you. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

### When the follow-up work does not start or stops half-way
{% include beta.html since="1.22.59" %}

From version 1.22.59 QuoteOwl checks every few minutes for accepted quotes whose follow-up work never started or stopped part-way.

- **Accepted within the last 24 hours:** QuoteOwl starts the work again, once.
- **Accepted earlier, before you updated, or archived since:** QuoteOwl does not start the work, because you may already have handled the quote by hand.

You get an email at your site's administration email address, titled "Accepted quotes need your attention", when QuoteOwl did not start the work, when part of it failed the second time, or when it had stopped part-way. The email names each quote and what to check.

{: .important }
Read the Syncro line in the email before you bill anything by hand. If it says QuoteOwl will still send an invoice, do not bill that part yourself. If you prefer to bill it by hand, dismiss it in the **Syncro Push Log** first, so the client is not billed twice.

After you update you may get this email about older quotes. If you already handled a quote, there is nothing to do.

In earlier versions, including the stable release, nothing tells you. If an accepted quote has no procurement order after a few minutes, use the checks above.

## Related

- [The acceptance email]({{ "/docs/after-acceptance/acceptance-notifications/" | relative_url }})
- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [A procurement order]({{ "/docs/after-acceptance/procurement-order/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
- [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }})
- [Outgoing webhooks]({{ "/docs/integrations/webhooks/" | relative_url }})
