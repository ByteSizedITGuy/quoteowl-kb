---
title: Sections
parent: Building and sending quotes
nav_order: 14
group: sections
description: Group a quote's items into sections, choose the right section type, and reorder, edit or delete sections.
---

# Sections

Sections split a quote into named parts, such as "Managed Services", "Hardware" and "Onboarding". Some section types also change how the client buys: pick one option, pick a contract term, or follow a phased project.

A quote does not need sections. Items that are in no section appear under **Ungrouped**.

## Section types

| Button | Type | Use it when |
|---|---|---|
| **+ Section** | Standard | You want a named group of items. Every item is included unless you make it optional. |
| **+ Single Select** | Single-select | The client must pick exactly one of the items in the section. See [Choose-one sections and section groups]({{ "/docs/quotes/choose-one-sections/" | relative_url }}). |
| **+ Section Group** | Section group | The client must pick one of several whole packages, each with its own items. See [Choose-one sections and section groups]({{ "/docs/quotes/choose-one-sections/" | relative_url }}). |
| **+ Term Pricing** | Term pricing | The price depends on the contract length the client chooses. See [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }}). |
| **+ Project** | Project | You are quoting a phased project or statement of work. See [Project sections]({{ "/docs/quotes/project-sections/" | relative_url }}). |

![The Line Items toolbar in the builder with the five section buttons numbered]({{ "/assets/images/screenshots/quotes/sections/01-section-buttons.png" | relative_url }}){: width="2720" height="2378" loading="lazy" }
*1 + Section, 2 + Term Pricing, 3 + Single Select, 4 + Section Group, 5 + Project.*
{: .qo-shot }

## Add a standard section

1. Click **+ Section** next to the **Line Items** heading.
2. Type a **Title** (required), for example "Firewall Options".
3. Optionally add a **Description** ("Brief description visible to the client") and pick an **Icon**.
4. Click **Add Section**.

![The new section form in the builder with its title, description, icons and Add Section button numbered]({{ "/assets/images/screenshots/quotes/sections/02-add-section.png" | relative_url }}){: width="2720" height="1637" loading="lazy" }
*1 is the title, 2 the description, 3 the icon, 4 Add Section. Only the title is required.*
{: .qo-shot }

On a brand-new quote you can add sections straight away, but you must save the quote before you can put items in them. The builder says "Save the quote to assign items to sections."

The client sees the title, the description and the icon as the heading of that part of the quote.

## Put items in a section

- Use **Add item from catalog to (section)**, **Add Custom Item** or **Add Credit** at the foot of the section, or
- on any line, choose the section from **Assign to section**.

![A section in the builder with a line's section list and the three buttons at the foot of the section numbered]({{ "/assets/images/screenshots/quotes/sections/03-items-in-a-section.png" | relative_url }}){: width="2720" height="2378" loading="lazy" }
*1 moves a line to another section. 2 to 4 add a catalog item, a custom item or a credit to this section.*
{: .qo-shot }

## Read a section's header

The header shows the title, a badge for its type (**Single-Select** or **Term Pricing**), the number of items, and the **Subtotal** (monthly and one-time). An optional section shows **Optional · starts on** or **Optional · starts off**.

Click the arrow at the left of the header to collapse or expand the section while you work. This only affects your view of the builder.

![Two section headers in the builder with each badge, figure and button numbered]({{ "/assets/images/screenshots/quotes/sections/04-section-header.png" | relative_url }}){: width="2720" height="2654" loading="lazy" }
*1 collapses the section, 2 title, 3 type badge, 4 item count, 5 Optional label, 6 subtotal, 7 moves the section, 8 edits it, 9 deletes it.*
{: .qo-shot }

## Edit a section

Click the pencil (**Edit section**) on the header. You can change:

- **Title**, **Description** and **Icon**.
- **Type**: **Standard**, **Single-Select** or **Term Pricing**.
- **Discount**: **None**, **% Off** or **$ Off**, with an optional label such as "Multi-Year Discount". See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).
- **Client can opt out of this whole section**. See [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }}).
- **Item cards on the client page** for this section. See [Display options for the client page]({{ "/docs/quotes/client-page-display-options/" | relative_url }}).
- **Terms**, on a term pricing section.

Click **Save**.

### Show this discount to the client

{% include beta.html since="1.22.57" %}

A section with a discount also has a **Show this discount to the client** box in **Edit section**. Untick it to give the client the lower prices without showing a discount. See [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

{: .note }
A section that holds a credit line cannot become term pricing, single-select or optional. Move or remove the credit first.

## Reorder sections

Use **Move section up** and **Move section down** on the header. Sections and section groups share one order, and the client sees them in that order.

## Delete a section

Click the bin (**Delete section**). QuoteOwl asks what to do with the items:

- **Delete section, keep items** removes the section and moves its items to **Ungrouped**.
- **Delete section and N items** removes the section and everything in it.

For an empty section, the dialog only asks you to confirm with **Delete section**.

## What works in which section

| | Standard | Single-select | Section group option | Term pricing | Project / phase |
|---|---|---|---|---|---|
| Optional items and adjustable quantities | Yes | Not applicable | Yes | No | No |
| Whole section optional | Yes | Yes | No | No | Project only |
| Section discount | Yes | Yes | Yes | No | No |
| Credit lines | Yes, if the section is not optional | No | No | No | No |
| Vendor-billed lines | Yes | Yes | Yes | No | No |

### Item acknowledgement

{% include beta.html since="1.22.56" %}

An item can require the client's acknowledgement in a standard section, a single-select section or a section group option, but not in a term pricing section, a project or a phase. See [Item acknowledgement]({{ "/docs/quotes/item-acknowledgement/" | relative_url }}).

## Related

- [Choose-one sections and section groups]({{ "/docs/quotes/choose-one-sections/" | relative_url }})
- [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }})
- [Project sections]({{ "/docs/quotes/project-sections/" | relative_url }})
- [Optional sections]({{ "/docs/quotes/optional-sections/" | relative_url }})
