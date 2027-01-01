---
title: Content blocks and placeholders for consistency
parent: Tips and tricks
nav_order: 6
group: speed
description: Write your standard proposal content once and have each quote fill in the client's details automatically.
---

# Content blocks and placeholders for consistency

Content blocks are the written parts of a quote: your summary, your approach, your service commitments. Write them once in your library, place them on any quote, and let placeholders fill in the client's details. This tip shows how to get consistent, personal-looking quotes without retyping.

## Write blocks once, place them anywhere

Create your blocks on the **Content Blocks** page. In the quote builder, the content block panel lists them under **Available Blocks**, with a search box. Add a block to the quote and choose its **Location**.

QuoteOwl comes with starter blocks you can edit: an executive summary, your approach, a service level commitment, why choose us, and next steps.

![Content Blocks page with the menu item and the list of five starter blocks numbered]({{ "/assets/images/screenshots/tips/content-blocks-and-placeholders/01-content-blocks-page.png" | relative_url }}){: width="2720" height="1640" loading="lazy" }
*Open Content Blocks, 1, to write and edit your reusable blocks, 2.*
{: .qo-shot }

## Use placeholders instead of typing names

A placeholder is a code in double curly braces. When the quote is finalized, each one is replaced with the real value. When you edit a placed block's text on a quote, type two opening braces to pick from a list.

![Content block editor with two opening braces typed and the list of placeholders open below and outlined]({{ "/assets/images/screenshots/tips/content-blocks-and-placeholders/03-placeholder-list.png" | relative_url }}){: width="2720" height="2617" loading="lazy" }
*Type {% raw %}`{{`{% endraw %} in a block to pick a placeholder from this list.*
{: .qo-shot }

| Placeholder | Becomes |
|---|---|
| {% raw %}`{{client_name}}`{% endraw %} | The client's company name |
| {% raw %}`{{contact_name}}`{% endraw %} | The client contact's name |
| {% raw %}`{{company_name}}`{% endraw %} | The client's company name (the same value as the first) |
| {% raw %}`{{quote_title}}`{% endraw %} | The quote's title |
| {% raw %}`{{quote_number}}`{% endraw %} | The quote number |
| {% raw %}`{{date_created}}`{% endraw %} | The quote's issue date |
| {% raw %}`{{date_expires}}`{% endraw %} | The expiry date |
| {% raw %}`{{total_monthly}}`{% endraw %} | The monthly total |
| {% raw %}`{{total_onetime}}`{% endraw %} | The one-time total |
| {% raw %}`{{grand_total}}`{% endraw %} | The grand total |
| {% raw %}`{{msp_name}}`{% endraw %} | Your company name |
| {% raw %}`{{msp_phone}}`{% endraw %} | Your phone number |
| {% raw %}`{{msp_email}}`{% endraw %} | Your email address |

Example: "This proposal for {% raw %}`{{client_name}}`{% endraw %} is valid until {% raw %}`{{date_expires}}`{% endraw %}."

{: .tip }
Use **Preview** to see the placeholders filled in before you send, and read each sentence through. A code that is mistyped, or that has no value for this quote (for example an expiry date on a quote with none), is replaced with nothing and leaves a gap in the sentence.

## Tips

### Put the personal touch at the top

Place a short block in the **Overview** position that names the client and the contact. It is the first thing the client reads, above every price, and it makes a standard quote feel written for them.

### Be careful with totals in prose

The money placeholders are filled in when the quote is finalized, from the quote as offered. If the client then removes an optional item, the totals on the page change but the sentence you wrote does not.

On a quote with choices, avoid sentences like "Your investment is {% raw %}`{{grand_total}}`{% endraw %}". Let the totals on the page speak. After acceptance the money placeholders show the accepted figures.

{% include beta.html since="1.22.71" %}
From beta version 1.22.71 the money placeholders show the totals the client sees on the page, not the total of every option added together, and on the client page they change as the client makes choices. The PDF shows the quote as offered.

### Use the four positions deliberately

| Position | Good for |
|---|---|
| Overview | A greeting and a two-line summary |
| Before the items | How to read the options that follow |
| After the items | Service commitments, what is included |
| Before the next steps | What happens after they accept |

![A placed content block open for editing in a draft quote, with its handle, location, buttons and Customized badge numbered]({{ "/assets/images/screenshots/tips/content-blocks-and-placeholders/02-place-a-block.png" | relative_url }}){: width="2720" height="2617" loading="lazy" }
*1 is the drag handle, 2 removes the block, 3 sets its location, 4 shows it was customized, 5 is Preview, 6 is Reset to template.*
{: .qo-shot }

![Client quote page with an Executive Summary block and a Why Choose Us block numbered]({{ "/assets/images/screenshots/tips/content-blocks-and-placeholders/04-placeholders-filled-in.png" | relative_url }}){: width="2720" height="2003" loading="lazy" }
*1 is a block placed in Overview, 2 one placed in Before Items. The client's own name appears where you typed a placeholder.*
{: .qo-shot }

### Customize on the quote, not in the library

You can edit a placed block's text for one quote without changing the library block. The panel marks such a block **Customized**. Use this for a client-specific paragraph; keep the library version generic.

### Lock what must not change

A block that carries wording you have had approved, such as a service level commitment, can be locked. A locked block can be placed on quotes but its text cannot be edited there.

### Name blocks for yourself, title them for the client

Each block has an internal name, used in your library and never shown to clients, and a client-facing heading that you can show or hide. File blocks under names that help you ("SLA, 1 year, v2") and give them headings that help the client ("Our service commitment").

### Keep formatting simple

Blocks support headings, bold and italic text, lists, quotations and links. That is deliberate: the same block has to read well on the client page, on a phone and in the PDF.

## Related

- [Content blocks, ROI figures and project timelines]({{ "/docs/client-experience/content-roi-and-projects/" | relative_url }})
- [Templates and bundles for speed]({{ "/docs/tips/templates-and-bundles/" | relative_url }})
- [A pre-send checklist]({{ "/docs/tips/pre-send-checklist/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
