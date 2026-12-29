---
title: Content blocks in a quote
parent: Building and sending quotes
nav_order: 21
group: content
description: Place reusable text such as an executive summary or service terms in a quote, tailor it for this client, and use placeholders that fill themselves in.
---

# Content blocks in a quote

Content blocks are reusable pieces of formatted text: an executive summary, "Our Approach", an SLA commitment, next steps. You keep them in a library and place them into quotes, where each one can be tailored for the client without changing the original.

This article covers using blocks in a quote. Creating and managing the library is done on the **Content Blocks** page; see [Settings and administration]({{ "/docs/settings/" | relative_url }}).

## Place a block

1. Save the quote if it is brand new. Blocks can be added while the quote is a draft.
2. In **Quote Settings & Enhancements**, click **Content Blocks** to open the panel.
3. Under **Available Blocks**, find the block. Use **Search blocks...** if the library is long.
4. Click **Add**.

![The Content Blocks panel open in a draft quote, with its heading, the search box and an Add button numbered]({{ "/assets/images/screenshots/quotes/content-blocks-in-a-quote/01-add-a-block.png" | relative_url }}){: width="2720" height="1683" loading="lazy" }
*1 opens Content Blocks, 2 searches the library, 3 adds the block to the quote.*
{: .qo-shot }

The block is placed in the **Overview** location. A quote can hold up to 50 placed blocks.

If the library is empty you see "No content blocks yet. Create blocks in the Content Blocks page."

## Choose where it appears

Each placed block has a **Location**:

| Location | Where the client sees it |
|---|---|
| **Overview** | Near the top of the quote, before the items. |
| **Before Items** | Directly above the line items. |
| **After Items** | Directly below the line items. |
| **Before Next Steps** | Just above the acceptance area. On the PDF, which has no acceptance area, these blocks are printed at the end. |

Within a location, drag a block by its handle to change the order.

![Client quote page with an Executive Summary block and a Why Choose Us block numbered]({{ "/assets/images/screenshots/quotes/content-blocks-in-a-quote/04-block-on-client-page.png" | relative_url }}){: width="2720" height="2003" loading="lazy" }
*1 is a block placed in Overview, 2 is a block placed in Before Items.*
{: .qo-shot }

## Tailor a block for this quote

1. Click into the placed block's text.
2. Edit it. The toolbar gives you bold, italic, two heading sizes, links, bullet and numbered lists, and block quotes. Links must start with `https://`.
3. Your changes save by themselves a moment after you stop typing. The block is then marked **Customized**.

Use **Preview** to see the block with its placeholders filled in, and **Edit** to go back.

Your edits apply to this quote only. The block in the library, and every other quote that uses it, is unchanged.

To throw away your changes, click **Reset to template** and confirm. The block goes back to the library's text.

![A placed content block open for editing in a draft quote, with its handle, location, buttons and Customized badge numbered]({{ "/assets/images/screenshots/quotes/content-blocks-in-a-quote/02-placed-block-controls.png" | relative_url }}){: width="2720" height="2617" loading="lazy" }
*1 is the drag handle, 2 removes the block, 3 sets its location, 4 shows it was customized, 5 is Preview, 6 is Reset to template.*
{: .qo-shot }

## Placeholders

A placeholder is a tag that QuoteOwl replaces with a real value for each quote. Type {% raw %}`{{`{% endraw %} in a block and pick from the list, or type the tag yourself.

![Content block editor with two opening braces typed and the list of placeholders open below and outlined]({{ "/assets/images/screenshots/quotes/content-blocks-in-a-quote/03-placeholder-list.png" | relative_url }}){: width="2720" height="2617" loading="lazy" }
*Type {% raw %}`{{`{% endraw %} in a block to pick a placeholder from this list.*
{: .qo-shot }

{% raw %}
| Placeholder | Becomes |
|---|---|
| `{{client_name}}` | The client's company or display name |
| `{{contact_name}}` | The client's contact person |
| `{{company_name}}` | The client's company name |
| `{{quote_title}}` | The quote's title |
| `{{date_created}}` | The quote's date |
| `{{date_expires}}` | The expiry date (empty if the quote has none) |
| `{{total_monthly}}` | The monthly total |
| `{{total_onetime}}` | The one-time total |
| `{{grand_total}}` | The combined total |
| `{{quote_number}}` | The quote number |
| `{{msp_name}}` | Your company name, from your branding settings |
| `{{msp_phone}}` | Your phone number, from your branding settings |
| `{{msp_email}}` | Your email address, from your branding settings |
{% endraw %}

In the editor a placeholder appears as a small pill. The client never sees the tag, only the value.

{: .note }
Placeholders work in the text of a block. They are not filled in inside a link's address.

On an accepted quote, the three money placeholders show the totals the client actually accepted, after their own choices.

## Locked blocks

A block can be locked in the library so that its wording cannot be changed on a quote, which is useful for legal or compliance text. A locked block shows a padlock and the message "This block is locked and cannot be edited per-quote."

You can still place a locked block, move it to another location, reorder it and remove it.

## Headings

Each block has an internal name, which only your team sees, and an optional heading the client sees. Whether the heading is shown is set on the block in the library. A block with its heading hidden appears on the quote as plain text with no title above it.

## Remove a block

Click **Remove** on the placed block and confirm. This removes it from this quote, along with any changes you made to it here. The library block is not affected.

## After the quote is finalized

Placed blocks are part of the client's copy, so they are fixed once the quote is finalized. Revise the quote to change them.

## What the client sees

Blocks appear on the quote page and on the PDF as formatted text in the place you chose, with placeholders filled in.

## Related

- [ROI blocks]({{ "/docs/quotes/roi-blocks/" | relative_url }})
- [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }})
- [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }})
