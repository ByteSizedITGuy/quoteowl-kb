---
title: Follow-up reminder settings
parent: Settings and administration
nav_order: 5
group: quotes
description: Set up automatic reminder emails for open quotes, choose their timing and wording, and review what was sent.
---

# Follow-up reminder settings

QuoteOwl can email a client automatically when a quote has been sitting open: once if they have not opened it, and again if they opened it but did not accept. In the product these are called follow-ups, reminders or nudges; they are the same thing.

Reminders have two switches, and both must be on for a reminder to go out:

1. the site-wide switch on the Settings screen (off when you install);
2. the switch on the individual quote (off on every new quote).

So turning the feature on does not, by itself, email anybody. You choose quote by quote.

## Before you start

- You have the QuoteOwl **Admin** role for the site-wide settings. Anyone who can edit a quote can switch reminders on for it.
- [Email is being delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

## Turn reminders on and set the timing

1. Go to **QuoteOwl → Settings → Quotes** and find the **Follow-Up Nudges** card.
2. Tick **Enable automatic follow-up nudges**. The rest of the settings appear.
3. Set the timing:

   | Field | Meaning | Starts at | Range |
   |---|---|---|---|
   | **Days between follow-ups (viewed, not accepted)** | For a quote the client has opened. The first reminder goes out this many days after they opened it. | 3 | 1 to 30 |
   | **Days between follow-ups (sent, not viewed)** | For a quote the client has not opened. The first reminder goes out this many days after the quote was sent. | 7 | 1 to 30 |
   | **Maximum nudges per quote** | The most reminders any one quote can get. A quote has three reminders (1st, 2nd and 3rd), so a value above 3 changes nothing. | 3 | 1 to 5 |

   ![Follow-Up Nudges card on the Quotes tab with the enable box and three timing fields numbered]({{ "/assets/images/screenshots/settings/follow-up-reminders/01-follow-up-nudges.png" | relative_url }}){: width="2720" height="1943" loading="lazy" }
   *Tick 1, then set the days between reminders for viewed quotes, 2, and unopened quotes, 3. 4 limits how many each quote gets.*
   {: .qo-shot }

4. Optionally write your own **Email Subject** (up to 200 characters) and **Email Body** (up to 2,000 characters). Leave them empty to use QuoteOwl's standard wording.
5. Click **Save Settings**. You see **Nudge settings saved successfully.**

### How the timing works

The number of days is a gap between one contact and the next. The first reminder waits that many days after the quote was sent (or opened). Every later reminder waits the same number of days after the previous reminder.

This means that switching reminders on for a quote that has been open for a month sends one reminder, then the next one a gap later. It does not send the whole sequence at once.

### Variables for the email

Type these exactly, with single curly brackets, in the subject or the body.

| Variable | Becomes |
|---|---|
| `{contactName}` | The client's contact name |
| `{companyName}` | Your company name |
| `{quoteTitle}` | The title of the quote |
| `{magicLink}` | The link the client clicks to open the quote |

{: .note }
The reminder email always has a button that opens the quote, whether or not your text includes `{magicLink}`.

![Email subject and body boxes in the Follow-Up Nudges card with the template variables and Save Settings numbered]({{ "/assets/images/screenshots/settings/follow-up-reminders/02-reminder-email.png" | relative_url }}){: width="2720" height="2207" loading="lazy" }
*Write the subject, 1, and body, 2, using the variables in 3, then click Save Settings, 4. Empty boxes use the standard wording.*
{: .qo-shot }

## Turn reminders on for a quote

1. Open the quote in the builder and find **Follow-up Reminders**.
2. Tick **Send follow-up reminders for this quote**.
3. Under **Which reminders to send**, clear any reminder you want to skip, for example the second one if you plan to phone the client instead. The remaining reminders still go out.

You can change this after the quote has been sent, without revising the quote. Reminders stop once the quote is accepted or expires.

## When reminders are sent

QuoteOwl checks once a day for quotes with a reminder due, and sends them.

A reminder is not sent when:

- the quote has been accepted, or has passed its expiry date;
- the client record has no email address;
- the quote has already had its maximum number of reminders.

### Archived and replaced quotes

No reminder is sent for an archived quote, or for a version that has been replaced by a later version you sent. The run counts these as skipped and gives the reason.

### No duplicates

A reminder that has gone out is never sent twice. A reminder that failed to send still counts as used: QuoteOwl does not keep retrying an address that bounces.

## Send due reminders now

1. On **Settings → Quotes**, find the **Follow-Up History** card.
2. Click **Run follow-ups now**.

   ![Follow-Up History card on the Quotes tab with the run button, status, next scheduled run and empty history line numbered]({{ "/assets/images/screenshots/settings/follow-up-reminders/04-follow-up-history.png" | relative_url }}){: width="2720" height="2166" loading="lazy" }
   *1 runs today's check now. 2 shows whether reminders are on, 3 when the next check runs, and 4 is where the history appears.*
   {: .qo-shot }

3. Read the confirmation and click **Send due follow-ups**.

This runs the same check as the daily schedule, immediately, and emails every client whose quote has a reminder due right now. It cannot be undone.

The result shows how many reminders were **Due**, **Sent**, **Skipped** and **Failed**, with the reason for any that were skipped. **Already claimed** counts reminders another run was already sending.

## Review what was sent

The **Follow-Up History** card shows:

- **Automatic follow-ups:** On or Off;
- **Next scheduled run** and **Last attempt**;
- how many were sent and how many failed in recent days;
- a table of every attempt: **When**, **Quote**, **Reminder**, **Reason** and **Result**.

Click a quote's title in the table to open it.

## What your client sees

An email from your site, with your branding, containing your wording (or the standard wording) and a link to the quote. The link is the same client link as in the original quote email.

{: .tip }
Reminders work best with a sensible expiry date on the quote, so that the last reminder lands before the quote closes. See [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}).

## Related

- [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }})
- [Notifications and the test email]({{ "/docs/settings/notifications/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
