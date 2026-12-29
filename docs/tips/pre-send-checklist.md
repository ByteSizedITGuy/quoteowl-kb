---
title: A pre-send checklist
parent: Tips and tricks
nav_order: 8
group: sending
description: Run through these checks before you finalize a quote, because a finalized quote cannot be edited.
---

# A pre-send checklist

Finalizing a quote freezes it. After that, fixing a typo means revising the quote and sending a new version. Five minutes with this checklist before you click **Finalize & Generate Link** saves that.

Work through it with the quote open in the builder and **Preview** open in another tab.

## 1. The client and the dates

- **The right client is selected**, and the client record has the right email address. The quote email goes to the address on the quote when you finalize it.
- **The contact name is right.** The client page shows it as "Attn:" and the email greets them by it.
- **The title reads well to a client.** It is the main heading of the page.
- **The Issue Date is the date of the offer.** See [Backdating the issue date]({{ "/docs/tips/backdating-the-issue-date/" | relative_url }}).
- **The Expires date gives the client enough time.** After that day the link shows an expired notice with no prices.

![Top of the quote builder with the client, Issue Date and Expires fields numbered]({{ "/assets/images/screenshots/tips/pre-send-checklist/01-client-and-dates.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Check the client, 1, the issue date, 2, and the expiry date, 3, first.*
{: .qo-shot }

## 2. The lines

- **Prices are current.** If **Sync all from catalog** shows a count, review it. See [Keeping quote lines in step with your catalog]({{ "/docs/tips/keep-catalog-in-sync/" | relative_url }}).
- **Every line has the right billing type**, one-time or monthly. It decides which total the line lands in.
- **Quantities are right**, and adjustable quantities have a sensible **Min** and **Max**.
- **Descriptions are written for the client.** They appear on every item card.
- **Discounts are entered as discounts**, not as lowered prices, so the client sees the saving. See [Making discounts visible so savings sell]({{ "/docs/tips/make-discounts-visible/" | relative_url }}).
- **No section is empty.** An empty section is not shown to the client.

![The Line Items area with a Catalog changed badge, the toolbar sync button with a count and the line's sync icon numbered]({{ "/assets/images/screenshots/tips/pre-send-checklist/02-check-the-lines.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 marks a line whose catalog product changed. Click 2 to update all changed lines, or 3 to update just one.*
{: .qo-shot }

## 3. The choices

- **Each optional item and optional section starts the way you intend**, on or off. See [Using options that start off without confusing totals]({{ "/docs/tips/default-off-options/" | relative_url }}).
- **Nothing required is optional.** The client can accept without anything they are allowed to leave out.
- **Your recommended option is marked** in each choose-one group. It is the one selected when the client opens the page.
- **Your preferred term is the default** in each term pricing section.

## 4. The page, in Preview

Save, then click **Preview**.

- **Read the headline total.** It is the number the client will remember. Is it the total you expect for the starting configuration?
- **Try every choice.** Tick and untick each optional item, switch each optional section, pick each option and each term. Watch the totals and the savings rows.
- **Read every content block.** Check that each placeholder filled in and no sentence has a gap.
- **Check your logo and the client's logo** at the top.
- **Narrow the window to phone width.** Many clients open the email on a phone.
- **Switch to dark mode** with the button on the page, and check your logo is readable.
- **Read the acceptance area.** Is the terms and conditions link there, if you use one?

{: .note }
In Preview you cannot confirm or accept. Everything else behaves as it will for the client.

![Preview of the client page at Next Steps with the Admin Preview Mode banner and the faded Accept This Proposal button numbered]({{ "/assets/images/screenshots/tips/pre-send-checklist/03-preview.png" | relative_url }}){: width="2720" height="1700" loading="lazy" }
*Read the whole page in Preview the way your client will. 1 says it is a preview, and the accept button, 2, is switched off.*
{: .qo-shot }

## 5. Access and follow-up

- **Password**, if you set one: you have a way to give it to the client separately. QuoteOwl does not send it.
- **View limit**, if you set one: it is high enough for a client who opens the quote several times and forwards it to a colleague.
- **Follow-up reminders** are on or off as you intend for this client. See [Follow-up reminder etiquette]({{ "/docs/tips/follow-up-reminders/" | relative_url }}).
- **The order tracker** setting is as you intend, if you plan to share order progress after acceptance.

### Attachments and acknowledgements
{% include beta.html since="1.22.56" %}

- **Each attached file is marked correctly**, internal or client-visible. Only client-visible files appear under **Documents** on the client page.
- **Each item that needs an acknowledgement has the right statement.** The client must tick it to accept.

## 6. Finalize and send

1. Click **Finalize & Generate Link**. If the quote breaks one of your pricing rules, QuoteOwl asks for an internal approval first.

   ![Quote builder header with Preview, Save and Finalize & Generate Link numbered]({{ "/assets/images/screenshots/tips/pre-send-checklist/04-finalize.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *Preview, 1, one last time, then click Finalize & Generate Link, 2, which seals the quote.*
   {: .qo-shot }

2. Click **Preview** once more. This now shows the document exactly as the client will get it.
3. Click **Send Email to Client**, or copy the client link, the one marked **Tracked**, into your own message.

   ![Quote Finalized window over the quote, with the client link, Copy and Send Email to Client]({{ "/assets/images/screenshots/tips/pre-send-checklist/05-send-to-client.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Copy the tracked link with 1, or email the client from here with 2.*
   {: .qo-shot }

4. Tell the client what to do. For a quote with choices: "Make your selections, click **Confirm Configuration**, tick the box and click **Accept This Proposal**."

{: .tip }
Want a colleague to read it first? Create a review link after finalizing. It shows the same page, cannot be accepted from, and does not mark the quote as viewed. See [Using the review link to check a quote]({{ "/docs/tips/review-link/" | relative_url }}).

## If you spot a mistake after sending

You cannot edit a sent quote. Click **Revise Quote**, fix the new version and send it. The client's old link will take them to the new version. See [When to revise and when to clone]({{ "/docs/tips/revise-or-clone/" | relative_url }}).

## Related

- [Previewing what your client will see]({{ "/docs/client-experience/previewing/" | relative_url }})
- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [How to read your quote]({{ "/docs/client-experience/how-to-read-your-quote/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
