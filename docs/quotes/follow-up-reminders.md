---
title: Follow-up reminders
parent: Building and sending quotes
nav_order: 30
group: send
description: Have QuoteOwl email the client a reminder while a quote is open, and choose per quote whether and which reminders go out.
---

# Follow-up reminders

QuoteOwl can email the client a reminder when a quote has been sent but not accepted. Reminders are **off for every quote until you switch them on for that quote**, so no client is chased by surprise.

There are two levels of control:

- **Site settings** decide whether reminders run at all, how long to wait and what the email says. An administrator sets these.
- **Each quote** decides whether it gets reminders, and which ones.

## Switch reminders on for a quote

1. Open the quote and scroll to **Follow-up Reminders**, below the main form. The quote must have been saved once.
2. Tick **Send follow-up reminders for this quote**.
3. Under **Which reminders to send**, leave **1st reminder**, **2nd reminder** and **3rd reminder** ticked, or untick any you do not want.

![Follow-up Reminders panel below a finalized quote with reminders on and three reminder boxes ticked]({{ "/assets/images/screenshots/quotes/follow-up-reminders/01-reminders-on-a-quote.png" | relative_url }}){: width="2720" height="2521" loading="lazy" }
*1 turns reminders on for this quote, 2 chooses which ones to send.*
{: .qo-shot }

The setting saves straight away; there is no Save button to press.

You can change these at any time, **including after the quote has been sent**. This is deliberate: the moment you most need to silence a reminder is after the client has phoned you.

{: .tip }
Had a call with the client after the first reminder? Untick **2nd reminder**. Turning one off skips it, and the remaining reminders still go out.

## When reminders go out

QuoteOwl checks once a day for quotes that are due a reminder.

- If the client has **not opened** the quote, the first reminder goes out a set number of days after the quote was sent.
- If the client **has opened** it but not accepted, the first reminder goes out a set number of days after they opened it.
- Each later reminder waits the same number of days after the **previous reminder**.

The two waiting periods, and the maximum number of reminders per quote, are site settings.

Example: the "sent, not viewed" wait is 3 days and the "viewed, not accepted" wait is 5 days. A quote sent on the 1st and never opened gets reminders on the 4th, 7th and 10th. If the client opens it on the 5th, the next reminder waits 5 days from the one sent on the 4th and goes out on the 9th.

Because each reminder is timed from the one before, switching reminders on for a quote that has been open for a month sends **one** reminder, not the whole sequence at once.

## When reminders stop

Reminders stop once the quote is accepted or expires. They are also not sent when:

- reminders are switched off for the quote, or switched off site-wide,
- the quote has had its maximum number of reminders, or
- the client has no email address.

### Archived and replaced quotes

No reminder is sent for an archived quote, or for a version that has been replaced by a later sent version.

## What the client receives

An email from your site with your branding, the subject and message from your site settings, and a link to the quote. The standard subject is "Following up on your proposal". The link is the tracked client link, so a client who clicks it shows up as a view.

## See what has been sent

- On the **Quotes** list, a small number beside the quote's title shows how many reminders have gone out. Hover over it to read "Nudged N times".
- In the quote builder, users who manage settings see a history under **Follow-up Reminders** listing each reminder and its result. Before any have gone out it reads "No follow-up has been attempted for this quote."

## The site settings

Under **Settings → Quotes**, in **Follow-Up Nudges**, an administrator sets:

| Setting | Meaning |
|---|---|
| **Enable automatic follow-up nudges** | The master switch for the whole site. |
| **Days between follow-ups (sent, not viewed)** | The wait when the client has not opened the quote. Up to 30. |
| **Days between follow-ups (viewed, not accepted)** | The wait when the client has opened it. Up to 30. |
| **Maximum nudges per quote** | Up to 5. |
| **Email Subject** and **Email Body** | The reminder's wording. You can use the variables listed on the settings page for the contact's name, your company name, the quote title and the link. |

See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

{: .note }
A quote offers three reminder checkboxes, so one quote never gets more than three reminders, even if your site's maximum is set to four or five. If your site's maximum is lower than three, the later reminders are not sent even when ticked.

![Follow-Up Nudges card on the Quotes settings tab with the master switch, timing, limit and email wording]({{ "/assets/images/screenshots/quotes/follow-up-reminders/05-follow-up-nudges-settings.png" | relative_url }}){: width="2720" height="2465" loading="lazy" }
*1 turns reminders on for the whole site. 2 and 3 set the days between them, 4 the limit per quote, 5 and 6 the email's wording.*
{: .qo-shot }

## Revisions

A new version of a quote starts with the same reminder choices as the version it came from.

## Related

- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }})
- [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})
