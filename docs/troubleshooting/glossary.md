---
title: Glossary
parent: Troubleshooting and FAQ
nav_order: 2
group: common
description: Plain definitions of the words QuoteOwl uses on its screens and on your client's page.
---

# Glossary

The words QuoteOwl uses, in plain language. Words in **bold** are written the way they appear on screen. Your client's page says "proposal" where your screens say "quote"; they are the same thing.

## Quotes and their life cycle

**Quote**
: The document you build in the quote builder and send to a client by link. The client's page calls it a proposal.

**Quote Number**
: A number QuoteOwl gives each quote automatically. It begins with the issue date and ends with a random code. It follows the issue date until the quote is finalized.

**Issue Date**
: The date your client sees on the quote. Set it back if you quoted verbally before writing the quote up. The expiry date is counted from it.

**Expires** (on your screens) / **Valid until** (on the client's page)
: The last day the client can accept. It comes from **Valid for (days)** under **Settings → Quotes → Quote Validity**, or from a date you set on the quote.

**Draft**
: A quote that has not been finalized. You can edit everything.

**Finalize**
: Clicking **Finalize & Generate Link**. QuoteOwl freezes the quote, sets its status to **Sent** and creates the client link. Finalizing does not email the client.

**Finalized and sealed**
: A quote that has been finalized. Its content is frozen so that it always matches what the client holds. To change it, you revise it.

**Sent**
: A finalized quote the client has not opened yet. A quote becomes **Sent** when you finalize it, whether or not you have emailed it.

**Viewed**
: The client has opened the quote through the client link.

**Accepted**
: The client accepted the quote, or a team member recorded an acceptance on the client's behalf. An accepted quote cannot be edited or revised.

**Expired**
: A status you set with the **Expire** action on the Quotes list. The client can no longer view or accept the quote. Separately, a quote whose **Expires** date has passed shows the client an expired notice even if its status has not been changed.

**Archived**
: A quote moved to the **Archived** tab. Archiving is not a status; a quote of any status can be archived. The client link of an archived quote shows the client a "Proposal Unavailable" page. **Restore** brings it back.

**Pending Approval**
: A quote waiting for one of your approvers. See **Approval**.

**Revision**
: A new version of a sent quote, made with **Revise Quote**. It is a separate offer with its own number and link. The earlier version is not changed.

**Version**
: A quote's place in its chain of revisions, shown as **v1**, **v2** and so on. The Quotes list shows one row per chain.

**Clone**
: An independent copy of a quote, made with **Clone Quote**. It is not linked to the original and starts at version 1.

**Template**
: A saved set of line items to start new quotes from. Client-specific details are not kept in a template.

## Links and access

**Client link**
: The link your client opens to read and accept the quote. It is marked **Tracked**: opening it marks the quote **Viewed** and counts as a view. No login is needed, so treat the link as confidential.

**Review link**
: A second link to the same finalized quote, marked **Not tracked**. Use it to check the quote yourself or to show it to someone other than the client. Opening it does not count as a view, and nobody can accept through it. You can **Regenerate** or **Revoke** it.

**Preview**
: The **Preview** button in the builder. It shows you the client's page without counting as a view. The acceptance controls are switched off.

**Password protect this quote**
: A setting in the quote's **Security** card. The client must type the password you give them before the quote opens.

**View Limit**
: The largest number of times the client link may be opened. When it is reached, the client sees a "Proposal Unavailable" page. From version 1.22.58 it stops applying once the quote is accepted.

## Line items

**Line item**
: One priced row on a quote. Its **Type** is **One-time**, **Recurring** or **Deposit**.

**Custom Item**
: A line you type by hand that is not a product from your catalog.

**Optional item**
: A line the client can tick on or off. **Starts on** means it is included until the client removes it. **Starts off** means it is left out of the total until the client adds it.

**Client can adjust quantity**
: A line setting that lets the client change the quantity, within a minimum and maximum you set. The client's page marks it **Adjustable Qty**.

**Deposit**
: A line type for money due at signing. It is a payment instruction, not an extra charge, so it is not added to the total. The builder shows it as **Due at Signing**.

**Credit**
: A line added with **+ Credit** that takes an amount off the one-time or the monthly total. The client sees it as its own line with a minus amount. It is always included and no discount applies to it.

**Vendor-billed line**
: A line with **Billed by** set to **Vendor**. The client contracts and pays the vendor directly. The line is shown to the client with its price, marked "Billed by" and the vendor's name, but it is never counted in your totals, discounted or invoiced.

**Discount**
: A reduction on one line. **% Off** takes a percentage off. **$ Off Line** takes an amount off the whole line. **$ Off Each Unit** takes an amount off every unit. **Tiered** sets a percentage that depends on the quantity.

**Fixed Price**
: A line that ignores all discounts: its own, term discounts and section discounts. Products marked **Discount Exempt** in the catalog start this way on a quote.

**MRR** and **NRR**
: Abbreviations in the builder's bottom bar. MRR is the monthly recurring total. NRR is the one-time (non-recurring) total. The client's page says **Monthly Recurring** and **One-Time**.

**Margin**
: The profit on a quote as a percentage of its price, shown in the builder to users who are allowed to see cost.

**Bundle**
: A named group of catalog products that you add to a quote in one step.

## Sections

**Section**
: A titled group of line items. A section's type is **Standard**, **Single-Select** or **Term Pricing**. Lines outside any section are **Ungrouped**.

**Optional section**
: A section the client can switch on or off as a whole with **Include in my quote**. Every line in it comes or goes together. Like an optional item, it **Starts on** or **Starts off**.

**Single-Select section** (choose-one)
: A section whose lines are alternatives. The client picks exactly one line.

**Section Group** and **options**
: Several sections offered as alternatives. Each one is an option, and the client picks one whole option. Use it for service tiers such as Good, Better and Best.

**★ Recommended**
: A marker you put on one option of a section group. It is the option the client starts on.

**Comparison table**
: The way the client's page draws a section group when every option contains the same item names: one column per option. QuoteOwl chooses this layout automatically. Otherwise the options are shown as cards.

**Term Pricing**
: A section priced differently for each commitment length, such as month-to-month, 1-Year or 3-Year. Each term has its own discount percentage, and the client picks the term.

**Section discount**
: A percentage or amount taken off a whole section, with an optional label such as "Multi-Year Discount". It is not available on Term Pricing, project or phase sections.

**Project**
: A section for phased work with its own pricing. **Fixed Price** means the project costs the sum of its lines. **Time & Materials** means each phase is charged at its rate times its hours, and the lines inside describe the scope.

**Phase**
: One stage of a project. The lines inside a phase are its deliverables.

**Include in quote grand total**
: A project setting. Ticked, the project's price is part of the headline total. Unticked, the project is priced separately and shown to the client as its own **Project Total**.

**Item cards on the client page**
: A layout setting: **Two cards per row** or **One full-width card per row**. You can set it for a whole quote and for a single section.

## Content and presentation

**Content Block**
: Reusable text, such as an executive summary or your service commitments, that you place on quotes. It has a **Name** that only your team sees and an optional **Heading on the quote** that the client sees. A **Locked** block can be edited only by administrators and cannot be changed on an individual quote.

**Placeholder**
: A code in double braces, such as {% raw %}`{{client_name}}`{% endraw %}, that QuoteOwl replaces with the quote's own details when the client reads a content block.

**ROI Calculator** (ROI block)
: A block that shows the client the cost of a risk next to the cost of your quote. The scenarios are Downtime Cost, Breach Risk, Productivity Loss, In-House IT Cost, Compliance Risk, Tech Refresh Cost, RPO/RTO Cost and Custom.

**Cost Summary**
: An optional summary at the top of a quote: the monthly figure, a chart of what that money pays for, and the unit price of items you choose.

**Category**, **breakdown** and **Balancer** (Cost Summary)
: Categories are the named, coloured parts of the chart, such as Security or Backup. A breakdown is the share of an item's price you assign to each category; the shares total 100%. The Balancer is the category that takes up the difference when you change another share.

**Totals shown to the client**
: A quote setting. **One combined total (First Month Total)** shows the one-time charges plus one month of recurring charges. **Split: due at signing, then monthly from go-live** shows what is due at signing, any balance due at go-live, and the monthly charge.

**Discount savings shown to the client**
: A quote setting: one line with the total savings, or two lines for one-time and recurring savings.

**Client page theme**
: The site-wide default look of client pages: **Light**, **Dark**, or **Match the client's device**. A client's own choice on the page wins.

## Approval and acceptance

**Approval**
: An internal check. When a quote breaks one of your **Pricing Governance** rules, an Admin or Manager must approve it before it can be finalized. Your client is not involved.

**Reason for your approvers**
: The explanation you type when you submit a quote for approval.

**Confirm Configuration**
: A button on the client's page. When a quote has choices, the client confirms their selection before they can accept.

**Acceptance**
: The client ticking the agreement box, clicking **Accept This Proposal**, entering their name and email, and confirming. QuoteOwl keeps a record of who accepted, when, and exactly what they accepted.

**Mark as accepted…**
: Recording an acceptance the client gave by phone, by email or in person. It has the same effect as the client accepting on the page.

**Acceptance Form Fields**
: Extra fields you define that the client fills in when accepting, such as a purchase order number.

**Terms & Conditions**
: Your terms, set under **Settings → Quotes** as a link or as text. The client's agreement sentence refers to them.

**Follow-up reminders** (nudges)
: Automatic reminder emails to the client while a quote is open. They are off for each quote until you switch them on.

**Hot** lead
: An open quote the client has opened three or more times in the last 48 hours. A warm lead has been opened once or twice in that time.

**Activity**
: The list of events on a quote, such as views.

**Outcome**
: A tag you put on a finished quote with **Tag Outcome**: **Won**, **Lost** or **No Decision**.

**E-signature** (ZohoSign)
: An optional signing step through Zoho Sign after the client accepts. The client's button then reads **Accept & Sign**.

## After acceptance

**Procurement order**
: The internal order created from an accepted quote, or by hand, listing what has to be bought and delivered.

**Item status**
: Where one item of an order stands: Pending, Ordered, Backordered, Shipped, Received (at our facility), Delivered (to client) or Setup Complete. The client sees "Arrived — Preparing" for an item you have received but not yet delivered.

**Vendor**
: A supplier you buy from, kept under **Vendors**. This is different from the vendor name on a vendor-billed line.

**Order tracker**
: A page with its own link where the client follows their order after accepting. It shows progress steps and the items you choose to show.

**Tracker steps**
: The stages on the order tracker. For a quote without a project, the starting set is Order Approved, Payment Received, In Progress, Shipping and Complete. For a quote with a project, the project's phases take the place of In Progress. You can edit the steps for each order.

**Payment link**
: A link to your own payment page, shown to the client as a pay button on the order tracker. QuoteOwl does not take payments itself.

## Syncro

**Sync**
: Bringing your customers and products from Syncro into QuoteOwl. It runs on a schedule and on demand.

**Orphaned**
: A product or client that is in QuoteOwl but no longer exists in Syncro.

**Syncro push**
: Creating the invoice, estimate or ticket in Syncro for an accepted quote.

**Syncro Push Log**
: The screen that lists every push, with its result and a **Retry** action for failed ones.

**Default Syncro Item**
: The Syncro product that custom lines are billed against, because a custom line has no Syncro product of its own.

**Revert to Syncro prices**
: A product you have re-priced in QuoteOwl keeps your cost and price when Syncro syncs. This action puts Syncro's figures back.

## Reseller quotes

**Reseller**
: A client marked **This client is a reseller**. A reseller quote is written for an end customer on the reseller's behalf, and the reseller is the one you bill.

**Reseller discount**
: The percentage off list price that a reseller pays.

**Earns**
: A line setting on a reseller quote. Ticked, the reseller is billed their discounted price and keeps the difference. Unticked, the line is pass-through: the reseller is billed what the customer pays.

## Settings and system

**Admin**, **Manager**, **Rep**
: QuoteOwl's three roles. They are separate from WordPress roles and are assigned under **Settings → Team**.

**View Cost**, **View All Quotes**, **Edit All Quotes**
: Per-user permissions that sit on top of the role.

**License**
: Your QuoteOwl license key, entered under **Settings → General**. Your site needs a saved key to look for updates.

**Release channel**
: Which updates your site receives. **Stable** is for production sites. **Beta** has new features that are still being tested.

**Getting Started checklist**
: The setup checklist at the top of the **FAQ & Setup** screen.

**Webhooks**
: Signed notifications QuoteOwl sends to another system when a quote is accepted.

**Settings Snapshots**
: Saved copies of your QuoteOwl configuration that you can restore. They cover settings, not quotes.

## Terms on the beta channel

These features are not on the stable channel yet.

### Payment card and Waiting steps

{% include beta.html since="1.22.53" %}

**Payment card**
: The card on the order tracker that tells the client "Payment due", "Partially paid — balance due" or "Paid", with the pay button.

**Waiting**
: The state of a tracker step that is still open although a later step is already done.

### Archived orders and client activity

{% include beta.html since="1.22.53" %}

**Archived** (procurement order)
: An order moved to the **Archived** tab of the Procurement list. Archiving an order also hides its client tracker link.

**Client activity**
: The panel on a procurement order that lists when the client opened their order tracker, when they clicked the pay button, and the tracker emails sent.

### Attachments and acknowledgements

{% include beta.html since="1.22.54" %}

**Attachment**
: A file attached to a quote or template. A file is **Internal only** unless you allow **Client can download**. Client-visible files appear in a **Documents** section on the client's page.

**Acknowledgement**
: A statement the client must tick for a particular line before they can accept, set with **Client must acknowledge this item**.

### Hidden section discounts

{% include beta.html since="1.22.57" %}

**Hidden from client** (section discount)
: A section discount whose **Show this discount to the client** box is unticked. The client pays the lower prices and sees no banner, no crossed-out prices and no saving for it. The builder marks the section's discount badge "hidden from client".

### Syncro push statuses

{% include beta.html since="1.22.58" %}

**Check Syncro**
: The status of a push that failed although Syncro may have created the record. Look at the customer in Syncro before you retry.

**Not Invoiced**
: The status of an estimate that is in Syncro but was never turned into an invoice.

**Dismiss**
: An action in the Syncro Push Log that takes one failed push off the sync errors when you have dealt with it yourself. Nothing is sent to Syncro.

## Related

- [Frequently asked questions]({{ "/docs/troubleshooting/faq/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
