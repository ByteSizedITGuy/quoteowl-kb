---
title: Backdating the issue date
parent: Tips and tricks
nav_order: 10
group: sending
description: Set a quote's issue date to the day you actually made the offer, and understand what follows from it.
---

# Backdating the issue date

Sometimes you agree a price on a call and write the quote up days later. The quote should carry the date of the offer, not the date you typed it. The **Issue Date** field is for this.

## How to set it

1. Create the quote and save it. The date fields appear once the quote has been saved.
2. In the quote builder, find **Issue Date**.
3. Pick the date you made the offer.
4. Save.

![Top of the quote builder with Issue Date, quote number, Expires and Save numbered]({{ "/assets/images/screenshots/tips/backdating-the-issue-date/01-issue-date-field.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Set Issue Date, 1, to the day you made the offer. 2 takes that date, 3 may need a change, then click Save, 4.*
{: .qo-shot }

The builder describes the field as: "The date the client sees, and the date in the quote number. Set it back if you quoted verbally before writing this up."

## What the issue date changes

| Thing | Effect |
|---|---|
| The date on the client page | The header shows **Issued** with this date. |
| The date on the PDF | The same date. |
| The quote number | The quote number begins with the issue date, so it changes to match until the quote is finalized. |
| The expiry date | Your standard validity period is counted from the issue date. |
| Date placeholders in content blocks | They use the issue date. |

![Client quote page with the header, progress rail, item cards and side panel numbered 1 to 5]({{ "/assets/images/screenshots/tips/backdating-the-issue-date/02-issued-on-client-page.png" | relative_url }}){: width="2720" height="2317" loading="lazy" }
*The client sees the date you chose at the top of the page, 2, with the expiry date below it.*
{: .qo-shot }

## Tips

### Check the expiry after backdating

Because validity is counted from the issue date, backdating shortens the time the client has left. A quote backdated three weeks with a 30-day validity period has about a week to run.

If that is not what you want, set **Expires** yourself. A date you set there stays as you set it. To go back to the standard period, clear the field; the builder notes: "Clear this to go back to your standard validity period, counted from the issue date."

{: .warning }
A quote stays open through its expiry day and closes the next day. After that the client link shows an expired notice with no prices, and the quote cannot be accepted. Do not backdate so far that the quote is already expired when you send it.

### Do it before you finalize

The issue date, the expiry date and the quote number are part of the finalized quote. Once the client has the quote they cannot be edited. To change a date on a sent quote, revise it and send the new version.

### Use the real date

The issue date is a statement to your client about when you made the offer. Set it to the day you actually quoted.

### Your own records are separate

QuoteOwl keeps its own record of when the quote was created, for your activity history and reports. Backdating the issue date does not alter that.

## Related

- [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }})
- [When to revise and when to clone]({{ "/docs/tips/revise-or-clone/" | relative_url }})
- [A pre-send checklist]({{ "/docs/tips/pre-send-checklist/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
