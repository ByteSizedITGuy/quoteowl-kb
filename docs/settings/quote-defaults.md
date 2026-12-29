---
title: Quote defaults
parent: Settings and administration
nav_order: 3
group: quotes
description: Set how long quotes stay open and how totals, savings, item cards, notes, attachments and view limits start out on every new quote.
---

# Quote defaults

Quote defaults are the starting values every new quote gets. Set them once so your team does not have to set them quote by quote. Almost all of them can still be changed on an individual quote in the builder.

All of these are on **QuoteOwl → Settings → Quotes**. Each card has its own **Save** button.

## Before you start

You have the QuoteOwl **Admin** role.

{: .note }
A default never changes a quote that has already been sent. Each section below says whether it also leaves existing drafts alone.

## Quote Validity

How long a new quote stays open.

1. In the **Quote Validity** card, enter a whole number in **Valid for (days)**.
2. Click **Save**.

- The default is **30** days. The largest value is 730.
- Enter **0** if your quotes never expire.
- The period is counted from the quote's issue date, not from the day it was typed in. If you backdate a quote's issue date, its expiry moves with it, unless you set the expiry date by hand.
- Changing the period does not affect quotes that already exist.
- A quote's own **Expires** date can be changed in the builder until the quote is finalized.

**What your client sees:** the expiry date is shown on the quote page and on the PDF. A quote stays open through the end of its expiry day. After that the client link shows a notice that the quote has expired, without the quote or its prices, and the quote cannot be accepted. To offer it again, revise the quote.

## Totals Shown to the Client

How a quote presents what the client pays.

| Option | The client sees |
|---|---|
| **One combined total (First Month Total)** | One combined figure, labelled as the first month's total. |
| **Split: due at signing, then monthly from go-live** | The deposit (or the whole one-time total, if there is no deposit) as due at signing, any remaining one-time balance as due at go-live, and the monthly charge from go-live. |

This changes the display only. Invoicing is the same either way. Each quote can choose differently in the builder. Changing the default does not affect quotes already sent.

![Settings on the Quotes tab with the validity days and the two totals choices numbered]({{ "/assets/images/screenshots/settings/quote-defaults/01-quote-validity-and-totals.png" | relative_url }}){: width="2720" height="2017" loading="lazy" }
*On the Quotes tab, 1, set how many days quotes stay open, 2, and whether clients see one total or a split, 3.*
{: .qo-shot }

![Client quote page with the amount due at signing and the monthly amount shown separately]({{ "/assets/images/screenshots/settings/quote-defaults/02-split-totals-on-client-page.png" | relative_url }}){: width="2720" height="1958" loading="lazy" }
*With split totals, the client sees what is due at signing, 1, at go-live, 2, and each month from go-live, 3.*
{: .qo-shot }

## Discount Savings Shown to the Client

How a new quote shows what the client saves through discounts. Choose under **Default for new quotes**:

| Option | The client sees |
|---|---|
| **One line: total discount savings** | One savings figure. |
| **Two lines: one-time savings and recurring savings** | What they save on one-time charges and on monthly charges, separately. |

Only discounts you chose to show the client are counted. Display only: prices and invoices are unchanged. Each quote can change this in the builder until it is sent. New quotes start with the default; existing quotes keep their own setting.

## Item Cards on the Client Page

How a new quote lays out its item cards on a wide screen. Choose under **Default for new quotes**:

- **Two cards per row**
- **One full-width card per row**

On a phone, and on paper, every card is full width either way. Each quote, and each section within a quote, can change this in the builder until the quote is sent. New quotes start with the default; existing quotes keep their own setting.

![Settings on the Quotes tab with the discount savings and item card choices numbered]({{ "/assets/images/screenshots/settings/quote-defaults/03-savings-and-item-cards.png" | relative_url }}){: width="2720" height="2100" loading="lazy" }
*1 sets how a new quote shows the client's savings. 2 sets one or two item cards per row.*
{: .qo-shot }

![Client quote page with item cards laid out two to a row]({{ "/assets/images/screenshots/settings/quote-defaults/04-two-cards-per-row.png" | relative_url }}){: width="2720" height="1958" loading="lazy" }
*Two cards per row, 1. The other numbers are the two savings lines, 2, the split totals, 3, and the note under the totals, 4.*
{: .qo-shot }

![The same client quote page with each item card across the full width]({{ "/assets/images/screenshots/settings/quote-defaults/05-one-card-per-row.png" | relative_url }}){: width="2720" height="1861" loading="lazy" }
*The same quote with one full-width card per row, 1. 2 is one savings line and 3 is one combined total.*
{: .qo-shot }

## Quote Attachments

{% include beta.html since="1.22.56" %}

How large the files attached to a quote may be. A quote can carry up to 5 files.

| Field | Default | Largest allowed |
|---|---|---|
| **Largest single file (MB)** | 10 | 25 |
| **Total per quote (MB)** | 25 | 100 |

1. Enter whole numbers of megabytes. The per-quote total cannot be smaller than the per-file limit.
2. Click **Save**.

![Settings on the Quotes tab with the two file size limits and the Save button numbered]({{ "/assets/images/screenshots/settings/quote-defaults/06-quote-attachments.png" | relative_url }}){: width="2720" height="2270" loading="lazy" }
*1 limits the size of one file and 2 the total for a quote. Click Save, 3.*
{: .qo-shot }

- A changed limit applies to the next upload. Files already attached stay.
- If your server accepts smaller uploads than the per-file limit you set, the card says so. Larger files are then refused by the server before QuoteOwl sees them; ask your host to raise the upload limit.
- The card also explains how attached files are kept private on your server. If it shows a step for your web server, follow it.

**What your client sees:** files you mark as downloadable by the client are listed as links on the quote page. Attachments are never sent by email.

## Note Under Totals

A short note shown under the totals when a quote has both one-time and monthly charges, for example to explain when monthly billing starts.

1. In the **Note Under Totals** card, type the note in **Default note** (up to 500 characters).
2. Click **Save**.

Leave it blank to show no note. Each quote can use its own wording instead. Changing the default does not affect quotes already sent.

![Settings on the Quotes tab with the default note box and Save button numbered]({{ "/assets/images/screenshots/settings/quote-defaults/07-note-under-totals.png" | relative_url }}){: width="2720" height="1290" loading="lazy" }
*On the Quotes tab, 1, write the note clients see under the totals, 2, then Save, 3.*
{: .qo-shot }

## Security Defaults: the view limit

A view limit is the number of times a quote's client link can be opened. Once the limit is reached, the link stops showing the quote.

1. In the **Security Defaults** card, enter a number in **Default View Limit**, or click a preset: **Unlimited**, **10**, **25** or **50**.
2. Click **Save Settings**.

Set **0** or **Unlimited** for no limit. New quotes start with this limit. The limit of a single quote can be changed in the builder, where you can also set a viewer password for that quote.

{: .warning }
Every opening of the client link counts, including the client reopening it from their email and forwarding it to colleagues. A low limit can lock a genuine client out. If you use one, tell your team how to raise it on a quote. Use the **Review link** or **Preview**, not the client link, when you want to look at a quote yourself: those do not count.

![Settings on the Quotes tab with the view limit box, its presets and Save Settings numbered]({{ "/assets/images/screenshots/settings/quote-defaults/08-view-limit.png" | relative_url }}){: width="2720" height="1354" loading="lazy" }
*Limit how many times a new quote can be opened, 1, or pick a preset, 2. Click Save Settings, 3.*
{: .qo-shot }

### Accepted quotes
{% include beta.html since="1.22.58" %}

From version 1.22.58 a view limit stops applying once the quote is accepted. On the stable release it keeps counting, so a low limit can also lock a client out of the quote they accepted.

## Defaults set elsewhere

| Default | Where |
|---|---|
| Light or dark client pages | [Client page theme]({{ "/docs/settings/client-page-theme/" | relative_url }}) |
| Cost Summary display | [Cost Summary categories and defaults]({{ "/docs/settings/cost-summary-settings/" | relative_url }}) |
| Reminder emails | [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}) |
| Terms | [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }}) |
| Extra acceptance fields | [Acceptance form fields]({{ "/docs/settings/acceptance-form-fields/" | relative_url }}) |
| Approval rules | [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }}) |

## Related

- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
