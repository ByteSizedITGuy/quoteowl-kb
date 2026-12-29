---
title: Archive and restore quotes
parent: Building and sending quotes
nav_order: 36
group: after
description: Move finished or abandoned quotes out of the way, understand what archiving does to the client's link, and bring a quote back.
---

# Archive and restore quotes

Archiving moves a quote to the **Archived** tab so your active list shows only what you are working on. It also withdraws the quote from the client: an archived quote's link no longer opens.

Nothing is archived automatically. A quote stays where it is until you archive it.

## What archiving does

- The quote moves to the **Archived** tab. Its status (Draft, Sent, Accepted and so on) is kept.
- **The client's link shows a "not found" page.** This includes accepted quotes.
- The review link stops working too.
- The quote cannot be accepted, and it can no longer be opened for signing from its link. A client who already has the Zoho Sign form open can still finish it.
- The client's order tracker link, if there is one, is hidden.

{: .warning }
Think before archiving an **accepted** quote. The client loses access to the page that records what they agreed to. If you only want it off your active list, it is already on the **Accepted** tab.

![Page titled Proposal Unavailable, saying the proposal is no longer available and to contact the company]({{ "/assets/images/screenshots/quotes/archive-and-restore/04-client-not-found.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
*Clients who open the link of an archived quote see this page.*
{: .qo-shot }

### An archived quote that was marked Expired

{% include beta.html since="1.22.56" %}

An archived quote whose status is **Expired** also shows the "not found" page. Without this change, the client sees the expiry notice for such a quote.

## Which quotes to archive

On the **Active** and **Accepted** tabs, a quote that is finished (accepted or expired) is marked **Archivable** in its status column. That is a hint, not a rule. You can archive any quote, including a draft you have abandoned.

## Archive one quote

1. On the **Quotes** list, find the quote on the **Active** or **Accepted** tab.
2. Click the **Archive quote** icon at the end of the row.

![Quotes list with an Archivable hint on an expired quote and the archive icon marked]({{ "/assets/images/screenshots/quotes/archive-and-restore/01-archive-one-quote.png" | relative_url }}){: width="2720" height="1785" loading="lazy" }
*1 is only a hint that the quote can be archived. 2 archives it at once.*
{: .qo-shot }

The quote moves to the **Archived** tab.

## Archive several quotes

1. Tick the checkbox on each quote, or the header checkbox for the whole page.
2. Click **Archive Selected**.
3. Confirm **Archive quotes**. The dialog reminds you: "Archived quotes move to the Archived tab and are no longer viewable by clients."

![Quotes list with two quotes ticked and the Archive quotes window open]({{ "/assets/images/screenshots/quotes/archive-and-restore/02-archive-several.png" | relative_url }}){: width="2720" height="1937" loading="lazy" }
*1 tick the quotes and click Archive Selected, then 2 confirm.*
{: .qo-shot }

## Find an archived quote

Open the **Archived** tab. Filter by status with the chips (**Draft**, **Pending**, **Sent**, **Viewed**, **Accepted**, **Expired**), by issue date, or search by title or client.

## Restore a quote

- **One quote:** on the **Archived** tab, click **Restore** on its row. You see "Quote restored to the active list."
- **Several:** tick them, click **Restore Selected** and confirm.
- **Restore and start a new version in one step:** click **Restore & Revise** on a quote that was Sent, Viewed or Expired.

Restoring puts the quote back as it was. If nothing else is closing it (it has not expired and has not been replaced by a later version), the client's link works again.

For what restoring does to the client's order tracker link, see [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

![Archived tab with status filters, two archived quotes, their restore icon and the Restore & Revise button]({{ "/assets/images/screenshots/quotes/archive-and-restore/03-archived-tab-restore.png" | relative_url }}){: width="2720" height="1592" loading="lazy" }
*1 opens the archive, 2 filters it by status, 3 restores one quote, 4 restores it and starts a new version, 5 restores every ticked quote.*
{: .qo-shot }

## Archiving and follow-ups

- No follow-up reminders are sent for an archived quote.
- **Send Email to Client** is refused for an archived quote, with a message telling you to restore it first.

## Archive, expire or delete?

| | Client's link | Where the quote goes | Use it when |
|---|---|---|---|
| **Archive** | "Not found" | **Archived** tab | The quote is finished or abandoned and you want it out of the way. |
| **Expire** | An expiry notice with no prices | Stays on **Active**, status **Expired** | The offer has lapsed and you want the client told so. |

QuoteOwl has no delete for quotes. Archive the ones you no longer need.

## Related

- [The quotes list]({{ "/docs/quotes/quotes-list/" | relative_url }})
- [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})
- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
