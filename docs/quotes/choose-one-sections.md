---
title: Choose-one sections and section groups
parent: Building and sending quotes
nav_order: 16
group: sections
description: Offer the client a choice of one item, or one whole package, and mark the option you recommend.
---

# Choose-one sections and section groups

Use these when the client must pick one thing from a list: Good, Better or Best; a firewall model; a support plan. There are two ways to do it.

| | Single-select section | Section group |
|---|---|---|
| Each option is | One line item | A whole section with its own items |
| Use it for | "Pick one of these three firewalls" | "Pick the Essentials, Standard or Premium package" |
| Starts on | The first item in the section | The recommended option, or the first option if none is recommended |
| Button | **+ Single Select** | **+ Section Group** |

In both, the quote total counts only the option that is selected. The client can change the selection on their page, and the totals follow.

![The Line Items toolbar in the builder with the + Single Select and + Section Group buttons numbered]({{ "/assets/images/screenshots/quotes/choose-one-sections/01-two-buttons.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*1 offers one item per choice. 2 offers a whole section per choice.*
{: .qo-shot }

## Single-select section: pick one item

1. Click **+ Single Select** next to the **Line Items** heading.
2. Type a **Title**, for example "Firewall Options", and optionally a description and an icon.
3. Click **Add Single Select Section**.
4. Add one line item for each choice.
5. Put the item you want selected first at the top. Use **Move up** and **Move down** on the lines.

![A single-select section with three firewall options, with its badge, the Client selects one note and the move buttons numbered]({{ "/assets/images/screenshots/quotes/choose-one-sections/02-single-select-section.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*1 is the section's Single-Select badge, 2 says that the client selects one, 3 moves an item up or down. Put your preferred choice first.*
{: .qo-shot }

The section's header shows **Single-Select** and **Client selects one** instead of a subtotal. Your totals bar counts the first item only, because that is what the client sees selected when they open the quote.

You can also turn an existing standard section into one: click **Edit section** and set **Type** to **Single-Select**.

## Section group: pick one package

### Create the group

1. Click **+ Section Group**.
2. Type a **Title**, for example "Choose Your Plan", and optionally a description.
3. Click **Add Section Group**.

The group is labelled **Single-Select Between Sections**.

### Add the options

1. At the foot of the group, click **+ Add Section to Group**.
2. Type the option's **Title**, for example "Standard", and a description if you want one.
3. Click the add button.
4. Add line items to the option with the buttons at its foot.
5. Repeat for each option.

Each option shows as a card with its number of items, its subtotal and its discount. Click **Expand** to see and edit its items.

{: .note }
An option with no items is not shown to the client. Add at least one item to every option you want offered.

![A section group with three option cards named Essential, Standard and Complete, with the group's badge and buttons numbered]({{ "/assets/images/screenshots/quotes/choose-one-sections/03-section-group.png" | relative_url }}){: width="2720" height="1516" loading="lazy" }
*1 is the group's badge, 2 Expand, 3 Set Recommended, 4 Duplicate, 5 the recommended option, 6 one option card, 7 + Add Section to Group, 8 Duplicate Section with Adj.*
{: .qo-shot }

### Mark the recommended option

On the option's card, click **★ Set Recommended**. The card shows **★ Recommended**, the client sees a **Recommended** badge on it, and that option starts selected when the client opens the quote. Only one option in a group is recommended at a time.

### Copy an option instead of building it again

- **Duplicate** on an option's card copies that option and all its items. The copy is named "(option name) (Copy)". Then change what differs.
- **Duplicate Section with Adj.** at the foot of the group copies the first option and asks for a discount percentage. The copy gets that percentage as a section discount. Enter 0 for a plain copy.

Example: your "1-Year" option totals $1,000.00 a month and none of its items is fixed price or has a discount of its own. Duplicate it with 10, rename the copy "3-Year", and the copy is priced at $900.00 a month, with the discount shown to the client. Fixed-price items and items with their own discount take no share of a section discount; see [Discounts]({{ "/docs/quotes/discounts/" | relative_url }}).

### Reorder, edit and delete

- **Move group up** and **Move group down** move the whole group among your sections.
- **Edit group** changes the title and description.
- **Delete group** asks whether to keep the items (they move to **Ungrouped**) or delete them too. **Delete option** asks the same for one option.

## What the client sees

- Each option is a card with its name and price and, where it applies, what it saves against a dearer option. The recommended option carries a **Recommended** badge.
- One option is selected. The client clicks another to change it, and every total on the page follows.
- The details of the selected option (its items, descriptions and prices) are shown with it.
- When every option has the same list of item names, the options are shown side by side as a comparison table instead.
- If the quote has choices like these, the client clicks **Confirm Configuration** before they can accept. This fixes what they chose.

### Selected marker and card layout

{% include beta.html since="1.22.56" %}

- The selected option is marked with a check and the word **Selected**.
- Option cards follow the card layout setting: two per row, or one per row.

### Selection in green and the comparison table

{% include beta.html since="1.22.56" %}

- The group is headed **Choose 1 of N**.
- The selected option is marked in green, and its details open directly under its card.
- Option cards are at most two per row.
- In a comparison table, each column has a radio button at the top, and a click anywhere in a column chooses it. Without this change, a comparison table shows the options side by side but the client cannot switch between them in the table.

For more on the client's side, see [What your client sees]({{ "/docs/client-experience/" | relative_url }}).

## Limits

- A section group, and an option inside one, cannot be made optional. To let the client take nothing, add an option named "None" with a $0.00 item.
- A credit line cannot sit in a single-select section or in a section group.

## Related

- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Term pricing sections]({{ "/docs/quotes/term-pricing/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
