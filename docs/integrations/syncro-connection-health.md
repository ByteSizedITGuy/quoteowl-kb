---
title: Syncro connection health
parent: Integrations
nav_order: 6
group: syncro
description: Read the Syncro health indicators, understand what a paused connection stops, and reset it.
---

# Syncro connection health

QuoteOwl shows you whether its connection to Syncro is working, and it protects your site when Syncro stops answering. This page explains the indicators, what "paused after repeated failures" means, and how to reset it.

## The Syncro pill on the dashboard

The **System Health** row on the dashboard has a **Syncro** pill. Hover over it for details.

| Pill | Meaning |
|---|---|
| **Connected** | The last sync worked. |
| **Not configured** | No Syncro token has been entered. |
| **Error** | The last sync failed, or the stored token can no longer be read. The hover text says which. |
| **Disconnected** | A token is saved but no sync has completed yet. Run a sync. |
| **Not synced yet** | The same, from beta version 1.22.66. |
| **Sync overdue** | From beta version 1.22.66: the last good sync is more than a day old. Run a sync. |

![Dashboard with Syncro: Connected outlined in the System Health row]({{ "/assets/images/screenshots/integrations/syncro-connection-health/01-syncro-pill.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*The Syncro indicator in the System Health row shows the state of the connection.*
{: .qo-shot }

## When the connection is paused

After repeated failed requests to Syncro in a row, QuoteOwl stops sending requests for a short while. This keeps your site from slowing down while Syncro is unreachable.

When the pause ends QuoteOwl lets one request through as a test. If it works, everything resumes. If it fails, the pause starts again.

While the connection is paused:

| Affected | What you see |
|---|---|
| Billing accepted quotes in Syncro | The push fails with "Syncro circuit breaker is open — API calls are temporarily blocked." |
| Payment status checks | An order page shows "Circuit breaker open — Syncro API temporarily unavailable." The nightly check is skipped. |
| Linking an invoice, importing a customer or product, creating a customer | "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." |

The scheduled sync of products and customers is not paused by this.

WordPress also shows a notice: "QuoteOwl: Syncro API connection issues detected. Automatic polling paused." The notice stays until you dismiss it, even after the connection recovers.

{: .important }
A quote accepted while the connection is paused is still accepted, and its procurement order is still created. Only the Syncro billing step fails. Afterwards, check the **Sync** column in **Procurement** and the Syncro Push Log. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

### Quotes accepted during a pause
{% include beta.html since="1.22.58" %}

From version 1.22.58 an automatic push stopped by the pause is recorded, emailed to your site's administration email address and tried again by itself: after 5 minutes, then 30 minutes, 2 hours and 12 hours. It shows as **Pending Retry**. A push by hand is not tried again; click **Retry** when the pause is over.

In earlier versions, including the stable release, this works only with the single invoice strategy. With split billing a push stopped by the pause is not retried. From stable version 1.22.55 it leaves a **Failed** entry in the Syncro Push Log, marked as the one-time invoice. Before that it left no entry.

## Check the state

You need the QuoteOwl **Admin** role.

1. Go to **Settings** and open the **Integrations** tab.
2. Find **Circuit Breaker Status**.

![Integrations tab with the Circuit Breaker Status card showing Normal and 0 consecutive failures]({{ "/assets/images/screenshots/integrations/syncro-connection-health/02-circuit-breaker-status.png" | relative_url }}){: width="2720" height="1637" loading="lazy" }
*On the Integrations tab, 1, Normal, 2, means Syncro is answering. 3 counts failed calls in a row.*
{: .qo-shot }

| State | Meaning |
|---|---|
| **Normal** | Requests are going through. "Consecutive failures" shows how many requests in a row have failed. |
| **Open — Blocking requests** | Paused. "Cooldown ends at" shows when the test request will be allowed. The time is shown in UTC. |
| **Testing** | The pause has ended and QuoteOwl is waiting to try one request. |

**Recent State Changes** lists the last changes and what caused each one.

## Reset it

Wait if you can. The connection recovers by itself once Syncro answers again.

To resume at once, for example after you fixed the token:

1. In **Circuit Breaker Status**, click **Force Close Circuit**.
2. Confirm.

If the cause is not fixed, the connection pauses again after the next failures.

Validating and saving the Syncro connection again also ends a pause.

## Common causes

- Syncro is having an outage.
- The API token expired, or was deleted or replaced in Syncro. Enter a new one. See [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }}).
- Your web server cannot reach Syncro.

If you see "Nothing was sent to Syncro, because the saved Syncro subdomain is not valid", Syncro is not down. Enter the subdomain again under **Settings → Integrations**, validate and save.

## Related

- [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }})
- [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }})
- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
