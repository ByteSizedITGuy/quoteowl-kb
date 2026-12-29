---
title: Frequently asked questions
parent: Troubleshooting and FAQ
nav_order: 1
group: common
description: Short answers to the questions QuoteOwl users ask most, with links to the full articles.
---

# Frequently asked questions

Short answers, grouped by topic. Each answer links to a fuller article where there is one. For the meaning of a word, see the [Glossary]({{ "/docs/troubleshooting/glossary/" | relative_url }}).

## Installing and setting up

### What does QuoteOwl need to run?

- WordPress 6.5 or newer.
- PHP 8.2 or newer.
- MySQL 8.0 or newer, or MariaDB 10.5 or newer.
- A standard single WordPress site. WordPress Multisite is not supported.
- A working SSL certificate, so your site opens over https. Client pages open only over https.
- Permalinks set to anything other than **Plain**. Post name is recommended.
- Your QuoteOwl license key, so that your site can look for updates.

If your server does not meet a requirement, activation stops with a "QuoteOwl Activation Failed" page that names it.

### I am a WordPress Administrator. Why can I not see QuoteOwl?

QuoteOwl has its own roles. A WordPress Administrator with no QuoteOwl role sees no QuoteOwl menu. The person who activates the plugin becomes the first QuoteOwl Admin and adds everyone else under **Settings → Team**. If no QuoteOwl Admin exists, WordPress Administrators see a **Claim Admin Role** button. See [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }}).

### Do I have to re-save permalinks after an update?

Normally not. After an update QuoteOwl refreshes your site's link rules by itself the next time someone opens the WordPress admin. If clients see your website's own "Page Not Found" when they open a quote link, go to **Settings → Permalinks** in WordPress and click **Save Changes**. It does no harm and is the usual fix.

### What do I need to tell my caching plugin or CDN?

Exclude the client pages from every cache: `/quote/*` and `/order-tracker/*`. Also exclude QuoteOwl's own requests (see the cache exclusion list in the in-product FAQ). Client pages must be produced fresh on every visit, and the QuoteOwl screens break when their background requests are cached. The **FAQ & Setup** screen inside QuoteOwl has the full list and examples for common setups.

### Where is the setup checklist?

Open **FAQ & Setup** in the QuoteOwl menu. The **Getting Started** checklist is at the top. Some items tick themselves as you complete them; the ones about caching and email you tick yourself once you have checked them.

![FAQ & Setup Guide page with the menu item and the Getting Started checklist, 8 of 13 complete, numbered]({{ "/assets/images/screenshots/troubleshooting/faq/01-getting-started-checklist.png" | relative_url }}){: width="2720" height="2640" loading="lazy" }
*Open FAQ & Setup, 1. The Getting Started checklist, 2, is at the top.*
{: .qo-shot }

## Building and sending quotes

### Does finalizing a quote email it to my client?

No. **Finalize & Generate Link** freezes the quote and creates the client link. To send it, click **View Link / Send Email** and then **Send Email to Client**, or copy the link and send it yourself. See [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }}).

### Can I change a quote after I have sent it?

Not the sent quote itself. Click **Revise Quote** to make a new version, change it, finalize it and send it. The client's old link then leads to the new version. See [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }}).

### What is the difference between the client link and the review link?

The **Client link** is for your client: opening it marks the quote **Viewed**, and the client accepts through it. The **Review link** is for you or a partner: it shows the same finalized quote, is not counted as a view, and cannot be used to accept. Never send the review link to the client.

![Quote Finalized window over the quote, with the client link, Copy and Send Email to Client]({{ "/assets/images/screenshots/troubleshooting/faq/02-client-link-and-review-link.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*The client link, 1, lets your client accept the quote. 2 emails that link to them. The review link in the same window is only for looking.*
{: .qo-shot }

### How do I know whether my client has looked at the quote?

The quote's status changes from **Sent** to **Viewed**. The Quotes list shows the number of views, and the **Activity** panel on the quote lists each one. A **Hot** badge marks a quote opened three or more times in the last 48 hours. Your own visits while signed in to QuoteOwl are not counted.

![Quotes list with a padlock and a 0/5 views badge under the title of one quote]({{ "/assets/images/screenshots/troubleshooting/faq/03-viewed-status-and-count.png" | relative_url }}){: width="2720" height="1799" loading="lazy" }
*2 counts how often your client has opened the quote, out of the limit you set. The status changes to Viewed after the first time. 1 means it has a password.*
{: .qo-shot }

### How long is a quote valid?

For the number of days set under **Settings → Quotes → Quote Validity → Valid for (days)**, counted from the quote's **Issue Date**. Set it to 0 if your quotes never expire. You can set a different **Expires** date on any draft. The date cannot be changed after the quote is finalized.

### Why did Finalize ask me for a reason?

The quote broke one of your company's pricing rules, so it needs an internal approval first. Your client is not involved. See [Finalize asks for approval or is refused]({{ "/docs/troubleshooting/finalize-asks-for-approval/" | relative_url }}).

### Why is the total on the Quotes list higher than what my client sees?

The Quotes list adds up every line. The client's page counts only what they are choosing: optional items that start off and the options they have not picked are left out. See [Totals on the client page differ from the quote builder]({{ "/docs/troubleshooting/totals-differ-from-builder/" | relative_url }}).

### My client accepted by phone. Can I record that?

Yes. Open the quote and click **Mark as accepted…**. It has the same effect as the client accepting on their page, and the record shows that your team entered it. See [The client cannot click Accept]({{ "/docs/troubleshooting/client-cannot-accept/" | relative_url }}).

### Can I protect a quote with a password or limit how often it is opened?

Yes. In the quote's **Security** card, tick **Password protect this quote** or set a **View Limit**. Both must be set before you finalize. A default view limit for new quotes is under **Settings → Quotes → Security Defaults**.

### What happens to a quote I archive?

It moves to the **Archived** tab and its client link stops working: the client sees a "Proposal Unavailable" page. **Restore** brings it back and the link works again. Nothing is archived automatically.

## What your client sees

### Does my client need an account or a login?

No. The client opens the link you send. That is why you should treat a client link as confidential, and why you can add a password to a quote.

### Why can my client not click Accept?

Usually they have not clicked **Confirm Configuration** after making their choices, or they have not ticked the agreement box. See [The client cannot click Accept]({{ "/docs/troubleshooting/client-cannot-accept/" | relative_url }}).

### Can I add my terms and conditions?

Yes, under **Settings → Quotes → Terms & Conditions**. Link to a page on your website (it must be an https address) or paste the text. The client's agreement sentence then refers to your terms.

### Can I ask the client for extra details when they accept?

Yes. Add fields under **Settings → Quotes → Acceptance Form Fields**, for example a purchase order number, and mark them **Required** if needed. A change applies to quotes finalized afterwards, not to quotes already sent.

### Can my client see my costs or margins?

No. Cost and margin are never part of what the client is sent, on the page or in the PDF.

### Can the client page be dark?

Yes. Set the default under **Settings → General → Client page theme**: **Light**, **Dark** or **Match the client's device**. The client can switch on the page, and their own choice wins. The PDF is always light.

## Email

### How does QuoteOwl send email?

Through your WordPress site, the way your site is set up to send. QuoteOwl has no mail system of its own. For reliable delivery, install a WordPress mail plugin connected to a proper sending service, and send from an address on your own domain.

### We use Microsoft 365 or Google Workspace. How should we send?

Install a WordPress mail plugin that offers a Microsoft 365 or Google Workspace connection, and use its sign-in connection rather than a stored mailbox password where it is offered. Send from a mailbox on the domain you quote from.

### How can I test whether email works?

Go to **Settings → Quotes → Test email** and click **Send test email**. Then look for the message in the inbox, including junk. QuoteOwl can tell you that WordPress accepted the message; it cannot tell you that it arrived.

### Can I change the wording of the emails?

The quote email uses a built-in layout with your company name, logo and colour, and a **View Proposal** button. It contains no prices. You can change the subject and body of the follow-up reminder email under **Settings → Quotes → Follow-Up Nudges**.

### Who is told when a quote is accepted?

The person who created the quote is always emailed. Add more addresses under **Settings → Quotes → Acceptance Notifications**.

### Why are reminder emails not going out?

Reminders need two switches: **Enable automatic follow-up nudges** under **Settings → Quotes**, and **Send follow-up reminders for this quote** on each quote. The second is off until you tick it.

## Syncro

### How do I connect Syncro?

Go to **Settings → Integrations → Syncro Connection**. Enter your **Syncro Subdomain** (the part before `.syncromsp.com` in your Syncro address) and a **Syncro API Key**, click **Validate**, then **Save**.

### How often does QuoteOwl sync with Syncro?

Every 4 hours, automatically. An Admin can sync at any time with **Sync customers & products now** on the Dashboard. See [Products or customers are missing or out of date after a sync]({{ "/docs/troubleshooting/products-or-customers-missing-after-sync/" | relative_url }}).

### Where do my clients come from?

From Syncro. Customers are created in Syncro and brought into QuoteOwl. When you click **New client** in QuoteOwl, it creates the customer in Syncro and links it.

### Why are my product prices $0.00?

The product has no cost or no retail price in Syncro. Fill them in there and sync, or set them in QuoteOwl with **Edit** on the product.

### I changed a price in Syncro. Why did it not change in QuoteOwl?

If you ever edited that product's cost or price in QuoteOwl, your figures are protected from the sync. Click **Edit** on the product and **Revert to Syncro prices** to follow Syncro again.

### What happens in Syncro when a quote is accepted?

If **Automatically push to Syncro when a quote is accepted** is on, QuoteOwl creates the billing records in Syncro for what the client accepted. Separately it creates a procurement order, an order tracker if you ticked that on the quote, the notifications to your team, and a webhook if you set one up. Each of these runs on its own, so a Syncro problem does not stop the others.

### What does "circuit breaker" mean?

After several Syncro failures in a row, QuoteOwl stops calling Syncro for a short while and then tests the connection again. It protects your site during a Syncro outage. See [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }}).

## After acceptance

### Does QuoteOwl take payments?

No. You can put a **Payment link** to your own payment page on a client's order tracker. QuoteOwl shows the button and, where the invoice is linked, reads the payment status from Syncro.

### Why does my client's order tracker show no items?

Every item starts hidden from the client. Tick **Visible** on the items they should see. See [The order tracker shows nothing, or the Pay button is missing]({{ "/docs/troubleshooting/order-tracker-empty-or-no-pay-button/" | relative_url }}).

### Is the order tracker sent to the client automatically?

No. Open the procurement order and click **Send Order Tracker** when you are ready.

### Is e-signature required?

No. ZohoSign e-signature is optional. Without it, the client's acceptance on the page is the record. See [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }}).

## Roles and permissions

### What are the QuoteOwl roles?

**Admin** can do everything. **Manager** can create and approve quotes and manage bundles and content blocks. **Rep** can create and manage their own quotes. Three extra permissions per user control cost, viewing all quotes and editing all quotes. See [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }}).

### Why can a colleague not see cost?

Their **View Cost** permission is off. An Admin ticks it under **Settings → Team**.

![Team table with the three permission columns and the remove button numbered]({{ "/assets/images/screenshots/troubleshooting/faq/04-view-cost-permission.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*On the Team tab, an Admin ticks View Cost, 1, on the person's row. 2 and 3 let them see and edit everyone's quotes, and 4 removes their role.*
{: .qo-shot }

## Cost Summary

### What is the Cost Summary?

An optional section at the top of a quote: one figure for the monthly cost, a chart of what that money pays for, and the unit price of a few items you choose, such as "Per person". Tick **Show a Cost Summary on this quote** in the builder's **Cost Summary** panel. It never changes a price.

### Why does the chart show "Other"?

A line with no breakdown is counted under "Other". Open the line's Cost Summary control and break it down, or copy the breakdown from the product. Vendor-billed lines, deposits and optional items that are not selected are not in the chart, because they are not in the monthly total.

### Where do I manage the categories?

Under **Settings → Quotes → Cost Summary categories**.

## Licensing and updates

### How do updates work?

Your site looks for a new version about twice a day and shows it on the WordPress updates screen. To look now, click **Check Now** under **Settings → System**. See [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }}).

### What happens if my license expires?

QuoteOwl keeps working. Your quotes, data and integrations are never locked or deleted because of a license. QuoteOwl screens show a banner with a **Renew** button until you renew.

### What is the beta channel?

A release channel with new features that are still being tested. Sites on **Stable** receive those features later. Articles in this help center mark beta features with a label. Choose your channel under **Settings → System → Updates**.

### Why do I see a notice about credentials after my host changed something?

Your site's WordPress security keys changed, so QuoteOwl can no longer read the keys it saved. Enter them again. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}).

## Getting help

### How do I report a problem?

Click **Help → Submit a bug report** on any QuoteOwl screen, download the file and email it to support. See [How to send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }}).

### What is in the bug report file?

Software versions, settings that hold no free text, counts of records, recent QuoteOwl log entries and recent failed Syncro pushes. It does not include your client records, quote contents, client links, API keys or passwords. Error messages written by Syncro can mention a customer name; you can leave them out with a tick box.

## Questions about beta features

### Can I attach files to a quote?

{% include beta.html since="1.22.56" %}

Yes, on the beta channel. In the quote's **Attachments** panel you can attach PDF, Word, Excel, PNG and JPEG files. A file is internal unless you allow **Client can download**; client-visible files appear in a **Documents** section on the client's page. Files are not attached to the quote email or to reminders; the client downloads them from the quote page. Size limits are under **Settings → Quotes → Quote Attachments**. A file is checked when you upload it, and a file QuoteOwl does not accept, for example an Office document that contains macros, is refused with a message that says why.

### Can I make the client confirm a specific item?

{% include beta.html since="1.22.56" %}

Yes, on the beta channel. Tick **Client must acknowledge this item** on a line and write the statement. The client must tick it in the acceptance form before they can accept.

### Can I archive procurement orders?

{% include beta.html since="1.22.56" %}

Yes, on the beta channel. The Procurement list has **Open**, **Complete** and **Archived** tabs. Archiving an order also hides its client tracker link until you restore the order.

### Can QuoteOwl bill a quote in Syncro twice?

{% include beta.html since="1.22.58" %}

From version 1.22.58 a second push of the same quote is refused, and the message names the invoice that is already there. Only an Admin can push anyway, by typing a phrase. If one part of a quote is missing in Syncro, **Retry** on that part bills it without billing the other part again. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).

### A quote was accepted but there is no procurement order. What happened?

{% include beta.html since="1.22.59" %}

The follow-up work did not start or did not finish. From version 1.22.59 QuoteOwl notices this, starts the work again for a quote accepted in the last 24 hours, and emails your site's administration address when something needs you. See [What happens when a client accepts]({{ "/docs/after-acceptance/what-happens-on-acceptance/" | relative_url }}).

### Is my approver told that a quote is waiting?

{% include beta.html since="1.22.58" %}

Yes, from version 1.22.58. Everyone who can approve quotes, except the person who submitted it, gets an email and a WordPress notice. In earlier versions, including the stable release, tell your approver yourself.

## Related

- [Glossary]({{ "/docs/troubleshooting/glossary/" | relative_url }})
- [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }})
- [Getting started]({{ "/docs/getting-started/" | relative_url }})
- [Tips and tricks]({{ "/docs/tips/" | relative_url }})
