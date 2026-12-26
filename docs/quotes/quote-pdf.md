---
title: The quote PDF
parent: Building and sending quotes
nav_order: 35
group: after
description: Download a PDF of a finalized quote for your records or to pass on, and know what it contains.
---

# The quote PDF

Every finalized quote has a PDF version. Use it for your own records, to attach to a ticket, or to give to someone who needs the quote as a document rather than a web page.

The PDF is made from the client's frozen copy of the quote, so it always matches what the client was sent.

## Download the PDF

- **In the quote builder:** click **PDF** in the action bar.
- **On the Quotes list:** click the **Download PDF** icon on the row.

The PDF is available once a quote is finalized. The list shows the icon on Sent, Viewed and Accepted quotes; in the builder the button is also there on an Expired quote that was sent. A draft has no PDF yet; use **Preview** to see how it will look.

You must be signed in to download it. The client is not given a PDF link. They read the quote on its page, which also prints cleanly from their browser.

{: .note }
The PDF is not attached to the quote email. If you want the client to have it, download it and send it yourself.

## What is in the PDF

- Your branding and logo, the client's name and logo, the quote title, the quote number and the issue date.
- The date the quote is valid until.
- **The Cost Summary**, if the quote has one, as its own first page with a bar chart.
- **Content blocks**, in the places you put them. Blocks set to **Before Next Steps** are printed at the end.
- **Line items by section**, with descriptions (including their formatting), quantities and prices.
- **Discounts.** A discounted line shows its original total struck through beside the price charged, and the totals include a savings row.
- **Projects.** A project that is priced separately from the main total is printed in its own table with a "Project Total (priced separately)" row.
- **Totals**, stated the same way as on the client's page.
- **Notes.**

### Beta additions

{% include beta.html since="1.22.55" %}

- The names of the files the client can download are listed. The files themselves are not included.
- An item that requires the client's acknowledgement is marked, with its statement. On an accepted quote, the PDF shows what was acknowledged.

### Hidden section discounts

{% include beta.html since="1.22.57" %}

When a section discount is hidden from the client, the PDF prints the lower prices with no struck-through totals and no saving for that discount, and the lines it lowers show a quantity and a total with no unit price. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

## Before and after acceptance

- **Before acceptance,** the PDF shows the quote as offered: every option, with optional items as you set them.
- **After acceptance,** the PDF shows what the client accepted: the option, term, optional items and quantities they chose. Items they declined are left out.

## Differences from the quote page

| | Quote page | PDF |
|---|---|---|
| Client can change options and quantities | Yes | No. It is a fixed document. |
| Cost Summary chart | Bar or pie, as you chose | Always a bar |
| Light or dark theme | Follows your setting and the client's choice | Always light |
| Accept button | Yes | No |

## Signed documents

If you use Zoho Sign for e-signatures, the signed document is a separate file from this PDF. See [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Related

- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
- [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }})
- [Export a quote as JSON]({{ "/docs/quotes/export-a-quote/" | relative_url }})
