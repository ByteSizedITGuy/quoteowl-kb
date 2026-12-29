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

## 2. Add what you are selling

1. Click **+ Add Product**.
2. Search your catalog by name, SKU or description. Tick the products you want and click **Add Selected**.
3. Set each line's quantity. Adjust the price or add a discount if you need to.
4. Watch the totals bar: it shows the monthly and one-time totals, and cost and profit if your role lets you see cost.

For anything beyond plain lines (sections, optional items, a choice between options, term pricing, discounts, written content, templates and bundles) see [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## 3. Check the dates and the recipient

- **Expires** is filled in from your validity period (30 days unless you changed it), counted from the quote's issue date. Set **Issue Date** only if the quote should carry a date other than the day you created it. See [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}).
- Under the client, the builder shows **Will be sent to** followed by the name and email address the quote email will go to. That address comes from the client record. If you see **No email address on file for this client.**, add an email address to the customer in Syncro and sync before you send.

## 4. Preview

Click **Preview** to see the quote as the client will see it. Nothing is sent and nothing is recorded as a view.

## 5. Finalize

Click **Finalize & Generate Link**.

- If the quote is within your pricing rules, it is finalized straight away and the **Quote Finalized** window opens.
- If it breaks a rule (for example the margin is below your floor), QuoteOwl asks for an internal approval instead. An approver approves it under **Approvals**, and approving finalizes the quote. See [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }}).

{: .important }
A finalized quote cannot be edited. This is deliberate: the client must be looking at exactly what you sent. To change a finalized quote, click **Revise Quote**. That creates a new version, which you finalize and send again; the old link then leads the client to the new version.

## 6. Send it

The **Quote Finalized** window shows two links:

- **Client link.** This is the one for the customer. Opening it marks the quote as viewed.
- **Review link.** For checking the finalized quote yourself or showing it to a colleague or partner. Opens are not counted, and the quote cannot be accepted from it. Do not send this one to the customer.

To send the quote, click **Send Email to Client**. QuoteOwl emails the client a branded message with a button that opens the quote; the email contains no prices. You see **Quote sent to** followed by the address.

You can also click **Copy** next to the client link and send it yourself.

To come back to this window later, open the quote and click **View Link / Send Email**.

## 7. The client reads and accepts

The client clicks the button in the email. No login is needed. On the page they:

1. read the quote, and make any choices you offered;
2. tick the agreement box (it names your terms and conditions if you set them up);
3. click **Accept Proposal**, enter their **Full Name** and **Email Address**, confirm they have the authority to sign, and accept.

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

## If the client does not respond

- Turn on follow-up reminders for the quote. See [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}).
- A quote can no longer be accepted after its expiry date. Revise it to make a new offer.
- If the client agreed by phone, by email or in person, record that with **Mark as accepted…** on the quote. Anyone who can edit the quote can do this; only an Admin or a Manager can do it after the quote's expiry date.

## Related

- [How QuoteOwl works]({{ "/docs/getting-started/how-quoteowl-works/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Tips and tricks]({{ "/docs/tips/" | relative_url }})
