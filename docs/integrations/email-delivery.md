---
title: Email delivery
parent: Integrations
nav_order: 9
group: other
description: Make sure the emails QuoteOwl sends reach your clients, and test your site's email from inside QuoteOwl.
---

# Email delivery

QuoteOwl sends every email through your WordPress site's own email. It has no mail service of its own. How well your quote emails arrive depends on how your site sends mail.

This matters more for QuoteOwl than for most plugins. A client reaches a quote only through the link in the email. If the email does not arrive, the client has nothing to open.

For first-time setup, see [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

## Use a mail plugin

A WordPress site with no mail setup sends email straight from the web server. Receiving mail systems often treat that mail as suspicious, so it lands in spam or is rejected.

For reliable delivery:

1. Install a WordPress mail plugin and connect it to your email provider or a transactional email service. If you use Microsoft 365 or Google Workspace, choose a plugin that signs in to it with OAuth, so no mailbox password is stored on your site.
2. Send from a mailbox on your own domain, not a free email address.
3. Make sure your domain's SPF and DKIM records are published.

QuoteOwl does not set the sender name or address. They come from WordPress or your mail plugin, so set them there.

## Send a test email

You need the QuoteOwl **Admin** role.

1. Go to **Settings** and open the **Quotes** tab.
2. In **Test email**, choose **Send to me** or **Send to another address**.
3. Click **Send test email**.

   ![Settings page on the Quotes tab with the Test email options, the send button and the Mail setup line marked]({{ "/assets/images/screenshots/integrations/email-delivery/01-send-test-email.png" | relative_url }}){: width="2720" height="1506" loading="lazy" }
   *On the Quotes tab, 1, send the test to yourself, 2, or another address, 3, with 4. 5 describes how your site sends mail.*
   {: .qo-shot }

4. Check the inbox, including spam or junk.

The test is the real email QuoteOwl sends when a client accepts a quote, marked [TEST] and filled with example data. No quote is affected.

| Result | Meaning |
|---|---|
| "Sent to {address} without an error." | WordPress handed the email to your mail system. This does not confirm that it arrived. Check the inbox. |
| "The test email to {address} was not sent." | WordPress could not send it. The error is shown. A mail plugin connected to your email provider usually fixes this. |

## The mail transport indicator

The **System Health** row on the dashboard has a **Mail transport** pill. The same finding appears as **Mail setup** under the test email button.

| Pill | Meaning |
|---|---|
| **Mail plugin active** | Something has taken over email delivery on your site, usually a mail plugin. |
| **PHP mail() likely** | Nothing was found, so email is most likely going straight from the web server. Expect quote emails in spam. |
| **Unknown** | QuoteOwl could not tell. Treat delivery as unverified. |

![Dashboard with the Email and Mail transport indicators numbered in the System Health row]({{ "/assets/images/screenshots/integrations/email-delivery/02-mail-transport-pill.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*On the Dashboard, 1 shows whether email is working and 2 shows how your site is likely sending it.*
{: .qo-shot }

{: .important }
None of these states proves that email is delivered. QuoteOwl can see that a mail plugin is in place. It cannot see whether the plugin signs in correctly, whether your SPF and DKIM records are right, or whether any message arrived. Only a test email that you find in the inbox proves that.

If you relay mail at your host or server and not through a plugin, the pill reads **PHP mail() likely** even though your setup is fine. That is expected.

The **Email** pill beside it reports only whether the most recent email was handed over without an error: **Operational**, **Failed** or **Not yet used**.

## Emails QuoteOwl sends

All of these travel the same way, so one broken mail setup stops them all:

- The quote email to your client, and follow-up reminders
- The acceptance email to your team
- The order tracker email to your client
- Signature notices and copies of signed documents
- Reseller paperwork
- Notices to the site administrator when billing in Syncro fails

## Related

- [The acceptance email]({{ "/docs/after-acceptance/acceptance-notifications/" | relative_url }})
- [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }})
- [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }})
- [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }})
