---
title: Right after acceptance
parent: What your client sees
nav_order: 15
group: accepting
description: Know what a client sees the moment they accept, what the accepted page keeps as the record, and who is emailed.
---

# Right after acceptance

The moment a client accepts, the quote page changes into a confirmation and a record of what was agreed. This article describes what the client sees then and on later visits, and which emails are sent.

## The moment of acceptance

1. The client clicks **I Accept** in the acceptance dialog.
2. The button reads "Processing…".
3. The page reloads and shows the accepted quote.

If you use Zoho Sign for the quote, the dialog stays open and moves on to signing instead. See [Signing with Zoho Sign]({{ "/docs/client-experience/signing-with-zoho-sign/" | relative_url }}).

## The accepted page

The same link now opens the accepted page. From top to bottom it shows:

1. **A banner** in place of the usual header: a check mark, **Proposal Accepted**, and "Accepted on" with the date.
2. **Your Overview content blocks**, if the quote has any.
3. **Your confirmation**: the heading and message you set, and a button when you set one up, for example a link to book an onboarding call. The button opens in a new tab.
4. **Your contact details**: email address, phone number and address, unless you switched them off.
5. **View Proposal Details**, a fold-out that holds the whole quote as accepted.

![Accepted client page with the Proposal Accepted banner, the confirmation message, View Proposal Details and the Accepted marker numbered 1 to 4]({{ "/assets/images/screenshots/client-experience/after-acceptance/01-accepted-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The client sees that the proposal is accepted, 1, your confirmation message, 2, and the quote folded below it, 3. Accepted, 4, replaces the button.*
{: .qo-shot }

In the side panel and on the phone's bottom bar, the Accept button is replaced by an **Accepted** marker.

You set the confirmation heading, message, button and contact details under **Settings** → **Quotes** → **Confirmation Page**.

![Settings page on the Quotes tab with the Confirmation Page card marked]({{ "/assets/images/screenshots/client-experience/after-acceptance/02-confirmation-page-settings.png" | relative_url }}){: width="2720" height="2031" loading="lazy" }
*On the Quotes tab, 1, the boxes at 2 hold the heading, message and button your client sees after accepting.*
{: .qo-shot }

## The record of what was agreed

**View Proposal Details** opens the quote as the client accepted it:

- the Cost Summary, when the quote has one, with the accepted figures;
- the items the client took. Optional items they left out, options they did not choose and optional sections they declined are not shown;
- the option the client chose in a choose-one set;
- an optional section the client included, labelled **Optional · included**;
- the totals for the accepted configuration;
- your content, ROI figures, notes and terms;
- a **Next Steps** block that reads **Proposal Accepted** with the date and a **View acceptance details** fold-out.

The accepted page is a record. Nothing the client does on it changes what was accepted.

{: .note }
The accepted page shows what the client accepted, not everything you offered. This is also what is billed.

### Acknowledged items
{% include beta.html since="1.22.56" %}

An item the client acknowledged at acceptance carries an **Acknowledged** badge and the statement they ticked, in the words they saw.

### Attached documents
{% include beta.html since="1.22.56" %}

When the quote has files the client may download, the **Documents** section is also inside **View Proposal Details**, so the client can come back for the files. See [How clients download attachments]({{ "/docs/client-experience/attachments/" | relative_url }}).

### Choose-one sets on an accepted quote
{% include beta.html since="1.22.56" %}

From version 1.22.56 the option the client took is labelled **Selected option** and marked in the same green as on the open quote, and option cards on an accepted quote do not respond to clicks.

In rare cases the accepted page cannot show the client's exact choices and shows the quote as it was offered instead. It then labels choose-one sets **Options as offered** rather than marking an option as selected.

## Who is emailed

| Email | Sent to | When |
|---|---|---|
| Acceptance notification | The person who created the quote, and the addresses on your acceptance notification list | Straight after acceptance |
| Signature request, from Zoho Sign | The client | Only when the quote uses Zoho Sign and the signing document could not be opened on the quote page. A client who signs on the page gets no request by email. |
| Copy of the signed document | The people you chose under your Zoho Sign settings, which can include the signer | After the document is signed, when you switched this on. It is off by default. |
| Order tracker email | The client | When you send it from the procurement order |

The acceptance notification tells your team who accepted and when. It contains no prices.

{: .important }
QuoteOwl does not send the client an automatic "thank you" email when they accept. The confirmation the client gets is the accepted page itself. If you want the client to have something in their inbox, send them a note, the PDF or the order tracker link.

## What happens next on your side

Acceptance starts your follow-up work: billing records in Syncro when you have that switched on, a procurement order, and the order tracker when you enabled it for the quote. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

## Things clients ask

**"Can I undo it?"** No. The dialog says so before they accept: "This acceptance is binding and cannot be undone." To change what was agreed, you revise the quote and send a new version.

**"Can I get a copy?"** The link keeps working as the record, and the client can print the page after opening **View Proposal Details**. You can also download the PDF from the quote in QuoteOwl and send it. See [Printing and the PDF]({{ "/docs/client-experience/printing-and-pdf/" | relative_url }}).

**"The link stopped working."** An accepted quote stays open after its expiry date passes. It stops opening if you archive the quote. On the stable release it also stops opening when the quote has a view limit and the client has used it up.

### View limits and passwords on an accepted quote
{% include beta.html since="1.22.58" %}

From version 1.22.58 a view limit stops applying once the quote is accepted. The client can open the accepted page as often as they like. If the quote has a password, the client still needs it.

## Related

- [The acceptance dialog]({{ "/docs/client-experience/acceptance-dialog/" | relative_url }})
- [Signing with Zoho Sign]({{ "/docs/client-experience/signing-with-zoho-sign/" | relative_url }})
- [The order tracker page]({{ "/docs/client-experience/order-tracker/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
- [The confirmation page]({{ "/docs/settings/confirmation-page/" | relative_url }})
- [What happens when a client accepts]({{ "/docs/after-acceptance/what-happens-on-acceptance/" | relative_url }})
- [The acceptance email]({{ "/docs/after-acceptance/acceptance-notifications/" | relative_url }})
