---
title: Totals on the client page differ from the quote builder
parent: Troubleshooting and FAQ
nav_order: 8
group: quoting
description: Find out why the total your client sees is not the number you expected, and which figure in QuoteOwl to compare it with.
---

# Totals on the client page differ from the quote builder

## What you see

The total on the client's quote page is not the number you had in mind. It may be lower than the **Total** column on the Quotes list, different from what you added up by hand, or different from what the builder showed a moment ago.

## Why it happens

QuoteOwl shows a total in three places, and they do not all answer the same question.

| Figure | Where | What it is |
|---|---|---|
| **Total** in the bar at the bottom of the quote builder | Quote builder | What the client will be shown **when they first open the quote**, worked out from what is on your screen right now, including changes you have not saved. |
| The headline total | Client's quote page and the PDF | What the client pays for the choices currently made on the page. It starts the same as the builder bar and changes as the client ticks items, picks options or changes quantities. |
| **Total** column | Quotes list, and the amount on the **Approvals** screen | The value of **every** line on the quote added together. |

So the builder bar and the client page agree when the client first opens the quote. The Quotes list **Total** is the one that is often higher.

### What the client's total leaves out

The client's headline, and the builder bar, count only what the client is committing to at that moment.

| On the quote | In the client's total? | In the Quotes list Total? |
|---|---|---|
| An optional item set to **Starts on** | Yes, until the client unticks it | Yes |
| An optional item set to **Starts off** | No, until the client ticks it | Yes |
| An optional section set to **Starts off** | No, until the client switches it on | Yes |
| A **Single-Select** section | Only the selected line (the first line to begin with) | Every line |
| A section group | Only the selected option (the one marked **★ Recommended**, or the first option that has lines) | Every option |
| A **Term Pricing** section | Priced at the selected term (the default term to begin with) | Priced as each line is stored |
| A project with **Include in quote grand total** unticked | No. It is shown on its own as **Project Total** | Yes |
| A **Time & Materials** project | The rate × hours fee of each phase, as a one-time charge. The lines inside the phase describe the scope and are not added. | The lines, without the fee |
| A line with **Billed by** set to **Vendor** | No. It is shown under **Estimated vendor cost** | No |
| A **Deposit** line | No. A deposit is a payment instruction, not an extra charge | No |
| A credit | Yes, as a minus amount | Yes |

The builder bar tells you when something is left out. Look for these notes beside **Total**:

- "Excludes 2 opt-in items" — optional items that start off.
- "Not in total: Managed Backup (starts off, +$40.00/mo)" — an optional section that starts off.
- **Vendor-billed** with its own amount — lines the vendor bills directly.
- **Due at Signing** — your deposit lines.

### Other reasons for a difference

- **The client changed something.** Ticking an optional item, switching an optional section, choosing another option or term, or changing a quantity all change the client's total. The builder bar always shows the starting state.
- **You have unsaved changes, or you edited after sending.** The client sees the quote exactly as it was when you finalized it. A sent quote cannot be edited, so a different number in the builder usually means you are looking at a newer version or a draft.
- **A discount applies to the whole section.** A section discount is worked out after the lines are priced, and it is shared only among the lines the client is taking. Lines that have their own discount, fixed-price lines, deposits and vendor-billed lines take no share of it.
- **The page shows a different kind of total.** With **One combined total (First Month Total)**, the headline is the one-time charges plus one month of recurring charges. With **Split: due at signing, then monthly from go-live**, the client sees **Due at signing**, **Balance due at go-live** and **Monthly from go-live** and no single combined figure. You choose this per quote under **Totals shown to the client**, with a site default under **Settings → Quotes**.
- **The quote has a Term Pricing section.** The client's page then shows totals inside the term section (**Monthly Total**, **One-Time Total**) for the chosen term.

## What to do

1. **Compare like with like.** Open the quote in the builder and read **Total** in the bottom bar, not the **Total** column on the Quotes list.
2. **See exactly what the client sees.** Click **Preview** in the builder. The preview opens the client's page without counting as a view. A banner reminds you that the acceptance controls are switched off.
3. **Check the notes beside the builder Total** for excluded optional items, sections that start off, vendor-billed lines and deposits.

   ![Quote builder with the totals bar and notes on items that are not in the total]({{ "/assets/images/screenshots/troubleshooting/totals-differ-from-builder/01-builder-total-and-notes.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *1 is the total, 2 says what it leaves out, 3 what is due at signing, 4 what a vendor bills directly.*
   {: .qo-shot }

4. **Check each optional item.** On the line, the button next to the **Optional** badge reads **Starts on** or **Starts off**. Click it to change how the item starts.
5. **Check your section group.** The option marked **★ Recommended** is the one the client starts on. Click **★ Set Recommended** on a different option to change it.
6. **Check your project.** Tick or untick **Include in quote grand total** on the project, depending on whether you want it in the headline.
7. **After acceptance, look at what was accepted.** An accepted quote's page and PDF show the configuration the client accepted, which may differ from what you offered.

{: .note }
The approval rules for margin and quote value use the Quotes list figure, the value of every line. A quote with many optional extras or several options can therefore ask for approval even though the client's starting total is below your threshold. See [Finalize asks for approval]({{ "/docs/troubleshooting/finalize-asks-for-approval/" | relative_url }}).

## Changes on the beta channel

{% include beta.html since="1.22.56" %}

On the client page an optional item that is not ticked now has a dashed border and reads "Optional · not included", and a section group's header reads "Choose 1 of N". The stable channel shows an unticked item faded and the header as "Choose one option". The totals rules above are the same on both channels.

### Version 1.22.57

{% include beta.html since="1.22.57" %}

An optional section that is switched off keeps its items on the client's page, in grey, under a bar that reads **Not included** and "adds" with the amount. Those items are still in no total. A section discount can also be hidden from the client; hiding it changes what the page displays and never a total.

## Related

- [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }})
- [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }})
- [Glossary]({{ "/docs/troubleshooting/glossary/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
