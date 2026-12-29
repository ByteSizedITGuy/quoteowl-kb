---
title: "Exports, outcomes and template figures"
parent: Troubleshooting and FAQ
nav_order: 23
group: reports
description: Export a quote as a data file, tag quotes as won or lost, read a template's win rate, and save a copy of your settings.
---

# Exports, outcomes and template figures

Besides the Dashboard tiles, QuoteOwl gives you four ways to get information out or keep a record: a data export of a single quote, outcome tags on finished quotes, figures for each template, and snapshots of your settings.

## Export a quote as a JSON file

**Export JSON** saves every fact and figure of one quote in a structured data file. Use it to review a quote in another tool or to keep a full record. It is an internal document, not something to send to a client.

Anyone who can open the quote can export it.

1. Open the quote and save any changes. The export reads the saved quote, so the button is off while there are unsaved changes.
2. Click **Export JSON** in the action bar.
3. Read the warning. The file contains every line, option, price, discount and total, including options the client did not choose and figures the client never sees. If you are allowed to see cost, it includes your costs and margins. On a reseller quote it includes the reseller's prices.
4. Type `internal use only` in the box to confirm. Capital letters do not matter.

   ![Window titled Export contains internal information with the confirmation box and Export JSON button, over the quote builder]({{ "/assets/images/screenshots/troubleshooting/exports/01-export-json-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *Type the phrase in 1, then click Export JSON, 2.*
   {: .qo-shot }

5. Click **Export JSON**. Your browser downloads a file named after the quote number.

{: .warning }
The file is for internal use only. Do not share it with your client, a reseller or any other third party.

The file never contains the client's link to the quote.

There is no spreadsheet (CSV) export button in QuoteOwl. For a client-ready document, use **PDF** on the quote instead.

## Tag a quote as won or lost

Outcome tags record how a quote ended and why.

1. Open a quote that is **Accepted** or **Expired**.
2. Click **Tag Outcome**. (It reads **Update Outcome** once an outcome is set.)
3. Choose **Won**, **Lost** or **No Decision**.
4. Optionally give a reason. Pick a suggested reason, such as "Price too high" or "Chose competitor", or type your own.
5. Click **Save Outcome**.

The outcome appears as a badge at the top of the quote and on its row in the Quotes list.

Two things to know:

- There is no separate win/loss report screen. Outcomes are shown on the quotes themselves and in each template's figures.
- The **Win Rate** tile on the Dashboard does **not** use these tags. It is worked out from quote statuses: accepted quotes divided by accepted plus expired quotes. See [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }}).

## Figures for a template

Each template has its own figures. Open **Templates**, then open a template.

| Figure | Meaning |
|---|---|
| **Times Used** | How often the template was used to start a quote, by anyone. |
| **Last Used** | When it was last used, by anyone. |
| **Quotes Created** | How many quotes were created from it. |
| **Won** / **Lost** | How many of those quotes carry the outcome tag **Won** or **Lost**. |
| **Win Rate** | Won divided by Won plus Lost. Quotes tagged **No Decision**, and quotes with no tag, are not counted. |

Below the figures, **Recent Quotes** lists quotes made from the template with their status and outcome.

If you cannot view all quotes, the quote counts, the win rate and the list cover only your own quotes, and the heading reads **Your Quotes Created**. **Times Used** and **Last Used** always count everyone's.

Because this win rate depends on outcome tags, it is only as good as your tagging. Tag every finished quote if you want to compare templates.

## Activity on a single quote

The **Activity** panel in the quote builder is the record of what happened to one quote: each time the client opened it, when the email was sent, and when it was accepted. The line at the top, for example "Viewed 3 times · last 2 hours ago", counts opens through the client link only. Your own opens while signed in, opens through the review link, and views you have untracked are listed but not counted.

## Save and restore your settings

A settings snapshot is a saved copy of your QuoteOwl configuration, kept on your site. Take one before you make large changes to your settings.

Only QuoteOwl Admins can use snapshots.

1. Go to **Settings → System → Settings Snapshots**.
2. Click **Take Snapshot**.
3. To go back to it later, click **Restore** on its row and confirm. Your current settings are overwritten.
4. To remove a snapshot, click **Delete** and confirm. This cannot be undone.

A snapshot covers **settings only**:

- It does not contain quotes, clients, products, templates or any other records. It is not a backup of your data. Use your normal website backup for that.
- It does not contain your saved credentials, such as the license key or the Syncro API key.
- It is not a file you download.

## Related

- [Export a quote as JSON]({{ "/docs/quotes/export-a-quote/" | relative_url }})
- [Outcomes: won, lost, no decision]({{ "/docs/quotes/outcomes/" | relative_url }})
- [Settings snapshots]({{ "/docs/settings/settings-snapshots/" | relative_url }})
- [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
