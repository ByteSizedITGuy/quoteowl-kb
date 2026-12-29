---
title: Record an acceptance yourself
parent: After a quote is accepted
nav_order: 3
group: accepted
description: Mark a quote as accepted when the customer said yes by phone, by email or in person.
---

# Record an acceptance yourself

Use **Mark as accepted…** when a customer accepted a quote outside the quote page, for example on a call or by replying to your email. QuoteOwl records the acceptance in your name and runs the same follow-up as when a client accepts online.

## Before you start

- The quote must be finalized and its status must be Sent or Viewed.
- Save any unsaved changes first.
- The quote must not be past its expiry date. Revise an expired quote to issue a new offer.
- You can do this on your own quotes. On someone else's quote you need permission to view and edit all quotes.

{: .warning }
A recorded acceptance cannot be undone or edited.

## Steps

1. Open the quote in the quote builder.
2. In the action bar, click **Mark as accepted…**.

   ![Sent quote in the quote builder with the Mark as accepted button outlined in the action bar]({{ "/assets/images/screenshots/after-acceptance/record-acceptance-manually/01-mark-as-accepted-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *Mark as accepted... is in the bar at the top of a sent quote.*
   {: .qo-shot }

3. Under **How did the customer accept?**, choose **Phone call**, **Email**, **In person** or **Other**.
4. In **Date the customer accepted**, pick the date. It cannot be in the future.
5. Optional: in **Who at the customer accepted?**, type the person's name and role.
6. In **What happened?**, describe how the customer accepted, for example "Pat confirmed verbally on a call; PO to follow by email." This is required. It is saved with the record under your name and cannot be edited later.

   ![Mark as accepted window over the quote with the method, date, contact and note fields numbered]({{ "/assets/images/screenshots/after-acceptance/record-acceptance-manually/02-how-the-customer-accepted.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *1 is how they accepted, 2 the date, 3 who accepted (optional), 4 what happened. Then click Review.*
   {: .qo-shot }

7. If the quote has options and the customer did not take it exactly as offered, tick **The customer chose a different configuration than offered** and set what they chose: optional sections and items, the option in each choice, the term, and quantities. The same rules apply as when a client confirms their choices online.

   ![Mark as accepted window with the different configuration box ticked, choices for optional items and quantity below it, and Review]({{ "/assets/images/screenshots/after-acceptance/record-acceptance-manually/03-different-configuration.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Tick 1 only if the customer changed what you offered, set their choices below it, then click 2.*
   {: .qo-shot }

8. Click **Review**.
9. Read the summary, then click **Mark as accepted**.

### Items the customer must acknowledge
{% include beta.html since="1.22.56" %}

When the quote has items that need the client's acknowledgement, the dialog lists them. Tick each one the customer confirmed to you. The record says they were confirmed by the customer and recorded by your team.

## What happens next

- The quote becomes Accepted and your team gets the acceptance email. The email says the acceptance was recorded by you, how and on what date.
- The follow-up runs as usual: the procurement order, billing in Syncro if automatic push is on, the order tracker if the quote has it switched on, the webhook and reseller paperwork.
- **No signature request is sent**, even on a quote that requires a signature.

What is billed:

- If you did not set a configuration, the quote is billed **as offered**: the default choice for every option and term.
- If you set one, it is billed as you set it.

## What the record shows

The **Acceptance Details** panel on the quote reads "Accepted on the customer's behalf by {your name}", with the method, the date, the customer contact and your note. It states that a team member recorded it, not the client. No signature and no details of the customer's device are captured, because the customer did not accept on the page.

![Acceptance Details panel saying the quote was accepted on the customer's behalf, with method, date, contact and note]({{ "/assets/images/screenshots/after-acceptance/record-acceptance-manually/05-recorded-acceptance.png" | relative_url }}){: width="2720" height="2367" loading="lazy" }
*The panel shows that you recorded it, how, and your note.*
{: .qo-shot }

## If it is refused

| Message | What to do |
|---|---|
| "Only a sent quote can be accepted. Finalize and send it first." | Finalize the quote. |
| "This quote has already been accepted." | Nothing. The acceptance already exists. |
| "This quote is archived. Restore it before recording an acceptance." | Restore the quote. |
| "A newer version of this quote has been sent. Record the acceptance on the newest version instead…" | Open the newest version and record it there. |
| "This quote has been marked Expired and is closed. Revise it to issue a new offer." | Revise the quote. |
| A message about the configuration | The choices you set break one of the quote's rules, for example a quantity outside its range. Correct them. |

## Related

- [What happens when a client accepts]({{ "/docs/after-acceptance/what-happens-on-acceptance/" | relative_url }})
- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
