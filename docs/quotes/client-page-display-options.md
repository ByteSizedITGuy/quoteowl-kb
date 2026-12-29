---
title: Display options for the client page
parent: Building and sending quotes
nav_order: 22
group: content
description: Choose per quote how totals, savings, item cards and the note under the totals appear to the client.
---

# Display options for the client page

Four settings in the quote builder change how a quote is presented to the client without changing any price: how the totals are stated, how discount savings are stated, how item cards are laid out, and the note under the totals.

They appear in the top part of the builder after the quote has been saved once. Each one starts from a site-wide default that your administrator sets in **Settings**; see [Settings and administration]({{ "/docs/settings/" | relative_url }}).

![The four client page display settings in the top part of the builder, numbered one to four]({{ "/assets/images/screenshots/quotes/client-page-display-options/01-four-display-settings.png" | relative_url }}){: width="2720" height="1607" loading="lazy" }
*1 Note under totals, 2 Totals shown to the client, 3 Discount savings shown to the client, 4 Item cards on the client page.*
{: .qo-shot }

## Totals shown to the client

| Choice | What the client sees |
|---|---|
| **Use the default from Settings** | Whatever your site default is. |
| **One combined total (First Month Total)** | The one-time charges and the first month's charge as a single figure. |
| **Split: due at signing, then monthly from go-live** | The deposit as due at signing, any remaining one-time balance as due at go-live, and the monthly charge from go-live. If the quote has no deposit, the whole one-time total is due at signing. |

This is presentation only. What is billed does not change.

### Worked example

A quote has $3,000.00 of one-time charges, $1,200.00 a month, and a deposit line of $1,000.00.

- **Combined:** a first month total of $3,000.00 + $1,200.00 = **$4,200.00**.
- **Split:** **$1,000.00** due at signing, **$2,000.00** due at go-live, then **$1,200.00** a month.

{: .note }
If the deposit is larger than the one-time total, the totals bar warns you. On a split-totals quote the client is asked for the full deposit at signing.

## Discount savings shown to the client

| Choice | What the client sees |
|---|---|
| **One line: total discount savings** | A single savings figure. |
| **Two lines: one-time savings and recurring savings** | What they save on one-time charges and on monthly charges, separately. |

Example: discounts take $300.00 off the one-time charges and $50.00 off the monthly charges. With one line the client sees a saving of $350.00. With two lines they see $300.00 one-time and $50.00 recurring.

![Client quote page with items two to a row, two savings lines, separate signing and monthly totals and a note]({{ "/assets/images/screenshots/quotes/client-page-display-options/02-client-page-split-two-cards.png" | relative_url }}){: width="2720" height="1958" loading="lazy" }
*1 is two cards per row, 2 shows savings on two lines, 3 splits the totals into signing, go-live and monthly, 4 is the note under the totals.*
{: .qo-shot }

## Item cards on the client page

On a computer screen the client's page shows each line item as a card.

| Choice | Layout |
|---|---|
| **Two cards per row** | Compact. Good for many short items. |
| **One full-width card per row** | Roomier. Good for items with long descriptions. |

On a phone every card is full width either way.

![Client quote page with one full-width item card per row, one Discount Savings line and a single First Month Total]({{ "/assets/images/screenshots/quotes/client-page-display-options/03-client-page-combined-full-width.png" | relative_url }}){: width="2720" height="1861" loading="lazy" }
*The same quote: 1 is one full-width card per row, 2 one savings line, 3 one combined total.*
{: .qo-shot }

The quote's setting is the default for every section. To give one section its own layout, click **Edit section** and set **Item cards on the client page** there.

![The edit form of a section in the Line Items area with the Item cards on the client page setting outlined]({{ "/assets/images/screenshots/quotes/client-page-display-options/04-section-item-cards.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*Edit a section to give it its own card layout here.*
{: .qo-shot }

Some sections do not use the setting:

- A project lists its deliverables in a timeline, not as cards.
- A single-select section always lists its options one per row.
- A section group holds no cards of its own. Set the layout on each option. While the group offers two or more options, the chosen option's items are listed one per row.

## Note under totals

A short note, such as when monthly billing starts, shown under the totals **when a quote has both one-time and monthly charges**.

| Choice | Result |
|---|---|
| **Use the default from Settings** | Your site's standard note. |
| **Write a note for this quote** | A box appears. Type up to 500 characters, for example "Monthly billing starts on the first of the month after go-live." |
| **Don't show a note** | No note on this quote. |

## When these can be changed

All four belong to the client's copy of the quote, so they are fixed when the quote is finalized. The savings and card layout settings then read "Fixed when the quote was sent. Revise the quote to change it." To change any of them after that, [revise the quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).

A revision or a clone starts with the same choices as the quote it came from.

## Other things that shape the client's page

- [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }}) puts a headline and chart at the top.
- [Content blocks]({{ "/docs/quotes/content-blocks-in-a-quote/" | relative_url }}) and [ROI blocks]({{ "/docs/quotes/roi-blocks/" | relative_url }}) add text and a business case.
- The client's logo is uploaded in the builder; see [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }}).
- Your own branding, colours and the page's light or dark theme are set site-wide. See [Settings and administration]({{ "/docs/settings/" | relative_url }}) and [What your client sees]({{ "/docs/client-experience/" | relative_url }}).
