---
title: A tour of the quote builder
parent: Building and sending quotes
nav_order: 3
group: start
description: Learn what every part of the quote builder screen is for, from the header fields to the totals bar, and how saving works.
---

# A tour of the quote builder

The quote builder is the screen where you put a quote together. This article walks down the screen from top to bottom and links to the article for each part.

Open it by clicking a quote's title on the **Quotes** screen, or by creating a new quote.

![The whole quote builder with its header, quote details, line items and totals bar numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/01-whole-builder.png" | relative_url }}){: width="2720" height="2309" loading="lazy" }
*From top to bottom: the header and its buttons, 1, the quote details, 2, the line items, 3, and the totals bar, 4, which stays in view.*
{: .qo-shot }

## The header

- **← Back to Quotes.** If you have unsaved changes, QuoteOwl asks **Leave without saving?** first.
- **New Quote** or **Edit Quote**, with the version (for example **v2**) when the quote is a revision.
- **Auto-push** (after the first save). Choose **Auto-push: Default**, **Auto-push: Skip** or **Auto-push: Force** to follow or override your Syncro auto-push setting for this one quote. See [Integrations]({{ "/docs/integrations/" | relative_url }}).
- **E-Signature** (only when Zoho Sign is connected). Choose **E-Signature: Default**, **E-Signature: Required** or **E-Signature: Disabled** for this quote. Once the client has the quote this is fixed; revise the quote to change it.
- **The action bar.** The same buttons appear at the top and at the bottom of the screen, so you never have to scroll for them. See [The action bar](#the-action-bar) below.

![The top of the quote builder with the back link, auto-push list and action buttons numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/02-header.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 goes back to the list, 2 is the auto-push choice for this quote, 3 holds the main actions.*
{: .qo-shot }

## Messages under the header

- A red bar when a save failed, with a **Retry** button. See [Saving](#saving).
- An amber bar once the quote is finalized: the quote is sealed, and you use **Revise Quote** to change it. See [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }}).
- An amber bar while the quote is **awaiting approval**, with a **Withdraw** button. See [Approvals]({{ "/docs/quotes/approvals/" | relative_url }}).
- **Removed "item name"** with an **Undo** button for a few seconds after you remove a line.

![A finalized quote in the builder with the amber message and the Revise Quote button marked]({{ "/assets/images/screenshots/quotes/quote-builder-tour/03-sealed-message.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 says the quote is finalized and locked. Use 2 to change it.*
{: .qo-shot }

## Quote details

| Field | What it is |
|---|---|
| **Client** | Who the quote is for. Under it, once saved, is the address the quote will be emailed to. See [Create a quote and choose the client]({{ "/docs/quotes/create-a-quote/" | relative_url }}). |
| **Quote Title** | Shown to the client as the name of the proposal. |
| **Issue Date** | The date the client sees, and the date in the quote number. Set it back if you quoted verbally before writing the quote up. |
| **Quote Number** | Generated automatically. It starts with the issue date and follows the issue date until the quote is finalized. You cannot type your own. |
| **Expires** | The last day the client can accept. It is filled in from your standard validity period, counted from the issue date. Type a different date for this quote, or clear it to go back to the standard period. See [Expiry]({{ "/docs/quotes/expiry/" | relative_url }}). |
| **Note under totals** | A short note shown under the totals when a quote has both one-time and monthly charges. See [Display options for the client page]({{ "/docs/quotes/client-page-display-options/" | relative_url }}). |
| **Totals shown to the client** | One combined total, or split into what is due at signing and what is monthly. |
| **Discount savings shown to the client** | One savings line or two. |
| **Item cards on the client page** | Two cards per row or one full-width card per row. |
| Client logo | Upload or remove the client's logo. |

**Issue Date**, **Quote Number**, **Expires** and the display options appear after the quote has been saved once.

![The quote details area of the builder with each field numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/04-quote-details.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 is the client, 2 the title, 3 the issue date, 4 the quote number, 5 the expiry date and 6 the note under the totals.*
{: .qo-shot }

## Line Items

The **Line Items** heading stays in view as you scroll, with these buttons:

| Button | Adds |
|---|---|
| **+ Add Product** | Products or bundles from your catalog. |
| **+ Custom Item** | A blank line you fill in yourself. |
| **+ Credit** | An amount taken off the total, shown to the client as its own line. |
| **Sync all from catalog** | Appears when the quote has catalog items; compares them with the catalog. |
| **+ Section** | A standard section. |
| **+ Term Pricing** | A section priced by contract length. |
| **+ Single Select** | A section where the client picks one item. |
| **+ Section Group** | A group of sections where the client picks one. |
| **+ Project** | A phased project. |

Under the toolbar are your sections and their items. Items that are not in any section sit under **Ungrouped**. Every section also has its own **Add item from catalog**, **Add Custom Item** and, where allowed, **Add Credit** buttons at its foot.

See [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }}), [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }}) and [Sections]({{ "/docs/quotes/sections/" | relative_url }}).

![The Line Items area of the builder with each toolbar button numbered above the Ungrouped lines]({{ "/assets/images/screenshots/quotes/quote-builder-tour/05-line-items.png" | relative_url }}){: width="2720" height="2415" loading="lazy" }
*1 adds products, 2 a custom item, 3 a credit. 4 updates prices from the catalog. 5 to 9 add sections. Lines outside a section sit under 10.*
{: .qo-shot }

## Cost Summary

A panel for the optional summary at the top of the client's quote. See [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }}).

![The Cost Summary panel in the builder with its settings beside a preview chart]({{ "/assets/images/screenshots/quotes/quote-builder-tour/06-cost-summary.png" | relative_url }}){: width="2720" height="1656" loading="lazy" }
*Switch the Cost Summary on with 1. Settings 2 to 7 shape it, and the preview, 8, changes as you go.*
{: .qo-shot }

## Quote Settings & Enhancements

- **Notes.** Free text for this quote. Notes are printed on the client's quote page and on the PDF, so write them for the client.
- **Security.** A view limit and a password. See [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }}).
- **ROI Calculator.** See [ROI blocks]({{ "/docs/quotes/roi-blocks/" | relative_url }}).
- **Content Blocks.** See [Content blocks in a quote]({{ "/docs/quotes/content-blocks-in-a-quote/" | relative_url }}).
- **Acceptance Form.** Show, hide or require your custom acceptance fields for this quote. The fields themselves are set up in Settings. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

{: .warning }
The **Notes** box is not private. Whatever you type there is shown to the client.

![The Quote Settings & Enhancements area with the Notes box, Security, ROI Calculator and Content Blocks numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/07-settings-and-notes.png" | relative_url }}){: width="2720" height="2005" loading="lazy" }
*Your client can read Notes, 1, so keep internal comments out. 2 holds the security options, 3 the ROI Calculator and 4 content blocks.*
{: .qo-shot }

### The hint on the Notes box

{% include beta.html since="1.22.57" %}

From version 1.22.57 the empty **Notes** box reads "Notes for the client..." and the line under it says "Your client sees these notes on the quote page and the PDF. Do not put internal comments here." On the stable release the empty box reads "Internal notes or terms for the client..." and has no line under it. The notes are shown to the client in every version.

## Below the form

These panels stay usable after the quote is finalized, because they do not change the client's copy:

- **Follow-up Reminders.** See [Follow-up reminders]({{ "/docs/quotes/follow-up-reminders/" | relative_url }}).
- **Order Tracker.** Whether the client gets an order tracker page after accepting. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).
- **Version History.** See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).
- **Activity** (once the quote is no longer a draft). See [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }}).

### Attachments panel

{% include beta.html since="1.22.56" %}

An **Attachments** panel sits above **Follow-up Reminders**. See [Attachments]({{ "/docs/quotes/attachments/" | relative_url }}).

![The bottom of the quote builder with the Attachments, Follow-up Reminders and Order Tracker panels numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/08-below-the-form.png" | relative_url }}){: width="2720" height="2521" loading="lazy" }
*Below the form you find attachments, 1, follow-up reminders, 2, and the order tracker setting, 3.*
{: .qo-shot }

## The totals bar

A bar fixed to the bottom of the screen shows the quote's figures as you work.

- **Total.** The monthly total plus the one-time total.
- **Excludes N opt-in items.** Optional items that start switched off are not in the total, because the client has not chosen them.
- **Not in total: …** Optional sections that start off, with what each would add.
- **Due at Signing.** The total of your deposit lines.
- **Vendor-billed.** Charges the vendor bills directly. They are not in your total.
- **Margin.** The overall margin as a percentage and an amount, with **MRR Margin** and **NRR Margin** beside it. If the margin is under your margin floor the bar shows **Below N% floor**.
- **MRR**, **NRR**, **Cost**, **Monthly profit**, **One-time profit**.
- **Saved**, **Unsaved changes** or **Saving...**, and the quote's status.

MRR is the monthly recurring total. NRR is the one-time total. Margin, cost and profit are shown only to users who are allowed to see cost. See [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }}).

![The quote builder with the totals bar fixed at the bottom, its figures, save status and Finalize button numbered]({{ "/assets/images/screenshots/quotes/quote-builder-tour/09-totals-and-actions.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 is the total, 2 your margins, 3 the monthly and one-time parts, 4 your cost and profit. 5 shows the quote is saved, and 6 finalizes it.*
{: .qo-shot }

## The action bar

Buttons appear when they apply to the quote's status.

| Button | When | What it does |
|---|---|---|
| **View Link / Send Email** | Sent or Viewed | Opens the client link, the review link and the email button. See [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }}). |
| **Preview** | After the first save | Opens the quote as the client will see it, in a new tab. |
| **PDF** | After the quote is finalized | Downloads the PDF. See [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }}). |
| **Export JSON** | After the first save | See [Export a quote as JSON]({{ "/docs/quotes/export-a-quote/" | relative_url }}). |
| **Save as Template** | When the quote has line items | See [Templates]({{ "/docs/quotes/templates/" | relative_url }}). |
| **Clone Quote** | After the first save | See [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }}). |
| **Mark as accepted…** | Sent or Viewed | Records an acceptance the customer gave by phone, email or in person. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}). |
| **Push to Syncro** | Accepted | Creates an invoice, estimate or ticket in Syncro by hand. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}). |
| **Tag Outcome** / **Update Outcome** | Accepted or Expired | See [Outcomes: won, lost, no decision]({{ "/docs/quotes/outcomes/" | relative_url }}). |
| **Revise Quote** | Sent or Viewed | Replaces **Save** once the client has the quote. See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}). |
| **Create Quote** / **Save** | Draft | Saves the quote. |
| **Finalize & Generate Link** | Draft, saved, with at least one line | See [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }}). |

For an expired quote that was sent, the preview button reads **Preview what the client was sent** and shows exactly that.

## Saving

- **The first save is yours.** A new quote is created when you click **Create Quote**.
- **After that, QuoteOwl saves for you.** A couple of seconds after you stop typing, your changes are saved. The totals bar shows **Unsaved changes**, then **Saving...**, then **Saved**. You can also click **Save** at any time.
- **Buttons that need a saved quote wait for it.** **Finalize & Generate Link** is not shown while there are unsaved changes, and **Export JSON** is unavailable; its tooltip starts "Save changes first".
- **If a save fails,** a red bar says what went wrong. Your work is still on the screen. Click **Retry**. If a brand-new quote was only partly saved you see "This quote is only partly saved. Your work is still here — choose Retry to finish saving it." Retry finishes the job; it does not create a second quote.
- **A removed line can be brought back.** Click **Undo** in the bar that appears. After about five seconds the removal is final, and sooner when you remove another line or choose Finalize, Preview, Clone, Save as Template, Export JSON or Duplicate Section.
- **A credit with no amount blocks saving.** Give it an amount or remove it.
- **A finalized quote is not saved again.** Once the client has it, the form is locked. See [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }}).

## Related

- [Add line items]({{ "/docs/quotes/add-line-items/" | relative_url }})
- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
