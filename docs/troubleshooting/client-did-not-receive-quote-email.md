---
title: The client did not receive the quote email
parent: Troubleshooting and FAQ
nav_order: 3
group: client
description: Work out whether the quote email was sent at all, where it went, and how to get the quote to your client today.
---

# The client did not receive the quote email

## What you see

Your client says no email arrived, or the quote sits at **Sent** for days and is never **Viewed**.

## First: get the quote to your client now

You do not need the email to deliver a quote.

1. Open the quote and click **View Link / Send Email**.
2. Under **Client link**, click **Copy**.

   ![Quote Finalized window over a sealed quote with the Copy button of the client link and Send Email to Client numbered]({{ "/assets/images/screenshots/troubleshooting/client-did-not-receive-quote-email/01-copy-client-link.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Copy the client link with 1 and send it yourself, or email it from here with 2.*
   {: .qo-shot }

3. Paste the link into an email from your own mailbox, or into a chat message.

Use the link marked **Tracked**. Do not send the **Review link**; nobody can accept through it.

Then work through the causes below so the next one arrives.

## Why it happens, and what to do

### 1. The email was never sent

Finalizing a quote does **not** email your client. **Finalize & Generate Link** freezes the quote and creates the link. Sending is a separate click. The same is true when an approver approves a quote: it is finalized, but nobody is emailed.

**Check:** open the quote and look at the **Activity** panel. If there is no "Email sent to client" entry, no email went out.

**Fix:** click **View Link / Send Email**, then **Send Email to Client**. One click sends it; there is no confirmation step. A green message "Quote sent to" followed by the address confirms it. The button then reads **Resend Email**.

![Quote Finalized window with the Quote sent to message and the Resend Email button numbered]({{ "/assets/images/screenshots/troubleshooting/client-did-not-receive-quote-email/03-quote-sent-message.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Quote sent to, 1, shows the address the email went to. Resend Email, 2, sends it again.*
{: .qo-shot }

### 2. It went to a different address than you expected

Under the client picker in the quote builder, QuoteOwl tells you where the email goes:

| You see | What it means |
|---|---|
| "Will be sent to … — from the client record, as it stands today." | The quote is still a draft. The address comes from the client's record, which QuoteOwl takes from the customer in Syncro, and follows any change that arrives from there. |
| "Will be sent to … — fixed when this quote was finalized. Changing the client record will not redirect it." | The quote is finalized. The address was frozen at that moment. |
| "No email address on file for this client. Sending will fail until one is added." | The client has no email address. |

**Fix for a draft:** correct the email address on the customer in Syncro, then run a sync. A client's email address cannot be edited in QuoteOwl.

**Fix for a finalized quote:** changing the client record does not redirect it. Either copy the client link and email it yourself to the right person, or correct the address in Syncro, sync, click **Revise Quote**, finalize the new version and send that.

Each client has one contact address. To reach a second person, copy the client link and send it to them yourself.

### 3. QuoteOwl refused to send

The dialog shows the reason in a yellow box.

| Message | What to do |
|---|---|
| "Client has no email address on file." | Add an email address to the customer in Syncro and run a sync, then revise the quote. Or send the link yourself. |
| "Quote must be finalized before sending email." | Click **Finalize & Generate Link** first. |
| "Email delivery failed. The magic link is still active — you can copy it and send manually." | WordPress could not send the message. Copy the link and send it yourself, then see cause 4. |

#### Links that would not open for the client

QuoteOwl also refuses to email a link that would not open for the client:

| Message | What to do |
|---|---|
| "This quote is archived, so its link no longer opens for the client. Restore the quote before emailing it." | On the Quotes list, open the **Archived** tab and click **Restore**. |
| "A later version of this quote … has been sent to the client, so this version's link no longer shows it. Send the later version instead." | Open the later version and send that one. |
| "This quote has expired, so its link shows the client an expiry notice and no prices. Revise the quote and send the new version." | Click **Revise Quote**, finalize the new version and send it. |

See [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }}).

### 4. The email was sent but landed in spam, or was dropped on the way

QuoteOwl does not have its own mail system. It hands every email to WordPress, and WordPress sends it the way your site is set up to send. On a site with no mail setup, WordPress sends straight from the web server. Messages sent that way are often treated as suspicious, filed as junk or silently discarded, because the web server is not authorised to send for your domain.

"Sent" in QuoteOwl means WordPress accepted the message. It cannot tell you whether the message arrived.

**Check your mail setup:**

1. On the **Dashboard**, look at the **Mail transport** badge in the **System Health** row.
   - **Mail plugin active** — something has taken over email delivery on your site.
   - **PHP mail() likely** — nothing was found, so mail probably leaves straight from the web server. This is the most common cause of missing quote emails.
   - **Unknown** — QuoteOwl could not tell.
2. Go to **Settings → Quotes → Test email**.
3. Choose **Send to me** or **Send to another address**, and click **Send test email**.
4. Read the result:
   - "Sent to … without an error." Now check that inbox, including spam or junk.
   - "The test email to … was not sent." The line beginning "Error:" gives the reason WordPress reported.

The test sends the email your team gets when a client accepts a quote, marked `[TEST]`. No quote is affected. It travels the same route as the client's quote email, so if it does not arrive, quote emails will not arrive either.

**Fix:**

1. Install a mail plugin for WordPress and connect it to a proper sending service: your Microsoft 365 or Google Workspace account, or a dedicated email delivery service. Where the plugin offers a sign-in connection to Microsoft or Google, use that rather than storing a mailbox password.
2. Send from an address on your own company domain, not a free webmail address.
3. Ask whoever manages your domain to confirm that its mail records authorise that service to send for you.
4. Run **Test email** again, to an address outside your company as well as inside it.
5. On the **Getting Started** checklist, tick **SMTP / transactional email configured** once you are satisfied. QuoteOwl never ticks this for you, because it cannot prove delivery.

{: .note }
If you relay mail at the server level rather than with a plugin, the badge still reads **PHP mail() likely**. That is expected. Rely on the test email.

### 5. It is in the client's junk folder or held by their mail filter

Even with a good setup, a first email from a new sender can be filtered. Ask the client to check junk and quarantine, and to mark your address as safe. The email's subject is "Proposal from" followed by your company name. It contains a **View Proposal** button and no prices.

### 6. Reminder emails are not going out

Follow-up reminders are a separate feature and need two switches:

1. **Settings → Quotes → Follow-Up Nudges → Enable automatic follow-up nudges**, for the whole site.
2. **Send follow-up reminders for this quote**, in the **Follow-up Reminders** panel of each quote. It is off until you tick it, and you can change it after the quote is sent.

**Settings → Quotes → Follow-Up History** shows whether follow-ups are on, when the next run is scheduled, and every attempt with its result. To run the check at once, click **Run follow-ups now** there. Its result says how many quotes were skipped and why, for example "Client has no email address". Reminders stop once the quote is accepted or expires. A failed reminder still counts as used and is not retried.

## Related

- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }})
- [Follow-up reminders]({{ "/docs/quotes/follow-up-reminders/" | relative_url }})
- [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Frequently asked questions]({{ "/docs/troubleshooting/faq/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
