---
title: "Dashboard figures: what each number means"
parent: Troubleshooting and FAQ
nav_order: 22
group: reports
description: Understand exactly how Quotes Sent, Quotes Viewed, Quotes Accepted, Win Rate, Avg Time to Accept and Hot Leads are counted, and whose quotes are included.
---

# Dashboard figures: what each number means

The row of tiles on the **Dashboard** is QuoteOwl's report on your quoting. This article defines each tile exactly, so you know what a number includes and what it leaves out.

## Whose quotes are counted

- If you can view all quotes (every Admin, and any user whose **Team** settings allow it), the figures cover every quote on the site.
- If you cannot view all quotes, the figures cover only the quotes you created.
- The tiles are for Admins and Managers. A Rep sees a message in place of the tiles.

Two people looking at the Dashboard at the same moment can therefore see different numbers. That is expected.

## The tiles

| Tile | How it is counted |
|---|---|
| **Quotes Sent** | The large number is how many different quotes were sent **this calendar month**. The small "all time" number under it is every quote that has ever been sent. A quote counts once, however many times it was sent, and it keeps counting after the client opens or accepts it. |
| **Quotes Viewed** | How many quotes have the status **Viewed** right now: the client has opened the quote and has not yet accepted it. When a quote is accepted or marked expired, it leaves this number. |
| **Quotes Accepted** | How many quotes have the status **Accepted** right now. |
| **Win Rate** | Accepted quotes divided by accepted plus expired quotes, as a percentage with one decimal. Quotes that are still open (draft, sent, viewed) are not part of the calculation. The tile shows `--` until at least one quote is accepted or expired. |
| **Avg Time to Accept** | The average time between a quote being sent and being accepted, in days with one decimal. It shows `--` until a sent quote has been accepted. |
| **Hot Leads** | How many open quotes (status **Sent** or **Viewed**) the client has opened three or more times in the last 48 hours. |
| **pipeline** (under Hot Leads) | The combined value of every open quote (status **Sent** or **Viewed**): its monthly total plus its one-time total. |

![QuoteOwl Dashboard with the six figure tiles numbered]({{ "/assets/images/screenshots/troubleshooting/dashboard-figures/01-figure-tiles.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*1 is quotes sent, 2 viewed, 3 accepted, 4 your win rate, 5 the average time to accept and 6 your hot leads.*
{: .qo-shot }

## Things that surprise people

**The month starts on UTC time.** "This month" for **Quotes Sent** begins at midnight UTC on the first of the month, not at midnight in your own time zone. A quote sent late on the last evening of a month may be counted in the next month.

**Win Rate only knows about quotes marked Expired.** A quote whose valid-until date has passed still counts as open until its status is **Expired**. If you never expire old quotes, your win rate stays higher than reality. Expire dead quotes from the Quotes list to keep the figure honest.

**The pipeline is the list value of each quote.** It adds each open quote's monthly and one-time totals as the quote stores them. It does not know which optional items or which option a client will pick, so it can be higher than what the client is currently shown. See [Totals on the client page differ from the quote builder]({{ "/docs/troubleshooting/totals-differ-from-builder/" | relative_url }}).

**Pipeline mixes monthly and one-time money.** One month of each recurring charge is added to the one-time charges. It is a size-of-pipeline indicator, not a revenue forecast.

**Archived quotes are still counted by status.** Archiving hides a quote from your lists; it does not change its status. An archived quote that was accepted is still in **Quotes Accepted**.

**Hot Leads counts opens through the client's own link.** Opens through the admin **Preview** or the review link, your team's own opens while signed in to QuoteOwl, and views you have untracked do not make a quote hot.

## Hot and warm badges on the Quotes list

The same rule puts a badge on open quotes in the Quotes list:

| Badge | Rule |
|---|---|
| **Hot** | Opened three or more times in the last 48 hours. |
| Warm | Opened once or twice in the last 48 hours. |

A quote that has not been opened in the last 48 hours has no badge.

## Is there a separate reports screen?

No. The Dashboard tiles, the activity panel on each quote, the figures on each template and the single-quote export are QuoteOwl's reporting. There is no spreadsheet export of all quotes. See [Exports, outcomes and template figures]({{ "/docs/troubleshooting/exports/" | relative_url }}).

## Related

- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
