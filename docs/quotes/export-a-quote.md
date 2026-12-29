---
title: Export a quote as JSON
parent: Building and sending quotes
nav_order: 38
group: after
description: Download a complete data file of a quote for internal review, and understand why it must never be shared outside your company.
---

# Export a quote as JSON

**Export JSON** downloads one file containing every fact and figure of a quote in a structured format. It is meant for internal review, for example having an AI assistant or a colleague check a complex quote for mistakes before it goes out.

It is not a document for clients. For something to hand to a person, use [the PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }}).

{: .warning }
The export contains internal information. Do not share it with your client, a reseller or any other third party.

## What is in the file

- Every line, option, price, discount and total on the quote, **including options the client did not choose and figures the client never sees**.
- QuoteOwl's review warnings, and the address the quote is emailed to.
- **Your costs and margins**, if you are allowed to see cost. Users who cannot see cost get an export without them.
- **The reseller's buy prices**, on a reseller quote.

The confirmation dialog lists exactly which of these apply to the quote you are exporting.

## Export a quote

1. Open the quote and save any changes. The export reads the saved quote, so the button is unavailable while there are unsaved changes.
2. Click **Export JSON** in the action bar.

   ![Saved draft quote with the Export JSON button marked in the header]({{ "/assets/images/screenshots/quotes/export-a-quote/01-export-json-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *When you see 1, Saved, click 2.*
   {: .qo-shot }

3. Read the dialog **Export contains internal information**.
4. In the box, type the phrase shown: **internal use only**.
5. Click **Export JSON**.

![Window titled Export contains internal information with the phrase typed and the Export JSON button active]({{ "/assets/images/screenshots/quotes/export-a-quote/02-confirm-export.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*1 lists what the file holds. Type the phrase in 2 to turn on the button, 3.*
{: .qo-shot }

The file downloads to your computer. **Export JSON** in the dialog stays unavailable until the phrase is typed.

## Handling the file

- Treat it like your price book. It can show what you pay, what you make, and every alternative you priced.
- If you paste it into an AI tool, use one your company has approved for confidential data.
- Delete the file when you are done with it. You can always export again.

## Other ways to get quote data out

- **The PDF** for a client-ready document. See [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }}).
- **An outgoing webhook** to send acceptance data to another system automatically. See [Integrations]({{ "/docs/integrations/" | relative_url }}).
- **Syncro** receives the accepted quote as estimates or invoices. See [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Related

- [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }})
- [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }})
