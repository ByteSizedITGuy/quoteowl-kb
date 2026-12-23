---
title: Notifications and the test email
parent: Settings and administration
nav_order: 6
group: quotes
description: Choose who is emailed when a client accepts a quote, and send a test to check that the notification arrives.
---

# Notifications and the test email

When a client accepts a quote, QuoteOwl emails your team. This article covers who receives that email and how to test it.

## Before you start

- You have the QuoteOwl **Admin** role.
- Your site has working email. See [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

## Who is emailed when a quote is accepted

- **The person who created the quote** is always emailed. This cannot be switched off.
- **Anyone on your notification list** is emailed as well.

### Add people to the notification list

1. Go to **QuoteOwl → Settings → Quotes** and find the **Acceptance Notifications** card.
2. In **Also notify**, type one email address per line. You can list up to 20.
3. Click **Save**. You see **Saved.**

Typical entries: a shared sales mailbox, your service desk or onboarding team, and the person who raises invoices.

{: .tip }
Add a shared mailbox rather than a list of individuals. When someone joins or leaves, you change the mailbox's members, not this setting.

To stop notifying someone, delete their line and click **Save**.

## Send a test

The **Test email** card, on the same tab, sends the acceptance notification to an address you choose, so you can see exactly what your team receives and check that it arrives.

1. Under **Send the test to**, choose **Send to me** or **Send to another address**.
2. If you chose another address, type it in **Email address**.
3. Click **Send test email**.

The test is marked **[TEST]**. No quote is created or changed.

- **Sent to (address) without an error.** WordPress handed the email to your mail system. Now check the inbox, including spam or junk. "Sent" cannot confirm the email arrived.
- **The test email to (address) was not sent.** Your site's mail setup refused it. See [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

**Mail setup:** under the result describes what QuoteOwl found about how this site sends mail.

## Other emails QuoteOwl sends

| Email | Goes to | Set up in |
|---|---|---|
| The quote email | The client | Sent from the quote. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}). |
| Follow-up reminders | The client | [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}) |
| Order tracker emails | The client | Sent from the procurement order. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}). |
| Signature notices | Depends on your e-signature settings | The e-signature settings. See [Integrations]({{ "/docs/integrations/" | relative_url }}). |

All of them use your site's email setup and your [branding]({{ "/docs/getting-started/branding/" | relative_url }}).

## Other ways to be told

- The **Recently Accepted** list on the **Dashboard** shows the latest acceptances.
- A webhook can tell another system the moment a quote is accepted. See [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Related

- [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }})
- [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }})
