---
title: The content block library
parent: Settings and administration
nav_order: 15
group: data
description: Create and manage reusable written content, such as an executive summary or SLA commitment, that your team can drop into quotes.
---

# The content block library

A content block is a piece of written content you reuse across quotes: an executive summary, your approach, an SLA commitment, next steps. The library is where you write and maintain these blocks. Placing a block on a quote and adjusting it for one client is covered under [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## Before you start

- The **Content Blocks** page is shown to **Managers** and **Admins**.
- Locking a block, and editing or deleting a locked block, needs the **Admin** role.
- Anyone who can build a quote can place library blocks on it.

## The blocks you start with

QuoteOwl creates five starter blocks when it is installed: **Executive Summary**, **Our Approach**, **SLA Commitment**, **Why Choose Us** and **Next Steps**. They are ordinary blocks. Rewrite them in your own words, or delete the ones you do not want.

![Content Blocks page listing Executive Summary, Our Approach, SLA Commitment, Why Choose Us and Next Steps]({{ "/assets/images/screenshots/settings/content-block-library/01-content-blocks-page.png" | relative_url }})
*QuoteOwl starts you off with five blocks.*
{: .qo-shot }

## Find a block

Go to **QuoteOwl → Content Blocks**. Use **Search content blocks...** and the **All / Locked / Unlocked** filter.

The table shows each block's **Name**, whether it is locked (**Lock**), how many quotes use it (**Usage**), and when it was created. A block whose heading is hidden from clients is marked **No heading on the quote**.

## Create a block

1. Click **+ New Block**.
2. Enter a **Name** (required, up to 255 characters). This is internal: it is how you find the block in the library, and it is never shown to clients. Use whatever naming scheme helps your team, for example "SLA – Gold tier – 2026".
3. Enter the **Heading on the quote**. This is the heading the client reads above the block. It is optional.
4. Leave **Show this heading to the client** ticked to publish the heading, or clear it to publish the block as body text only.
5. Write the **Body** (required). The toolbar gives you bold, italic, two heading sizes, links, bullet lists, numbered lists and block quotes. A link must start with `https://`.
6. Click **Create Block**.

![New Content Block window filled in for a block called Onboarding timeline]({{ "/assets/images/screenshots/settings/content-block-library/02-new-content-block-window.png" | relative_url }})
*Name the block, write the heading and body your client reads, then create it.*
{: .qo-shot }

### Personalise with placeholders

A block can contain placeholders that QuoteOwl fills in for each quote. Type them with double curly brackets, for example {% raw %}`{{client_name}}`{% endraw %}.

| Placeholder | Becomes |
|---|---|
| {% raw %}`{{client_name}}`{% endraw %} | The client's company name |
| {% raw %}`{{contact_name}}`{% endraw %} | The client's contact person |
| {% raw %}`{{company_name}}`{% endraw %} | The client's company name (the same as `client_name`) |
| {% raw %}`{{quote_title}}`{% endraw %} | The title of the quote |
| {% raw %}`{{quote_number}}`{% endraw %} | The quote number |
| {% raw %}`{{date_created}}`{% endraw %} | The quote's issue date (the day it was created, unless you set an issue date) |
| {% raw %}`{{date_expires}}`{% endraw %} | The quote's expiry date (empty if it has none) |
| {% raw %}`{{total_monthly}}`{% endraw %} | The monthly total |
| {% raw %}`{{total_onetime}}`{% endraw %} | The one-time total |
| {% raw %}`{{grand_total}}`{% endraw %} | The combined total |
| {% raw %}`{{msp_name}}`{% endraw %}, {% raw %}`{{msp_phone}}`{% endraw %}, {% raw %}`{{msp_email}}`{% endraw %} | Your company name, phone and email from Branding |

So "Thank you, {% raw %}`{{contact_name}}`{% endraw %}, for considering us" reads correctly on every quote without anyone retyping it.

## Edit a block

Click **Edit** on the block's row, make your changes and click **Save Changes**.

{: .important }
Editing a library block does not rewrite quotes that have already been sent. A finalized quote keeps the wording, and the heading, it was finalized with. Draft quotes that use the block without their own edits pick up your change.

![Edit Content Block window showing the Executive Summary text]({{ "/assets/images/screenshots/settings/content-block-library/03-edit-content-block-window.png" | relative_url }})
*Edit the wording of any block. Placeholders fill themselves in on each quote.*
{: .qo-shot }

## Lock a block

Locking is for wording that must not be altered, such as an SLA or legal text.

1. Open the block.
2. Switch on **Lock block** and confirm **Lock this block?**

| | Unlocked block | Locked block |
|---|---|---|
| Salesperson edits the wording on one quote | Allowed | Not allowed |
| Edit the block in the library | Managers and Admins | Admins only |
| Delete the block | Managers and Admins | Admins only |

A locked block can still be placed on quotes and moved within them.

## Delete a block

Click **Delete** on the block's row and confirm.

A block that is placed on any quote cannot be deleted; QuoteOwl refuses and tells you how many quotes reference it. The block and the quotes stay as they are. Check the **Usage** column first. If you only want to stop people using a block, rename it (for example prefix it with "OLD") rather than deleting it.

## What your client sees

On the quote page and on the PDF, each placed block appears as a section of text, with its heading if you chose to show it and with every placeholder filled in. The client never sees the block's internal name.

## Related

- [Templates and bundles]({{ "/docs/settings/templates-and-bundles/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
