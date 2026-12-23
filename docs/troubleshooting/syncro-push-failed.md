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
- A procurement order shows a yellow banner beginning "Syncro sync error:".
- WordPress shows "QuoteOwl: Syncro API connection issues detected. Automatic polling paused."
- The **Push to Syncro** dialog shows an error.

## First: read the real reason

1. Open **Syncro Push Log** in the QuoteOwl menu. Only a QuoteOwl Admin has this menu item.
2. Find the quote. Use the filters for status, type (**Invoice**, **Estimate**, **Ticket**) and trigger (**Manual**, **Auto**).
3. Read the **Error** column. It holds the reason, including Syncro's own message when Syncro answered.

If the **Push to Syncro** dialog showed only a general error with no details, the push log still has the full reason.

| Status in the log | Meaning |
|---|---|
| **Success** | The record was created. **Syncro ID** shows which one. |
| **Pending Retry** | QuoteOwl will try again by itself. Hover to see when. |
| **Failed** | It did not work and no retry is scheduled. It waits for you. |
| **Permanently Failed** | Every automatic retry was used up. |
| **Cancelled** | Someone stopped the retries for this quote. |

## Why it happens, and what to do

### Nothing was pushed at all

A push happens automatically only when **Automatically push to Syncro when a quote is accepted** is ticked under **Settings → Integrations → Syncro Automation**. Each quote can override that with the **Auto-push** selector at the top of the builder: **Auto-push: Default** follows the setting, **Auto-push: Skip** never pushes this quote, and **Auto-push: Force** pushes it even when the setting is off.

To push by hand, open the accepted quote, click **Push to Syncro**, choose **Invoice**, **Estimate** or **Ticket**, and confirm. The button is only on accepted quotes.

### Syncro is not connected, or the key stopped working

| You see | What to do |
|---|---|
| A message beginning "Syncro is not connected" | Go to **Settings → Integrations → Syncro Connection**. Enter your **Syncro Subdomain** and **Syncro API Key**, click **Validate**, then **Save**. |
| "Invalid API key. Please verify your Syncro API key is correct." | The key was revoked, replaced or mistyped. Create or copy a key in Syncro, enter it, **Validate** and **Save**. |
| "Syncro credentials could not be decrypted" | The saved key can no longer be read. Enter it again. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |
| "Missing permission: …" during **Validate** | The key lacks read access to something QuoteOwl needs. Edit the key in Syncro and enable it. |

{: .important }
**Validate** checks that the key can **read** customers, contacts and products. A push also needs the key to be allowed to **create** invoices, estimates and tickets, and to create customers if you add clients from QuoteOwl. If the push log shows a "Syncro API error" in which Syncro says the request is not authorised, edit the key in Syncro and allow those actions.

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

{: .warning }
A retry does not repair the earlier attempt. It pushes again. If the failed attempt already created something in Syncro, a retry creates a second one, and your client could be billed twice. Always look at the customer in Syncro before you retry.

QuoteOwl retries by itself only when it knows Syncro did not act, for example when the connection failed before anything was sent. Those show as **Pending Retry**. When Syncro answered with an error, QuoteOwl does not retry by itself, because Syncro may have created part of the record. That entry stays **Failed** until you decide.

1. Open the customer in Syncro. Look for an incomplete or empty invoice or estimate from the failed attempt and delete it.
2. Fix the cause shown in the **Error** column.
3. Retry from one of these places:
   - **Syncro Push Log**: click **Retry** on the row, or **Retry All Failed**.
   - The procurement order: click **Retry Now** in the yellow banner, then **Create new estimate & invoice**.
   - The quote: **Push to Syncro**. If a push of that type already succeeded, the dialog warns "Pushing again will create a duplicate."

QuoteOwl refuses a retry from the procurement order when an invoice is already linked to it: "This order already has a Syncro invoice linked." If you invoiced the work in Syncro by hand, do not retry. Link that invoice to the order instead. See [Payment status is not updating]({{ "/docs/troubleshooting/payment-status-not-updating/" | relative_url }}).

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
