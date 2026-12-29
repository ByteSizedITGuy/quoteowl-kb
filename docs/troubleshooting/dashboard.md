---
title: "The Dashboard: widgets and health indicators"
parent: Troubleshooting and FAQ
nav_order: 21
group: reports
description: Read every part of the QuoteOwl Dashboard and know what each health status means and what to do about it.
---

# The Dashboard: widgets and health indicators

The **Dashboard** is the first screen you see when you open QuoteOwl. It tells you whether anything needs your attention, shows a few headline figures, and lists your most recent quotes. This article explains each part from top to bottom.

{: .note }
Several parts of the Dashboard are for QuoteOwl Admins only. If your role is Manager or Rep, those parts may be empty or show a "failed to load" message in their place. That message is about your permissions. It does not mean something is broken. See [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }}).

![Whole QuoteOwl Dashboard with the New Quote button, procurement, System Health, figures, Recent Quotes and Recently Accepted numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard/01-dashboard-overview.png" | relative_url }}){: width="2720" height="2880" loading="lazy" }
*1 starts a quote, 2 is procurement, 3 System Health, 4 the figures row, 5 Recent Quotes and 6 Recently Accepted.*
{: .qo-shot }

## The + New Quote button

**+ New Quote** at the top right opens a new, empty quote.

## Records removed from Syncro

This yellow box appears only when products or clients that QuoteOwl synced earlier no longer exist in Syncro. It reads, for example, "2 products and 1 client removed from Syncro. Review and take action."

1. Click **Review** to see the list under **Orphaned Products** and **Orphaned Clients**.
2. For each record, click **Archive** to keep it in QuoteOwl but out of your pickers, or **Delete** to remove it.

Look in Syncro before you archive or delete: before beta version 1.22.66 the box could also list records that are still there.

Only QuoteOwl Admins see this box. See [Products or customers are missing or out of date after a sync]({{ "/docs/troubleshooting/products-or-customers-missing-after-sync/" | relative_url }}).

## Procurement

This box summarises the open procurement orders. It is for users who can manage procurement.

- **Procurement: All clear** means nothing needs attention.
- **Procurement Actions Needed** shows a count and up to three lines. Click the box to open the **Procurement** list.

| Line | What is counted |
|---|---|
| **items need tracking** | Items from an outside vendor that have no tracking number and were added more than three days ago. |
| **items overdue** | Items whose latest estimated delivery date has passed and that have no actual delivery date. |
| **sync errors** | Quotes whose most recent Syncro estimate or invoice push failed and has not succeeded since. |

Items that have arrived or been cancelled, and items on finished orders, are not counted in the first two lines. A failed push stops counting once its order is finished and has an invoice linked or a payment status set by hand.

Users who cannot manage procurement see "Failed to load procurement summary" here.

![QuoteOwl Dashboard with the Procurement Actions Needed box and its overdue item numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard/03-procurement-box.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*The Procurement box, 1, counts what needs attention. 2 tells you what it is, here one overdue item.*
{: .qo-shot }

### What counts as a sync error
{% include beta.html since="1.22.58" %}

From version 1.22.58 **sync errors** counts every quote with something that was not pushed to Syncro, or may not have been: split billing, a single invoice, an estimate or a ticket. The number may rise after the update, because older failures are now counted too. A failure stops counting once that part is pushed, its invoice is linked, its payment is recorded by hand or its entry is dismissed.

Under the box, **See the sync errors in the Syncro Push Log** opens the log. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

### Archived orders

{% include beta.html since="1.22.56" %}

On the beta channel you can archive procurement orders. Items on an archived order are not counted in the first two lines.

## First quote timer

A small line shows when QuoteOwl was activated. Before your first quote it reads "No quotes yet — create your first!". After your first quote it reads "First quote created in" followed by how long that took. It is information only. Only QuoteOwl Admins see it.

## System Health

The **System Health** row has four badges. Hover over a badge to read the detail behind it. Click the round arrow at the end of the row to check again. Only QuoteOwl Admins can load this row; other roles see **Health check failed**.

![Dashboard with the four System Health indicators and the refresh button numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard/04-system-health-badges.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*1 is Syncro, 2 your site, 3 email and 4 how mail is sent. Point at one for more detail, or click 5 to refresh.*
{: .qo-shot }

### Syncro

| Badge | What it means | What to do |
|---|---|---|
| **Syncro: Connected** | The last sync with Syncro worked. The detail shows how many products and clients are synced. | Nothing. |
| **Syncro: Not configured** | No Syncro API key has been saved. | Connect Syncro under **Settings → Integrations**, or ignore this if you do not use Syncro. |
| **Syncro: Error** | The last sync failed, or the saved API key can no longer be read. A number of fails in brackets shows how many syncs in a row have failed. | Hover to read the reason. See [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }}) and [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |
| **Syncro: Disconnected** | A key is saved but no sync has reported success yet, or the state is unknown. | Run a sync from the **Customer & Product Sync** box at the bottom of the Dashboard. |

### Env (environment)

| Badge | What it means | What to do |
|---|---|---|
| **Env: Compatible** | Your server meets QuoteOwl's requirements. | Nothing. |
| **Env: Incompatible** | One of the checks failed. QuoteOwl checks the PHP version (8.2 or higher), the database version (MySQL 8.0 or higher, or MariaDB 10.5 or higher), that the site is a single WordPress site and not a Multisite network, that the PHP features it needs are loaded, and that it can read its own plugin folder. | Ask your hosting provider to fix the item that failed. See [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }}). |

### Email

This badge reports the last time QuoteOwl handed an email to WordPress. It does not prove that the email reached anyone.

| Badge | What it means |
|---|---|
| **Email: Operational** | WordPress accepted the last email QuoteOwl sent. |
| **Email: Failed** | WordPress reported an error on the last email. |
| **Email: Not yet used** | QuoteOwl has not sent an email yet. |

### Mail transport

This badge reports how your site most likely sends email. It is a different question from the **Email** badge.

| Badge | What it means | What to do |
|---|---|---|
| **Mail transport: Mail plugin active** | Something on your site has taken over WordPress email delivery. Usually that is an SMTP or mail-service plugin. | Send a test email to confirm it arrives. |
| **Mail transport: PHP mail() likely** | Nothing was found taking over delivery, so WordPress is probably sending straight from the web server. Email sent this way often lands in spam. | Set up a mail plugin. If you relay mail at the server level instead, this badge still shows; that is fine. |
| **Mail transport: Unknown** | QuoteOwl could not tell. | Treat delivery as unverified and send a test email. |

{: .important }
No badge on this row can confirm that an email arrived. QuoteOwl cannot check your domain's mail records or what the receiving mail server did. The only proof is a real test message in a real inbox. See [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }}).

### Security plugin warnings

If QuoteOwl detects Wordfence, iThemes Security (Solid Security), All In One WP Security or Sucuri Security, a yellow line under the badges names the plugin and says which of its settings to check. These plugins can block the requests the QuoteOwl screens make to your own site. If QuoteOwl screens load slowly, show errors, or will not save, follow the advice on that line. See [The QuoteOwl screen is blank or will not load]({{ "/docs/troubleshooting/admin-screen-blank-after-update/" | relative_url }}).

## The figures row

Six tiles show counts such as **Quotes Sent**, **Win Rate** and **Hot Leads**. Each one is defined in [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }}).

## Recent Quotes

The five most recently changed quotes that are not accepted, with the client, status and total (monthly plus one-time). Drafts and expired quotes are included; accepted and archived quotes are left out. You only see quotes you are allowed to view. **View All Quotes** opens the full list.

## Recently Accepted

The five accepted quotes you are allowed to view that changed most recently. **View All Accepted** opens the **Accepted** tab of the Quotes list.

![Dashboard with the Recent Quotes and Recently Accepted cards and their View All links numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard/05-recent-quotes.png" | relative_url }}){: width="2720" height="2095" loading="lazy" }
*Open a quote from either list, or see them all with View All Quotes, 1, and View All Accepted, 2.*
{: .qo-shot }

## Customer & Product Sync

This box shows the state of the sync with Syncro. Only QuoteOwl Admins can use it.

| Badge | What it means |
|---|---|
| **Connected** | The last sync worked. |
| **Running** | A sync is in progress. |
| **Never synced** | Syncro is connected but no sync has run yet. |
| **Failed** | The last sync failed. |
| **Not connected** | Syncro is not connected. The box links to **Settings → Integrations**. |

From beta version 1.22.66 the badge reads **Overdue** when the last good sync is more than a day old, and the box says what to do.

Below the badge you see **Last sync** (from 1.22.66 **Last good sync**), **Next scheduled**, the number of **Products** and **Clients**, and **Consecutive failures** when there are any. Click **Sync customers & products now** to run a sync straight away.

![Dashboard with the Customer & Product Sync box showing its badge, sync times and button numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard/06-customer-product-sync.png" | relative_url }}){: width="2720" height="1718" loading="lazy" }
*1 is the connection, 2 the last finished sync and 3 the next one due. Click 4 to start one now.*
{: .qo-shot }

## The Getting Started banner

Until you finish setup, a banner at the top of every QuoteOwl screen reads "Welcome to QuoteOwl — finish setup with our Getting Started guide." Click **View Getting Started** to open the checklist on the **FAQ & Setup** screen. When every task is done the banner turns green for a few days and then goes away. Only QuoteOwl Admins see it.

## Related

- [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }})
- [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }})
- [Exports, outcomes and template figures]({{ "/docs/troubleshooting/exports/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
