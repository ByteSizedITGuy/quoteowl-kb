---
title: The quotes list
parent: Building and sending quotes
nav_order: 1
group: start
description: Find any quote, see where it stands, and act on it from the Quotes screen.
---

# The quotes list

The **Quotes** screen lists your quotes, shows where each one stands, and lets you copy a link, download a PDF, revise, archive or expire a quote without opening it.

Open it from **Quotes** in the QuoteOwl menu. The heading shows how many quotes match what you are looking at.

## Who sees which quotes

You see your own quotes. If your QuoteOwl user is allowed to view all quotes, you see everyone's, and the list gains a **Created By** column. Row actions that change a quote (revise, archive, expire) appear only on quotes you are allowed to edit.

## The three tabs

| Tab | What it holds |
|---|---|
| **Active** | Every quote that is neither accepted nor archived: drafts, quotes waiting for approval, sent, viewed and expired quotes. |
| **Accepted** | Quotes the client accepted. |
| **Archived** | Quotes you archived, whatever their status. |

## Filter and search

- **Status chips.** On **Active** the chips are **All**, **Draft**, **Pending**, **Sent** and **Viewed**. On **Archived** you also get **Accepted** and **Expired**. You can switch on more than one chip at a time; **All** clears them. **Active** has no **Expired** chip: expired quotes that are not archived show under **All**. The **Accepted** tab has no chips.
- **Issued.** Pick a start date, an end date or both to show quotes by their issue date. **Clear dates** removes the range.
- **Search.** Type part of the quote title or the client's name.

The list shows 25 quotes per page. Use **Previous** and **Next** under the table.

### Search by reseller name

{% include beta.html since="1.22.55" %}

Search also finds a quote by its reseller's name, and the search box reads **Search title, client or reseller…**.

## What each row shows

- **Title.** Click it to open the quote. Under the title are the quote number and the version (**v1**, **v2** and so on).
- **Badges beside the title.**
  - **Hot** (a flame): the client opened the quote three or more times in the last 48 hours.
  - A yellow dot: the client opened it once or twice in the last 48 hours.
  - A padlock: the quote is password protected.
  - An eye with two numbers, such as **2/5**: views used out of the view limit. The first number can be higher than the second on an accepted quote. See [After the quote is accepted]({{ "/docs/quotes/password-and-view-limits/" | relative_url }}).
  - A number: how many follow-up reminders have gone out.
- **Client.**
- **Status.** Draft, Pending, Sent, Viewed, Accepted or Expired. When the client has opened the quote, the status shows the number of views; hover over it to see when each view happened. If you tagged an outcome (Won, Lost, No Decision) it appears here too. A finished quote that is not yet archived is marked **Archivable**. Nothing is archived automatically.
- **Total.** The monthly total plus the one-time total.
- **Issued.** The date on the client's copy. If you set the issue date back, the row is marked and the tooltip shows the day the quote was actually created.
- **Updated.**

## Versions of the same quote

When a quote has been revised, the list shows one row for the whole chain: the newest version that matches the tab and filters you are on. A caret at the start of the row opens the other versions underneath (**Show 2 earlier versions**, for example). Each version keeps its own quote number. See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).

### After a newer version is accepted

{% include beta.html since="1.22.55" %}

Once a newer version is accepted, the earlier versions leave the **Active** tab. Find them behind the accepted version's caret on the **Accepted** tab.

## Row actions

The icons at the end of a row depend on the quote's status. Hover over an icon to see its name.

| Action | When it shows | What it does |
|---|---|---|
| **Copy client link** | Sent, Viewed, Accepted | Copies the client's link to your clipboard. |
| **Download PDF** | Sent, Viewed, Accepted | Opens the PDF of the quote in a new tab. |
| **Revise quote — creates a new version** | Sent, Viewed, Expired | Creates the next version as a draft and opens it. |
| **Archive quote** | Any quote on Active or Accepted | Moves the quote to the **Archived** tab. |
| **Expire** | Sent, Viewed | Asks **Expire this quote?** and, when you confirm, closes the quote: the client can no longer view or accept it. |
| **Restore** | Archived tab | Returns the quote to the active list. |
| **Restore & Revise** | Archived tab; Sent, Viewed or Expired quotes | Restores the quote and starts a new version in one step. |

## Archive or restore several quotes at once

1. Tick the checkbox on each quote, or the checkbox in the table header to select the whole page.
2. Click **Archive Selected** (or **Restore Selected** on the **Archived** tab).
3. Confirm.

**Clear** removes the selection without changing anything.

{: .warning }
An archived quote can no longer be opened by the client. Its link shows a "not found" page until you restore the quote. See [Archive and restore quotes]({{ "/docs/quotes/archive-and-restore/" | relative_url }}).

## Starting a quote from here

**Create Quote** starts an ordinary quote. **Create Reseller Quote** starts a quote you are writing on a reseller's behalf. See [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }}) and [Reseller quotes]({{ "/docs/quotes/reseller-quotes/" | relative_url }}).

## Related

- [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }})
- [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})
- [Outcomes: won, lost, no decision]({{ "/docs/quotes/outcomes/" | relative_url }})
