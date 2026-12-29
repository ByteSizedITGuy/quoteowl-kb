---
title: Live totals, the financial breakdown and savings
parent: What your client sees
nav_order: 9
group: figures
description: Explain every total and savings figure on the client page, and how each one changes as the client makes choices.
---

# Live totals, the financial breakdown and savings

The client page shows what the quote costs in several places, and all of them change together the moment the client ticks an item, changes a quantity, picks an option or picks a term. This article explains each figure so you can answer "what does this number mean?"

## Where totals appear

| Place | Where it is |
|---|---|
| The totals block | In the main column, after the items. The progress rail calls it **Investment**. |
| The side panel | On the right, on a computer. |
| **Next Steps** | A summary above the Accept button. |
| The bottom bar and **Investment Summary** panel | On a phone. |
| The acceptance dialog | Under **Investment Summary**, when the client clicks Accept. |

The same figures appear in each place. There is never a moment where one place shows an old total.

{: .note }
A quote that has a term pricing section has no totals block in the main column. Its totals are in the other places in the table, and the term pricing section shows its own totals for each term.

## The rows

| Row | Meaning |
|---|---|
| **One-Time** | The sum of the one-time items currently in the quote. |
| **Monthly Recurring** | The sum of the monthly items currently in the quote, shown with "/mo". The acceptance dialog labels this row **Monthly**. |
| **First Month Total** | One-time plus one month of the monthly charges. This is the headline figure on a quote with monthly charges. |
| **Total** | The headline figure on a quote with no monthly charges. |
| **Project Total** | A project you chose to price separately from the main total. Side panel only. |
| **Discount Savings** | What the discounts on the page take off. See below. |
| **Estimated vendor cost** | Items a vendor bills directly, with the note "Billed directly by the vendor — not included in this agreement". Never part of your totals. |

A row is left out when it would be zero and cannot change, for example **One-Time** on a quote with only monthly items.

![Client quote page with the totals block and the side panel in view, and the rows marked]({{ "/assets/images/screenshots/client-experience/totals-and-savings/01-totals-on-the-page.png" | relative_url }}){: width="2720" height="1948" loading="lazy" }
*1 is the totals block, 2 the First Month Total, 3 your note. 4 repeats the totals in the side panel, with the saving in 5.*
{: .qo-shot }

### What is counted

The totals count what is currently in the quote:

- an optional item only while it is ticked;
- only the selected option of a choose-one set;
- an optional section only while it is included;
- prices at the selected term.

An optional item that starts unticked is not in the total until the client ticks it. The total the client sees when they accept is the total that is recorded.

### The note under the totals

On a quote with both one-time and monthly charges, a short billing note can appear under the totals block. You set its wording in your settings or on the quote.

### Split totals

If you set the quote to show split totals, the combined headline is replaced by up to three rows: **Due at signing**, **Balance due at go-live** and **Monthly from go-live**. The phone's bottom bar then shows **Due at signing** while anything is due, and otherwise **Monthly from go-live**.

![Client quote page with Due at signing, Balance due at go-live and Monthly from go-live marked]({{ "/assets/images/screenshots/client-experience/totals-and-savings/02-split-totals.png" | relative_url }}){: width="2720" height="1958" loading="lazy" }
*1 is due at signing, 2 at go-live, and 3 each month from go-live. The totals after the items say the same.*
{: .qo-shot }

## Savings

### On an item

A discounted item shows its price before the discount, crossed out, above the price the client pays. It also shows a badge: a percentage such as **10% off**, an amount such as **$50.00 off**, or **Volume discount**.

### On a section

A section with a section discount shows a banner under its heading with your label and the saving, for example "Multi-Year Discount: Save $80.00/mo". When the saving is monthly the banner adds "You save $960.00/year".

### A section discount you chose not to show

{% include beta.html since="1.22.57" %}

When you untick **Show this discount to the client** on a section, the client pays the lower prices and the page does not present them as a discount:

- the section has no banner;
- the items the discount lowers show no crossed-out price and no unit price, only the quantity (for example "Qty 3") and the total;
- the discount is left out of the savings rows and of the **Save** figures in the **Financials breakdown**.

The totals are the same as with the discount shown. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

### On a term

A term pricing section shows what each term saves on its cards, and the side panel adds a line such as "You save $540.00/yr with 3-Year". See [Term pricing choices]({{ "/docs/client-experience/term-pricing/" | relative_url }}).

### The Discount Savings row

The side panel and the phone's summary show **Discount Savings** as a minus amount. You choose, per quote, between:

- one line, **Discount Savings**: all one-time savings plus one month of the monthly savings; or
- two lines, **Recurring Discount Savings** (per month) and **One-Time Discount Savings**.

Only discounts the client is shown are counted. The savings rows change as the client makes choices, and disappear when nothing currently in the quote is discounted.

## The Financials breakdown

The side panel has a **Financials breakdown** button. It opens a window headed **Financials breakdown**, "What you pay and save, by section."

For each section the window shows:

- a **Monthly** row and a **One-Time** row, as they apply, with the amount the client pays;
- beside a discounted amount, the price before the discount crossed out, and **Save** with the amount and a percentage;
- **Not included** and "adds" with an amount, for an optional section the client has switched off.

At the foot, under **Total**:

- **Total monthly** and **Total one-time**, each with its saving;
- **Due in the first month**, which equals the headline figure.

A project billed by time appears under **Project fees**. Vendor-billed items appear last, as **Estimated monthly** and **Estimated one-time**, apart from your totals.

The breakdown always reflects the client's current choices. Monthly savings and one-time savings are kept on separate rows and never added into one figure.

The client closes the window with the X, a click outside it or the Escape key.

{: .note }
The **Financials breakdown** button is in the side panel, which is shown on a computer. It is not in the phone layout.

## Related

- [How the Cost Summary looks to your client]({{ "/docs/client-experience/cost-summary/" | relative_url }})
- [Optional items and quantity changes]({{ "/docs/client-experience/optional-items-and-quantities/" | relative_url }})
- [Making discounts visible so savings sell]({{ "/docs/tips/make-discounts-visible/" | relative_url }})
- [Using options that start off without confusing totals]({{ "/docs/tips/default-off-options/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
