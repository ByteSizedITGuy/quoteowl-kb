---
title: Project sections
parent: Building and sending quotes
nav_order: 19
group: sections
description: Quote a phased project or statement of work, priced as fixed price or time and materials, inside or beside the quote total.
---

# Project sections

A project section presents a phased plan: an overview, then ordered phases, each with its own scope and price. Use it for onboarding projects, migrations, office moves and any statement of work, on its own or alongside ordinary services in the same quote.

## Create a project

1. Click **+ Project** next to the **Line Items** heading.
2. Type a **Title**, for example "Microsoft 365 Migration", and click **Add Project**.

   ![The new project form in the builder with the + Project button, title box and Add Project button numbered]({{ "/assets/images/screenshots/quotes/project-sections/01-add-project.png" | relative_url }}){: width="2720" height="1720" loading="lazy" }
   *1 is + Project, 2 is the title, 3 is Add Project.*
   {: .qo-shot }

3. In the project block, write the **Overview**. This is the introduction the client reads above the phases.
4. Save the quote if it is brand new. Until then the phase button reads **Save quote to add phases**.
5. Click **+ Add Phase** for each phase. For each phase:
   - Type the phase title, for example "Phase 1: Discovery".
   - Write the **Scope**.
   - Add the phase's deliverables with the buttons at the foot of the phase. Deliverables are ordinary line items.

   ![A project in the builder with its badge, total, overview, first phase and + Add Phase button numbered]({{ "/assets/images/screenshots/quotes/project-sections/02-project-block.png" | relative_url }}){: width="2720" height="2698" loading="lazy" }
   *1 is the Project badge, 2 the project total, 3 the overview, 4 a phase title, 5 moves the phase up or down, 6 its scope, 7 + Add Phase.*
   {: .qo-shot }

6. Use **Move phase up** and **Move phase down** to put the phases in order.

The project's header shows a **Project** badge and the **Project total**.

## Choose the pricing model

Switch between **Fixed Price** and **Time & Materials** at the top of the project. The switch asks you to confirm. Nothing is lost when you switch: your deliverables and your rates and hours are both kept, and only the way phase totals are worked out changes.

![A time and materials project with the pricing choice, total options, rate, hours and phase total numbered]({{ "/assets/images/screenshots/quotes/project-sections/03-project-pricing.png" | relative_url }}){: width="2720" height="2194" loading="lazy" }
*1 chooses Fixed Price or Time & Materials, 2 is Include in quote grand total, 3 lets the client opt out, 4 is the phase's rate and hours, 5 is its total.*
{: .qo-shot }

### Fixed Price

Each phase total is the sum of its deliverables. The client is charged for the deliverables.

Example:

| Phase | Deliverables | Phase total |
|---|---|---|
| Discovery | Site survey $600.00; Documentation $400.00 | $1,000.00 |
| Migration | Mailbox migration, 25 × $40.00 | $1,000.00 |

Project total: **$2,000.00**.

### Time & Materials

Each phase gets a **Rate ($/hr)** and **Hours**. The phase total is rate times hours, and the deliverables listed under the phase describe the scope only. They are not charged on top.

Example: a phase at $150.00 an hour for 12 hours has a phase total of **$1,800.00**, whatever its deliverables add up to.

{: .note }
If a time-and-materials phase has no rate and hours, the client is charged the sum of its deliverables instead. The builder tells you which rule each phase is using.

### How rates and hours are saved

From stable version 1.22.67 and beta version 1.22.68, a phase's rate, hours and text are saved a moment after you type them, and **Save**, **Finalize**, **Preview**, **Clone** and **Save as Template** wait until they are stored.

- **A change cannot be saved.** A message names the phase. What you typed stays on screen, and **Retry** or **Save** sends it again. **Finalize** is not offered until it is stored.
- **You left the quote while a change was failing.** QuoteOwl puts the change back the next time you open the quote, marked as unsaved. This works as long as you have not reloaded or closed the QuoteOwl page in between. If the stored value has changed in the meantime, it shows what you typed and asks you to check the phase. **Finalize**, **Preview**, **Clone**, **Save as Template** and **Export JSON** come back when you choose **I have checked it**.
- **Leave without saving** discards a change you have just typed.

In earlier versions, typing a rate and then the hours within a second could store only the last of the two. If a quote from an earlier version shows a phase without a rate, type it again and save.

## Inside or outside the quote total

Each project has a checkbox: **Include in quote grand total**.

- **Ticked.** "This project total rolls into the headline total the client accepts." The project is part of the one-time total.
- **Not ticked.** "This project shows only in its own pricing section — excluded from the headline total." The client sees the project with its own **Project Total**, priced separately from the main total.

Use the second setting when the project is a separate decision from the monthly services, or when you want the headline number to show only the ongoing agreement.

## Make the whole project optional

Tick **Client can opt out of this whole project** to give the client one switch for the entire project. Choose **Starts on** or **Starts off**. A project with no phases is not offered to the client. See [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }}).

## What the client sees

- The project title and overview.
- A timeline of the phases, in order, each with its scope, deliverables and phase total.
- The project total, either inside the quote's total or as its own **Project Total**.
- On the PDF, a project that is priced separately is printed in its own table with a "Project Total (priced separately)" row.

![The client's quote page with a project overview, three phases on a timeline and the Project Total numbered]({{ "/assets/images/screenshots/quotes/project-sections/04-client-view.png" | relative_url }}){: width="2720" height="1900" loading="lazy" }
*1 is the overview, 2 the phases in order, 3 the project total.*
{: .qo-shot }

## Limits

Inside a project and its phases:

- **No section discount.** The client is charged the phase totals as they stand. Lower the rates, hours or prices instead.
- **No optional items or client-adjustable quantities** on deliverables. The client takes the project as a whole (or not at all, if you made the project optional).
- **No credit lines** and **no vendor-billed lines**.
- A phase cannot be made optional on its own. Make the project optional instead.
- Projects list their deliverables in a timeline, so the card layout setting does not apply to them.

## Remove a phase or a project

Use **Remove phase** on a phase or **Remove project** on the project header.

## Related

- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }})
- [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }})
