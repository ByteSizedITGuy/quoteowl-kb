---
title: Item acknowledgement
parent: Building and sending quotes
nav_order: 20
group: sections
description: Require the client to tick a statement for a specific item before they can accept the quote.
beta: true
beta_since: "1.22.56"
---

# Item acknowledgement

{% include beta.html since="1.22.56" %}

Some items come with a condition the client must knowingly agree to: a non-refundable licence, a minimum contract term, hardware with a restocking fee, a service that excludes something. Item acknowledgement puts a statement on that item, and the client must tick it before they can accept the quote.

## Require an acknowledgement

1. On the line, click **Item options (optional, qty range, bundle)**.
2. Tick **Client must acknowledge this item**.
3. In **Statement the client ticks**, write the statement, for example "I understand this licence is billed annually and cannot be refunded." Leave it blank to use the default: "I have read this item and accept its terms."

![Item options open on a line, with the options icon, acknowledgement box, statement and character counter numbered]({{ "/assets/images/screenshots/quotes/item-acknowledgement/01-require-acknowledgement.png" | relative_url }}){: width="2720" height="1798" loading="lazy" }
*1 opens Item options, 2 is Client must acknowledge this item, 3 is the statement the client ticks, 4 counts its characters.*
{: .qo-shot }

The statement is plain text, up to 500 characters. A counter shows how many you have used.

Do this while the quote is a draft. The statement becomes part of the client's copy when you finalize.

## What the client sees

1. On the quote page, the item is marked **Acknowledgement required**, with your statement.

   ![The client's quote page with an Acknowledgement required label and a statement on one item]({{ "/assets/images/screenshots/quotes/item-acknowledgement/02-client-label.png" | relative_url }}){: width="2720" height="1688" loading="lazy" }
   *1 is the Acknowledgement required label, 2 is your statement.*
   {: .qo-shot }

2. When the client clicks Accept, the acceptance step lists every flagged item that is part of their quote, each with its statement and a checkbox.
3. The **I Accept** button (**Accept & Sign** when the quote requires a signature) stays unavailable until every one is ticked.

![The Confirm Acceptance window with an unticked statement and the unavailable I Accept button numbered]({{ "/assets/images/screenshots/quotes/item-acknowledgement/03-acceptance-step.png" | relative_url }}){: width="2720" height="1932" loading="lazy" }
*1 is the statement the client has to tick, 2 is I Accept, which stays unavailable until every box is ticked.*
{: .qo-shot }

Only items the client is actually taking are listed. If a flagged item is optional and the client has switched it off, or it sits in an option they did not choose, they are not asked about it.

The statement is also printed on the PDF.

## The record you get

When the client accepts, QuoteOwl records which statements they ticked, in the words they saw. That record appears:

- on the accepted quote page and its PDF,
- in the acceptance notification email to your team,
- in the acceptance record in the quote builder, and
- in the outgoing webhook, if you use one.

See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

![Acceptance Evidence on an accepted quote with the acknowledged item and its statement outlined]({{ "/assets/images/screenshots/quotes/item-acknowledgement/04-acceptance-record.png" | relative_url }}){: width="2720" height="2367" loading="lazy" }
*The acceptance record keeps each statement as the client saw it.*
{: .qo-shot }

## Where it is not available

An item cannot require an acknowledgement when it is in:

- a **term pricing** section, or
- a **project** or **phase**.

The control explains this on the line. Move the item to an ordinary section to require an acknowledgement.

If a line that requires an acknowledgement would not be shown to the client at all, QuoteOwl refuses to finalize the quote and tells you which line. Fix the line's section, or switch the acknowledgement off.

## Tips

- Keep the statement to one clear sentence. The client reads it in the acceptance step, next to a checkbox.
- For terms that apply to the whole quote rather than one item, use your terms and conditions and acceptance form fields instead. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).
- If the client accepts by phone or email and you record the acceptance yourself, see [Record an acceptance yourself]({{ "/docs/after-acceptance/record-acceptance-manually/" | relative_url }}).

## Related

- [Optional items and adjustable quantities]({{ "/docs/quotes/optional-items-and-quantities/" | relative_url }})
- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
