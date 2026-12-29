---
title: Making sure email is delivered
parent: Getting started
nav_order: 9
group: setup
description: Set up reliable email for your WordPress site and use the Test email button to check that QuoteOwl's messages arrive.
---

# Making sure email is delivered

A client can only open a quote through the link in the email you send. There is no client login and no second copy. If the email does not arrive, the client has nothing to open. Spend ten minutes on this before your first real quote.

## How QuoteOwl sends email

QuoteOwl does not have a mail service of its own. Every message goes out through WordPress, using whatever mail setup your site has. That covers:

- the quote email to the client;
- follow-up reminders;
- order tracker emails;
- the notification to your team when a quote is accepted.

On a WordPress site with no mail plugin, messages are handed straight to the web server. Mail sent that way is usually not authorised to send for your domain, so receiving mail servers file it as spam or reject it. WordPress still reports the message as sent, so nothing tells you it went missing.

## Set up a mail plugin

1. Install a WordPress mail (SMTP) plugin, for example WP Mail SMTP, FluentSMTP or Post SMTP.
2. Connect it to your email provider. For Microsoft 365 or Google Workspace, choose the plugin's sign-in (OAuth) option rather than a stored mailbox password.
3. Send from an address on your own domain, not a free email address.
4. Make sure your domain's SPF and DKIM records are published. Your email provider's documentation explains how.
5. Send a test from the mail plugin itself and check that it arrives.

{: .note }
QuoteOwl can see that a mail plugin has taken over delivery. It cannot check that the plugin signs in correctly, that your DNS records are right, or that any message arrived. Only a real test tells you that.

## Send a QuoteOwl test email

The test sends you the same email QuoteOwl sends your team when a client accepts a quote. It is marked **[TEST]** and no quote is affected.

1. Go to **QuoteOwl → Settings → Quotes**.
2. Find the **Test email** card.
3. Under **Send the test to**, choose **Send to me** (your own WordPress account's address) or **Send to another address** and type the **Email address**.
4. Click **Send test email**.

![Quotes tab of Settings with the Test email card, the address choices and the Send test email button numbered]({{ "/assets/images/screenshots/getting-started/email-delivery/01-send-a-test-email.png" | relative_url }}){: width="2720" height="1506" loading="lazy" }
*On the Quotes tab, 1, choose where the test goes, 2, type the address if it is not you, 3, then click Send test email, 4.*
{: .qo-shot }

What you see:

- **Sent to (address) without an error.** WordPress handed the email to your mail system. Check that inbox, including spam or junk. "Sent" does not confirm that the email arrived.
- **The test email to (address) was not sent.** Your site's mail setup refused it. A mail plugin connected to your email provider usually fixes this.

Under the result, **Mail setup:** shows what QuoteOwl found about how this site sends mail.

{: .tip }
Send the test to an address outside your own company as well, for example a personal mailbox. Mail to your own domain sometimes arrives when mail to other domains does not.

## The Mail transport indicator

The **System Health** row on the **Dashboard** has a **Mail transport** indicator:

| It says | Meaning |
|---|---|
| **Mail plugin active** | Something has taken over WordPress mail delivery. |
| **PHP mail() likely** | Nothing was found taking over delivery, so mail is probably being sent straight from the web server. Set up a mail plugin. |
| **Unknown** | QuoteOwl could not tell. Treat delivery as unverified. |

None of these confirm delivery. If your host relays mail at server level, QuoteOwl may report **PHP mail() likely** even though delivery is fine; a test email is the real check.

Next to it, **Email:** shows the result of the last email QuoteOwl tried to send: **Operational**, **Failed** or **Not yet used**.

![Dashboard with the Email and Mail transport indicators numbered in the System Health row]({{ "/assets/images/screenshots/getting-started/email-delivery/03-mail-transport.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*In the System Health row, 1 shows whether email is working and 2 shows how your site is likely sending it.*
{: .qo-shot }

## Tick it off

On the [Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}), **SMTP / transactional email configured** is ticked by you, not by QuoteOwl, because only you can confirm that mail arrives. Tick it once your test email has landed in an inbox.

![Getting Started checklist with SMTP / transactional email configured outlined in the External Configuration group]({{ "/assets/images/screenshots/getting-started/email-delivery/04-tick-off-email.png" | relative_url }}){: width="2720" height="2426" loading="lazy" }
*Tick this one yourself once your test email arrives.*
{: .qo-shot }

## What your client sees

The quote email carries your company name, logo and accent colour, and a button that opens the quote. It contains no prices.

## Related

- [Notifications and the test email]({{ "/docs/settings/notifications/" | relative_url }})
- [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }})
- [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
