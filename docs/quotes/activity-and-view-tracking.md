---
title: Activity and view tracking
parent: Building and sending quotes
nav_order: 31
group: after
description: See when a client opened a quote, what else happened to it, and how to stop a view that was not the client's from counting.
---

# Activity and view tracking

QuoteOwl records what happens to a quote after it is finalized: emails sent, each time the link is opened, downloads, and acceptance. Use it to time your follow-up call, and to tell a client who has read the quote three times from one who has not opened it.

## Where to look

### On the Quotes list

- The **status** changes from **Sent** to **Viewed** the first time the client opens the quote. A number on the status shows how many views there have been.
- **Hover over the status** to see when each view happened and the address it came from.
- A **Hot** badge means three or more views in the last 48 hours. A yellow dot means one or two.

### In the quote builder

Open the quote and scroll to **Activity** at the bottom. It appears once the quote is no longer a draft. The newest entries are at the top, each with how long ago it happened.

| Entry | Meaning |
|---|---|
| **Email sent to client** | The quote email was sent, and to which address. |
| **Quote viewed** | The client link was opened. |
| **Quote viewed — untracked** | A view you have marked as not the client's. |
| **Viewed by (name) (staff)** | Someone on your team opened the client link while signed in. Not counted as a client view. |
| **Review link opened — not tracked** | The review link was opened. Never counted as a client view. |
| **Quote accepted** | The client accepted. |

### Attachment downloads

{% include beta.html since="1.22.54" %}

When the client downloads a file attached to the quote, the list shows **Client downloaded (file name)**. Downloads through the review link and by your own team are listed separately and marked as such.

### Long histories

{% include beta.html since="1.22.55" %}

When a quote has a long history, click **Show earlier activity** at the foot of the list to load more. If loading fails, the entries already shown stay and the button reads **Try again**.

## What counts as a view

A view is counted when the **client link** is opened by someone who is not signed in to your site as a QuoteOwl user. Counted views:

- change the status to **Viewed**,
- count toward the quote's view limit, if it has one,
- feed the **Hot** and warm badges, and
- start the "viewed, not accepted" timing for follow-up reminders.

These are **not** counted as client views: your **Preview**, the **review link**, and the client link opened by a signed-in member of your team.

## Untrack a view that was not the client's

Sometimes a counted view was not really the client: you opened the link in a private window to check it, or a colleague clicked it from a forwarded email.

1. In **Activity**, find the **Quote viewed** entry.
2. Click **Untrack**.

The entry becomes **Quote viewed — untracked**, with who untracked it and when. It no longer counts toward the view count or the view limit. If no tracked views remain, the quote goes back to **Sent** ("No tracked views remain, so the quote is back to Sent.").

Changed your mind? Click **Re-track** on the same entry. The quote is marked **Viewed** again.

{: .tip }
To read a finalized quote without creating a view in the first place, use the review link. See [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }}).

## Reading the signals

- **Sent, no views after a few days.** The email may not have arrived, or may be in spam. Call, or copy the client link into a message of your own.
- **Viewed once.** They have read it. A reminder or a call is reasonable.
- **Hot.** Several views in two days usually means the quote is being discussed or shown to someone else. This is the time to call.
- **Views from several addresses.** The link has probably been forwarded to other decision makers.

A view tells you the link was opened, not who opened it or how carefully it was read.

## Other history on a quote

- **Version History** lists the quote's versions and lets you compare two. See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).
- On an accepted quote, the builder also shows the acceptance details. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).
- Follow-up reminder history is under **Follow-up Reminders**. See [Follow-up reminders]({{ "/docs/quotes/follow-up-reminders/" | relative_url }}).

## Related

- [The quotes list]({{ "/docs/quotes/quotes-list/" | relative_url }})
- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }})
