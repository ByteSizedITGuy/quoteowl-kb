---
title: The Syncro push failed or shows an error
parent: Troubleshooting and FAQ
nav_order: 12
group: syncro
description: Find the reason an accepted quote did not reach Syncro, fix it, and push again without billing your client twice.
---

# The Syncro push failed or shows an error

## What you see

- An accepted quote has no invoice, estimate or ticket in Syncro.
- The Dashboard shows **sync errors** under **Procurement Actions Needed**, or the **Syncro** health badge reads **Error**.
- A procurement order shows a red box headed **Not pushed to Syncro** (from version 1.22.58), or a yellow banner beginning "Syncro sync error:" (earlier versions).
- Your site's administration email address received an email with a subject beginning "[QuoteOwl] Syncro auto-push failed".
- WordPress shows "QuoteOwl: Syncro API connection issues detected. Automatic polling paused."
- The **Push to Syncro** dialog shows an error.

## First: read the real reason

1. Open **Syncro Push Log** in the QuoteOwl menu. Only a QuoteOwl Admin has this menu item.
2. Find the quote. Use the filters for status, type (**Invoice**, **Estimate**, **Ticket**) and trigger (**Manual**, **Auto**).
3. Read the **Error** column. It holds the reason, including Syncro's own message when Syncro answered.

If the **Push to Syncro** dialog showed only a general error with no details, the push log still has the full reason. From stable version 1.22.55 the dialog shows it too.

### Statuses from version 1.22.58
{% include beta.html since="1.22.58" %}

| Status in the log | Meaning |
|---|---|
| **Success** | It is done. **Syncro ID** shows the record, if one was created. |
| **In Progress** | The push is running. |
| **Pending Retry** | Nothing was created. QuoteOwl will try again by itself. Hover to see when. |
| **Failed** | This push created nothing in Syncro. It waits for you. |
| **Check Syncro** | Syncro may have created it. Look there before you do anything else. |
| **Not Invoiced** | The estimate is in Syncro, but no invoice was made from it. **Retry** converts it. |
| **Dismissed** | Somebody dismissed it. QuoteOwl has no record of it in Syncro. |
| **Resolved** | It has been dealt with since. |

Choose **Needs attention** in the status filter to see only what waits for you.

### Statuses in earlier versions and the stable release

| Status in the log | Meaning |
|---|---|
| **Success** | The record was created. **Syncro ID** shows which one. |
| **Pending Retry** | QuoteOwl will try again by itself. Hover to see when. |
| **Failed** | It did not work and no retry is scheduled, or its result is not known. Read the **Error** column. It waits for you. |
| **Permanently Failed** | Every automatic retry was used up. |
| **Cancelled** | Someone stopped the retries for this quote, or (from stable version 1.22.55) the bill was already in Syncro. |

## Why it happens, and what to do

### Nothing was pushed at all

A push happens automatically only when **Automatically push to Syncro when a quote is accepted** is ticked under **Settings → Integrations → Syncro Automation**. Each quote can override that with the **Auto-push** selector at the top of the builder: **Auto-push: Default** follows the setting, **Auto-push: Skip** never pushes this quote, and **Auto-push: Force** pushes it even when the setting is off.

To push by hand, open the accepted quote, click **Push to Syncro**, choose **Invoice**, **Estimate** or **Ticket**, and confirm. The button is only on accepted quotes.

![Integrations tab in Settings with the automatic push box marked on the Syncro Automation card]({{ "/assets/images/screenshots/troubleshooting/syncro-push-failed/02-auto-push-switch.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*On the Integrations tab, 1, look at 2. With this box clear, nothing goes to Syncro until you push it yourself.*
{: .qo-shot }

### Syncro is not connected, or the key stopped working

| You see | What to do |
|---|---|
| A message beginning "Syncro is not connected" | Go to **Settings → Integrations → Syncro Connection**. Enter your **Syncro Subdomain** and **Syncro API Key**, click **Validate**, then **Save**. |
| "Syncro refused this token…" during **Validate**, or "The token is wrong or expired, or it does not have the permission for this" | The key has expired, was deleted or mistyped, or lacks a permission. Check it in Syncro under **Admin > API > API Tokens**. If you make a new one, enter it, **Validate** and **Save**. |
| "Nothing was sent to Syncro, because the saved Syncro subdomain is not valid…" | Enter the **Syncro Subdomain** again under **Settings → Integrations → Syncro Connection**, **Validate** and **Save**. |
| "Syncro credentials could not be decrypted" | The saved key can no longer be read. Enter it again. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |
| "Missing permission: …" during **Validate** | The key lacks the permission named in the message. Add it to the key in Syncro. |

{: .important }
**Validate** checks only that the key can **read** customers, contacts and products. A push also needs **Invoices - Create**, and the **Estimates** or **Tickets** permissions if you use those. If the push log shows that Syncro refused the request, compare the key with the list in [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).

### The connection is paused

After several failures in a row, QuoteOwl stops calling Syncro for a short while so that a Syncro outage cannot pile up failing requests on your site. While paused you see "Syncro circuit breaker is open — API calls are temporarily blocked." on a push, or "Syncro is temporarily unavailable after repeated failures. Try again in a few minutes." elsewhere.

1. Go to **Settings → Integrations → Circuit Breaker Status**.
2. **Normal** means calls are flowing. **Open — Blocking requests** means paused; **Cooldown ends at** shows when QuoteOwl will test the connection again. **Testing** means it is trying one request.
3. Find out why it failed: check Syncro's own status page, and check that your API key still works (**Validate** under **Syncro Connection**).
4. The pause ends by itself. To end it now, click **Force Close Circuit** and confirm. Do this only after fixing the cause, or it will simply pause again.

### The client is not linked to Syncro

"Client has no Syncro ID. Ensure the client has been synced from Syncro before pushing." The quote's client has no matching Syncro customer. Sync, or import the customer, then push again. See [Products or customers are missing or out of date after a sync]({{ "/docs/troubleshooting/products-or-customers-missing-after-sync/" | relative_url }}).

### A custom line is not tied to a Syncro product

A **Custom Item** has no catalog product, so Syncro has nothing to match it to. Choose what happens under **Settings → Integrations → Default Syncro Item**:

- Pick a **Default item**, and custom lines are billed against that Syncro product.
- Leave it at **None — push custom lines unmapped**, and custom lines are pushed with their name and price but no Syncro product.

Only products linked to Syncro can be chosen. If the panel warns that the saved default item no longer exists or "has no Syncro id", choose another.

### A reseller quote was refused

"Not pushed: the reseller has no buy price on …" Set a **Reseller discount** on the reseller's client record, or type a reseller price on the line, then retry. Reseller quotes are invoiced to the reseller and do not create a Syncro ticket.

### "Nothing to bill: the accepted quote has no billable lines."

Every line was either vendor-billed or declined by the client, so there is nothing to invoice.

## Retrying safely
{% include beta.html since="1.22.58" %}

QuoteOwl retries an automatic push by itself only when Syncro certainly created nothing and the cause may pass: up to four times, after 5 minutes, 30 minutes, 2 hours and 12 hours. For everything else:

1. Open the customer in Syncro. If the invoice is there and correct, do not retry. Link it to the procurement order. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).
2. If something incomplete is there, such as an empty invoice, delete it.
3. Fix the cause shown in the **Error** column.
4. Click **Retry** beside the part that is missing: on the procurement order, in the **Syncro Push Log**, or in **Push History** on the quote. A part that is already in Syncro is not billed again. You need the **Admin** role.
5. If the entry is marked **Check Syncro**, QuoteOwl warns "This may already be in Syncro". When you are sure it is not, type `push again` and click **Push anyway**.

**Retry All Failed** never touches entries marked **Check Syncro**.

If you dealt with the work in Syncro yourself and cannot link an invoice, click **Dismiss** on the row. It covers that one entry only.

### The number of errors went up after an update

From version 1.22.58 sync errors also include failed split billing pushes and failed tickets, old ones too. Retries scheduled by the earlier version do not continue. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

## Retrying in earlier versions and the stable release

This section is for version 1.22.57 and earlier.

{: .warning }
A retry does not repair the earlier attempt. It pushes again. If the failed attempt already created something in Syncro, a retry creates a second one, and your client could be billed twice. Always look at the customer in Syncro before you retry.

{: .important }
If an automatic push failed on your site before stable version 1.22.55 and somebody then pushed the quote by hand, look for a second invoice in Syncro. The automatic retry could bill the client again. From 1.22.55 QuoteOwl looks before each retry and sends nothing when the bill is already in Syncro.

Only the **Single invoice** strategy is repeated automatically, never split billing. QuoteOwl retries by itself only when it knows Syncro did not act, for example when the connection failed before anything was sent. Those show as **Pending Retry**. When Syncro answered with an error, QuoteOwl does not retry by itself, because Syncro may have created part of the record. That entry stays **Failed** until you decide.

1. Open the customer in Syncro. Look for an incomplete or empty invoice or estimate from the failed attempt and delete it.
2. Fix the cause shown in the **Error** column.
3. Retry from one of these places:
   - **Syncro Push Log**: click **Retry** on the row. This does not work for split billing rows. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).
   - The procurement order, when it shows the yellow banner: click **Retry Now**, then **Create new estimate & invoice**.
   - The quote: **Push to Syncro**. If a push of that type already succeeded, the dialog warns "Pushing again will create a duplicate."

QuoteOwl refuses a retry from the procurement order when an invoice is already linked to it: "This order already has a Syncro invoice linked." If you invoiced the work in Syncro by hand, do not retry. Link that invoice to the order instead. See [Payment status is not updating]({{ "/docs/troubleshooting/payment-status-not-updating/" | relative_url }}).

If a push stopped part-way, the entry says that its result is not known. QuoteOwl does not repeat it. Check in Syncro whether the bill exists. If it does not, push again. QuoteOwl may refuse a new push of that quote for up to 30 minutes.

To stop automatic retries for one quote, click **Cancel** on its row in the push log. That also sets the quote to **Auto-push: Skip**.

## What a push sends

- The push bills what the client **accepted**: the options, quantities and term they chose, at the prices they accepted.
- Optional items and options the client did not take are not sent.
- Vendor-billed lines are never sent.
- Deposit lines are not billed on an invoice or estimate.
- For a Time & Materials project, the phase fees are sent, not the scope lines.
- With **Split billing**, one-time and recurring charges go to separate Syncro invoices. With **Single invoice**, everything goes on one.

## Related

- [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
- [Products or customers are missing or out of date after a sync]({{ "/docs/troubleshooting/products-or-customers-missing-after-sync/" | relative_url }})
- [Payment status is not updating]({{ "/docs/troubleshooting/payment-status-not-updating/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
