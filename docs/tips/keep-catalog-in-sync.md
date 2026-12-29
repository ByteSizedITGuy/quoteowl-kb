---
title: Keeping quote lines in step with your catalog
parent: Tips and tricks
nav_order: 7
group: speed
description: Bring a quote's lines up to date after your catalog changes, without losing the edits you made on purpose.
---

# Keeping quote lines in step with your catalog

A quote line is a copy of a catalog product, taken when you added it. If the product's price, cost or description changes afterwards, the line does not change by itself. This tip explains how to spot that and bring lines up to date.

## Why lines do not follow the catalog automatically

A quote is a specific offer. If a line silently changed price every time the catalog did, a quote you prepared on Monday could say something different on Tuesday. So a line keeps its own values until you decide to update it.

## Spotting lines that are out of date

In the quote builder, a line whose catalog product has changed since you added it, or since you last reviewed it, carries a marker. Its tooltip reads "The catalog product changed since this item was added or last synced. Click to review."

Above the line items, **Sync all from catalog** shows a count when any lines are affected, for example "Sync all from catalog (3 changed)".

![Line Items in the quote builder with a changed line marked and a count on Sync all from catalog]({{ "/assets/images/screenshots/tips/keep-catalog-in-sync/01-changed-lines.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 counts the changed lines, 2 marks the line that changed, 3 brings in the catalog's figures for that line only.*
{: .qo-shot }

## Updating lines

To update one line, use **Sync from catalog** on the line. To review the whole quote, click **Sync all from catalog**.

1. A dialog lists each line that differs from the catalog, and each value that differs, showing the quote's value and the catalog's value.
2. Tick the values you want replaced with the catalog's. Leave unticked the ones you changed on purpose.
3. Click **Apply** with the number of changes.

![The sync window for one line with the quote's value, the catalog's value, the tick boxes and the apply button numbered]({{ "/assets/images/screenshots/tips/keep-catalog-in-sync/02-choose-values.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the value on this quote and 2 the value in the catalog. Tick only what you want to bring in (3), then click Apply (4).*
{: .qo-shot }

The dialog explains the rule: "Ticked values are replaced with the catalog's. Unticked values keep this quote's own. Quantity, discounts, optional settings and sections are never changed."

If you want to keep everything as it is on the quote, choose **Keep this quote's values**. The lines are marked as reviewed, so the marker goes away until the product changes again.

## Tips

- **Sync before you finalize, not after.** Once a quote is with the client its lines are fixed and catalog sync is no longer offered, so make it part of your pre-send routine.
- **A value you edited is labelled.** The dialog marks a value "edited on this quote" when the difference comes from your own edit rather than a catalog change. Those are usually the ones to leave unticked.
- **Check old drafts.** A draft that has sat for weeks is the most likely to hold old prices. Run **Sync all from catalog** before reviving one.
- **Custom items are yours.** A custom line has no catalog product, so it is never offered for sync.
- **Cost stays private.** A team member who cannot see cost is not shown cost differences and does not change cost by syncing.
- **Revisions and clones carry the old values.** A revised or cloned quote copies the lines as they were. Sync the new draft if time has passed.

## Keeping the catalog itself current

Your catalog comes from Syncro. Products and their Syncro prices are refreshed by the regular sync, and you can import a single missing product while building a quote. See [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Related

- [A pre-send checklist]({{ "/docs/tips/pre-send-checklist/" | relative_url }})
- [Templates and bundles for speed]({{ "/docs/tips/templates-and-bundles/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
