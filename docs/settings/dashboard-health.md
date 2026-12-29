---
title: Dashboard health indicators
parent: Settings and administration
nav_order: 17
group: site
description: Read the System Health row and the other status panels on the QuoteOwl dashboard, and know what to do about each state.
---

# Dashboard health indicators

The QuoteOwl **Dashboard** tells you at a glance whether the things QuoteOwl depends on are working: Syncro, your server, and email. This article explains each indicator and what to do when one is not green.

![QuoteOwl Dashboard with the procurement box, health row, sales figures and quote lists numbered]({{ "/assets/images/screenshots/settings/dashboard-health/01-dashboard-overview.png" | relative_url }}){: width="2720" height="2880" loading="lazy" }
*The Dashboard shows procurement, 1, system health, 2, and your sales figures, 3. Recent and accepted quotes, 4, are at the bottom.*
{: .qo-shot }

## The System Health row

Near the top of the **Dashboard** is a row headed **System Health** with four indicators. Hover over an indicator for more detail. Click the refresh button at the end of the row to check again.

The row is for Admins. A Manager or Rep sees **Health check failed** in its place, because only an Admin may read this information.

![Dashboard with the four System Health indicators and the refresh button numbered]({{ "/assets/images/screenshots/settings/dashboard-health/01-system-health-row.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*1 is Syncro, 2 your site, 3 email and 4 how mail is sent. Point at one for more detail, or click 5 to refresh.*
{: .qo-shot }

### Syncro

| It says | Meaning | What to do |
|---|---|---|
| **Connected** | The most recent sync from Syncro succeeded. | Nothing. |
| **Not configured** | No Syncro connection has been set up. | [Connect Syncro]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}). |
| **Error** | The last sync failed, or the saved API key can no longer be read. Hover to see which. A count such as **(2 fails)** shows how many syncs failed in a row. | For a failed sync, check that Syncro is up and that your API key is still valid, then sync again. For a key that cannot be read, enter the Syncro connection again under **Settings → Integrations**. |
| **Disconnected** | A key is saved, but QuoteOwl has no successful sync on record, for example because no sync has run yet. | Run a sync from the **Customer & Product Sync** panel and read the result. |

#### New states on the beta channel

{% include beta.html since="1.22.66" %}

| It says | Meaning | What to do |
|---|---|---|
| **Sync overdue** | The last good sync is more than a day old. New customers and prices from Syncro may be missing. | Click **Sync customers & products now**. If it comes back, ask your web host whether WordPress scheduled tasks run on your site. |
| **Not synced yet** | Syncro is connected, but no sync has finished yet. | Click **Sync customers & products now**. |

### Env

**Compatible** means your server still meets QuoteOwl's [requirements]({{ "/docs/getting-started/requirements/" | relative_url }}). **Incompatible** means something changed on the server, for example the PHP version. Hover for the reason and contact your host.

### Email

The result of the most recent email QuoteOwl tried to send.

| It says | Meaning |
|---|---|
| **Operational** | The last email was handed to your mail system without an error. |
| **Failed** | The last email was refused by your mail system. |
| **Not yet used** | QuoteOwl has not sent an email yet. |

**Operational** does not prove that the email arrived. See [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

### Mail transport

How email leaves your site.

| It says | Meaning |
|---|---|
| **Mail plugin active** | A mail plugin, or something like it, has taken over delivery. |
| **PHP mail() likely** | Nothing has taken over delivery, so mail is probably sent straight from the web server and is likely to be treated as spam. |
| **Unknown** | QuoteOwl could not tell. |

Send a [test email]({{ "/docs/settings/notifications/" | relative_url }}) to be sure.

### "Health check failed"

If you are an Admin and the row shows **Health check failed**, QuoteOwl could not load the indicators at all. Reload the page. If it keeps happening, a security plugin or a cache may be blocking QuoteOwl's own requests; see [Caching, CDN and security plugins]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }}).

## Security plugin notices

When QuoteOwl detects a security plugin that is known to interfere with it, a line appears under the System Health row with the plugin's name and the change to make in that plugin. Follow it once and reload.

## Removed from Syncro

A notice such as **2 products and 1 client removed from Syncro. Review and take action.** means records QuoteOwl synced earlier no longer exist in Syncro.

1. Click **Review** to list the **Orphaned Products** and **Orphaned Clients**.
2. For each one, click **Archive** to keep it out of new quotes while keeping its history, or **Delete** to remove it.

{: .tip }
Prefer **Archive**. Old quotes still refer to these records. Look in Syncro first: before beta version 1.22.66 the notice could also list records that are still there. See [Records removed from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }}#records-removed-from-syncro).

## Procurement Actions Needed

For Admins. When something is waiting it lists items that need tracking details, items that are overdue, and orders whose push to Syncro failed; click the panel to open **Procurement**. When nothing is waiting it reads **Procurement: All clear**. A Manager or Rep sees an error here instead, because they cannot open procurement. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

### Sync errors
{% include beta.html since="1.22.58" %}

From version 1.22.58 the count also includes failed split billing pushes and failed tickets, so it may rise after you update. **See the sync errors in the Syncro Push Log**, under the panel, opens the log.

## Sales figures

Six tiles summarise your quoting: **Quotes Sent**, **Quotes Viewed**, **Quotes Accepted**, **Win Rate** (accepted, out of accepted plus expired), **Avg Time to Accept** and **Hot Leads** with the value of that pipeline.

The figures are available to Admins and Managers. A Manager without the **View All Quotes** permission sees figures for their own quotes. A Rep sees an error message in place of the tiles.

**Quotes Sent** shows this month's count, with the all-time count beneath it.

![Dashboard with the six sales tiles and the two quote lists numbered]({{ "/assets/images/screenshots/settings/dashboard-health/03-sales-and-recent.png" | relative_url }}){: width="2720" height="2916" loading="lazy" }
*Six tiles, 1, sum up your quoting. Below them are your recent quotes, 2, and recently accepted quotes, 3.*
{: .qo-shot }

## Recent Quotes and Recently Accepted

Two lists of your latest quotes, each with a link to the full **Quotes** list.

## Customer & Product Sync

At the bottom of the Dashboard, this panel shows the state of the sync from Syncro:

| Badge | Meaning |
|---|---|
| **Connected** | Syncing normally. |
| **Never synced** | Connected, but no sync has run yet. Click **Sync customers & products now**. |
| **Failed** | The last sync failed. The panel shows the reason and the number of **Consecutive failures**. |
| **Not connected** | Syncro is not connected. |

From beta version 1.22.66 the panel shows **Overdue** when the last good sync is more than a day old, with what to do.

It also shows **Last sync** (from 1.22.66 **Last good sync**), **Next scheduled**, and the number of **Products** and **Clients**. The panel's figures and its sync button work for Admins only.

![Customer & Product Sync panel on the Dashboard with the status, times and sync button numbered]({{ "/assets/images/screenshots/settings/dashboard-health/04-sync-panel.png" | relative_url }}){: width="2720" height="1718" loading="lazy" }
*1 shows Syncro is connected, 2 when the last sync finished and 3 when the next one is due. Click 4 to sync now.*
{: .qo-shot }

## When calls to Syncro are paused

If Syncro fails several times in a row, QuoteOwl stops calling it for a while, so that a Syncro outage does not slow your site down or pile up failed requests. It then tries one request, and goes back to normal if that works.

See the state under **Settings → Integrations → Circuit Breaker Status**:

| State | Meaning |
|---|---|
| **Normal** | Calls to Syncro are going through. |
| **Open — Blocking requests** | Calls are paused. The card shows when the pause ends. |
| **Testing** | The pause is over and QuoteOwl is trying one request. |

**Recent State Changes** lists what happened and why.

To end a pause early, for example after you have replaced an expired API key, click **Force Close Circuit** and confirm. Do this only once you have fixed the cause; otherwise the pause simply starts again.

![Circuit Breaker Status card on the Integrations tab with the Normal state outlined]({{ "/assets/images/screenshots/settings/dashboard-health/05-circuit-breaker.png" | relative_url }}){: width="2720" height="1637" loading="lazy" }
*This line shows whether calls to Syncro are running. Normal means they are.*
{: .qo-shot }

### Pushes that failed during a pause
{% include beta.html since="1.22.58" %}

From version 1.22.58 an automatic push that was stopped by the pause is retried by itself later, up to four times. In earlier versions, including the stable release, that happens only with the single invoice strategy. With split billing nothing is retried, so check **Procurement** afterwards. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

## Notices in the WordPress admin

QuoteOwl also uses ordinary WordPress admin notices for things that need an Admin's attention, for example when saved credentials can no longer be read or when a database update did not complete. Read the notice; it names what to do. See [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }}) and [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }}).

## Related

- [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})
- [Sending a bug report]({{ "/docs/settings/bug-report/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
