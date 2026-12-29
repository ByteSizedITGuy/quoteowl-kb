---
title: Your first quote, from start to accepted
parent: Getting started
nav_order: 13
group: live
description: Build a quote, send it to a client, see it accepted and follow what QuoteOwl does next.
---

# Your first quote, from start to accepted

This walk-through takes one simple quote through its whole life. It gives you the outline; each stage has its own detailed articles, linked as you go.

{: .tip }
For a first run, send the quote to yourself. Use a client record in Syncro whose email address is one you can read, or a test customer you create for the purpose. Accepting a quote can create real estimates and invoices in Syncro, so pick a customer where that does no harm, or leave automatic push switched off until you have seen the whole flow.

## Before you start

- The [setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}) is complete, Syncro is connected and at least one sync has run.
- Your products have the right billing type (**One-Time** or **Recurring**). See [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }}).
- [Email is being delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).
- You have a QuoteOwl role. Any role can build a quote.

## 1. Create the quote

1. Click **New Quote** in the QuoteOwl sidebar, or go to **Quotes** and click **Create Quote**.

   ![Quotes page with New Quote and Quotes outlined in the left menu and the Create Quote button at the top right]({{ "/assets/images/screenshots/getting-started/first-quote/01-create-quote.png" | relative_url }}){: width="2720" height="2249" loading="lazy" }
   *Start from New Quote, 1, or open Quotes, 2, and click Create Quote, 3.*
   {: .qo-shot }

2. On the **New Quote** screen, click **Start Blank**. (Later, you can pick a template here to start with its lines already filled in.)

   ![New Quote page with the Start Blank card outlined]({{ "/assets/images/screenshots/getting-started/first-quote/02-start-blank.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *Choose Start Blank for an empty quote.*
   {: .qo-shot }

3. Choose the client. Start typing in the search box (**Search clients by company, name, or email...**) and pick the company. If the company is in Syncro but not yet in QuoteOwl, it appears under **Found in Syncro** and you can bring it in from there.

   ![New Quote page with a client search typed and the matching company outlined below it]({{ "/assets/images/screenshots/getting-started/first-quote/03-search-client.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
   *Type part of the company name in 1, then pick the match, 2.*
   {: .qo-shot }

4. Enter a **Quote Title**, for example "Managed IT Services — Acme Dental". The client sees this title.
5. Click **Create Quote**. The quote is saved as a **Draft**.

![New Quote page with a client chosen, the Quote Title field filled in and the Create Quote button outlined]({{ "/assets/images/screenshots/getting-started/first-quote/04-title-and-create.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*Give the quote a title your client will understand, 1, then click Create Quote, 2.*
{: .qo-shot }

## 2. Add what you are selling

1. Click **+ Add Product**.
2. Search your catalog by name, SKU or description. Tick the products you want and click **Add Selected**.

   ![Add Products window over the quote builder with products ticked and the Add Selected button outlined]({{ "/assets/images/screenshots/getting-started/first-quote/05-add-products.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
   *Search, 1, or pick a category, 2, tick the products you want, 3, then click Add Selected, 4.*
   {: .qo-shot }

3. Set each line's quantity. Adjust the price or add a discount if you need to.
4. Watch the totals bar: it shows the monthly and one-time totals, and cost and profit if your role lets you see cost.

![Quote builder with line items, their quantity, price and discount fields, and the totals bar numbered]({{ "/assets/images/screenshots/getting-started/first-quote/06-line-items-and-totals.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*Add a product, 1, set its quantity and price, 2, and any discount, 3. The bottom bar shows the total, 4, and your margin as you go.*
{: .qo-shot }

For anything beyond plain lines (sections, optional items, a choice between options, term pricing, discounts, written content, templates and bundles) see [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## 3. Check the dates and the recipient

- **Expires** is filled in from your validity period (30 days unless you changed it), counted from the quote's issue date. Set **Issue Date** only if the quote should carry a date other than the day you created it. See [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}).
- Under the client, the builder shows **Will be sent to** followed by the name and email address the quote email will go to. That address comes from the client record. If you see **No email address on file for this client.**, add an email address to the customer in Syncro and sync before you send.

![Top of the quote builder with the recipient address, issue date and expiry date numbered]({{ "/assets/images/screenshots/getting-started/first-quote/07-recipient-and-dates.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Check who the quote goes to, 1, its issue date, 2, and when it expires, 3.*
{: .qo-shot }

## 4. Preview

Click **Preview** to see the quote as the client will see it. Nothing is sent and nothing is recorded as a view.

![Preview of the client page with the Admin Preview Mode banner and the faded accept button numbered]({{ "/assets/images/screenshots/getting-started/first-quote/08-preview.png" | relative_url }}){: width="2720" height="1700" loading="lazy" }
*Preview shows the page as your client will see it. 1 says it is a preview, and 2 is switched off until the quote is sent.*
{: .qo-shot }

## 5. Finalize

Click **Finalize & Generate Link**.

- If the quote is within your pricing rules, it is finalized straight away and the **Quote Finalized** window opens.
- If it breaks a rule (for example the margin is below your floor), QuoteOwl asks for an internal approval instead. An approver approves it under **Approvals**, and approving finalizes the quote. See [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }}).

{: .important }
A finalized quote cannot be edited. This is deliberate: the client must be looking at exactly what you sent. To change a finalized quote, click **Revise Quote**. That creates a new version, which you finalize and send again; the old link then leads the client to the new version.

![Quote builder with the Preview and Finalize and Generate Link buttons outlined]({{ "/assets/images/screenshots/getting-started/first-quote/09-preview-and-finalize-buttons.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Look at Preview, 1, once more, then click Finalize & Generate Link, 2.*
{: .qo-shot }

## 6. Send it

The **Quote Finalized** window shows two links:

- **Client link.** This is the one for the customer. Opening it marks the quote as viewed.
- **Review link.** For checking the finalized quote yourself or showing it to a colleague or partner. Opens are not counted, and the quote cannot be accepted from it. Do not send this one to the customer.

To send the quote, click **Send Email to Client**. QuoteOwl emails the client a branded message with a button that opens the quote; the email contains no prices. You see **Quote sent to** followed by the address.

You can also click **Copy** next to the client link and send it yourself.

To come back to this window later, open the quote and click **View Link / Send Email**.

![Quote Finalized window over the sealed quote with the client link, Create review link and Send Email to Client numbered]({{ "/assets/images/screenshots/getting-started/first-quote/10-quote-finalized.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Copy the client link, 1, or let QuoteOwl email it, 3. The review link, 2, is only for looking.*
{: .qo-shot }

![Sealed quote with the finalized message, the View Link and Send Email button and the Revise Quote button numbered]({{ "/assets/images/screenshots/getting-started/first-quote/11-sealed-quote.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Come back later to send it again, 1. The quote is locked, 2, so click Revise Quote, 3, to change it.*
{: .qo-shot }

## 7. The client reads and accepts

The client clicks the button in the email. No login is needed. On the page they:

1. read the quote, and make any choices you offered;
2. tick the agreement box (it names your terms and conditions if you set them up);

   ![Client quote page with Configuration Saved, the ticked agreement box and both Accept buttons numbered]({{ "/assets/images/screenshots/getting-started/first-quote/12-client-page.png" | relative_url }}){: width="2720" height="1726" loading="lazy" }
   *Your client ticks the box, 2, and can then click either Accept button, 3 or 4. 1 shows their choices are saved.*
   {: .qo-shot }

3. click **Accept Proposal**, enter their **Full Name** and **Email Address**, confirm they have the authority to sign, and accept.

![Acceptance window over the client quote page with the name and email fields, the authority box and the accept button numbered]({{ "/assets/images/screenshots/getting-started/first-quote/13-accept-window.png" | relative_url }}){: width="2720" height="1726" loading="lazy" }
*The client checks the total, 1, enters a name, 2, and email, 3, confirms they may sign, 4, and accepts, 5.*
{: .qo-shot }

They then see your confirmation page.

On your side, the quote's status moves from **Sent** to **Viewed** when the client first opens the link, and to **Accepted** when they accept. Views and the acceptance are listed in the quote's activity.

See [What your client sees]({{ "/docs/client-experience/" | relative_url }}).

## 8. After the acceptance

Shortly after the acceptance, QuoteOwl:

- emails you (the creator of the quote) and anyone on your acceptance notification list;
- pushes the accepted items to Syncro, if automatic push is on;
- creates a procurement order under **Procurement**;
- creates an order tracker page for the client, if **Give the client an order tracker for this quote** is ticked on the quote. It is off on a new quote, you can tick it at any time (also after the acceptance), and the tracker link is sent from the procurement order, never automatically.

Open the quote to see the acceptance record, and **Syncro Push Log** to see what was sent to Syncro.

See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}) and [Integrations]({{ "/docs/integrations/" | relative_url }}).

![Accepted quote with its status and the Acceptance Details panel numbered]({{ "/assets/images/screenshots/getting-started/first-quote/14-accepted-quote.png" | relative_url }}){: width="2720" height="2367" loading="lazy" }
*The quote is marked Accepted, 1, and Acceptance Details, 2, shows who accepted it and when.*
{: .qo-shot }

## If the client does not respond

- Turn on follow-up reminders for the quote. See [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}).
- A quote can no longer be accepted after its expiry date. Revise it to make a new offer.
- If the client agreed by phone, by email or in person, record that with **Mark as accepted…** on the quote. Anyone who can edit the quote can do this; only an Admin or a Manager can do it after the quote's expiry date.

![Sent quote with the follow-up reminders setting and the Mark as accepted button outlined]({{ "/assets/images/screenshots/getting-started/first-quote/15-no-response.png" | relative_url }}){: width="2720" height="2521" loading="lazy" }
*Turn on reminders for the quote, 1. If the client says yes by phone or email, use Mark as accepted, 2.*
{: .qo-shot }

## Related

- [How QuoteOwl works]({{ "/docs/getting-started/how-quoteowl-works/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Tips and tricks]({{ "/docs/tips/" | relative_url }})
