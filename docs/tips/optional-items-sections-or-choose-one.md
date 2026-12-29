---
title: Optional items, optional sections or choose-one?
parent: Tips and tricks
nav_order: 2
group: structure
description: Pick the right kind of client choice for what you are offering, so the quote page stays easy to use.
---

# Optional items, optional sections or choose-one?

QuoteOwl gives a client five kinds of choice. They look different on the page and suit different offers. This tip helps you pick.

## The short answer

| You are offering | Use | The client gets |
|---|---|---|
| One extra the client may want | An optional item | A tick box on the item |
| A package of several items that only make sense together | An optional section | One switch for the whole section |
| Alternatives, where the client takes exactly one | A choose-one set | Option cards or a comparison table |
| The same services at different commitment lengths | A term pricing section | A row of term cards |
| "How many do you need?" | An adjustable quantity | Minus and plus buttons |

![Client quote page showing a choose-one set, an optional section with one switch and an optional item, numbered 1 to 3]({{ "/assets/images/screenshots/tips/optional-items-sections-or-choose-one/01-client-view-of-choices.png" | relative_url }}){: width="2720" height="2195" loading="lazy" }
*1 is a choose-one set, 2 an optional section with one switch, 3 a single optional item.*
{: .qo-shot }

## Optional item

**Use it for** a single add-on: a spare power supply, an extra licence, an extended warranty.

**In the builder:** open the item's options and tick **Optional item**. Then set whether it **Starts on** or **Starts off**.

**Watch for:** many optional items in a row turn the quote into a shopping list, and the client has to weigh every one. If several belong together, use an optional section.

![The Item options panel open on a line, with the icon that opens it and each option numbered]({{ "/assets/images/screenshots/tips/optional-items-sections-or-choose-one/02-optional-item-settings.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the icon that opens Item options. 2 to 5 are Optional item, Client can adjust quantity, Fixed price (no discounts) and Client must acknowledge this item.*
{: .qo-shot }

## Optional section

**Use it for** a group of items the client takes or leaves together: a backup add-on with a licence, storage and a setup fee; a whole optional project.

**In the builder:** edit the section and switch on the optional control, then set **Starts on** or **Starts off**. The builder describes it as: "The client ticks one switch and every line in the section comes or goes together."

**Why it beats several optional items:** the client cannot take the licence and leave out the setup fee. The section shows the package's price as one figure, for example "adds $120.00/mo + $400.00 one-time".

**Limits:** a standard section, a Single-Select section or a project can be optional. A term pricing section, a project phase and a choose-one group cannot.

![The edit form of a section with the opt-out box, the Starts on or Starts off choice and Save numbered]({{ "/assets/images/screenshots/tips/optional-items-sections-or-choose-one/03-optional-section-settings.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 makes the section optional, 2 chooses whether it starts on or off, 3 is Save.*
{: .qo-shot }

## Choose-one

**Use it for** alternatives: three service levels, two firewall models, two contract structures.

**In the builder:** a section group with one section per option, or a **Single-Select** section with one item per option. See [Structuring a quote for good, better, best]({{ "/docs/tips/good-better-best/" | relative_url }}).

**Watch for:** one option is always selected, so the client cannot decline the set. If declining is allowed, add an option that represents "none".

## Term pricing

**Use it for** the same services priced by commitment: month-to-month, one year, three years.

**Watch for:** items in a term pricing section cannot be optional and cannot have an adjustable quantity, and the section cannot carry a section discount. Keep optional extras in a separate section.

## Adjustable quantity

**Use it for** per-user or per-device lines where the client knows the count better than you.

**In the builder:** open the item's options and tick **Client can adjust quantity**, then set **Min** and **Max**. Leave **Max** empty for no upper limit.

**Tip:** set the minimum to the smallest number you would actually sell. The client cannot go below it.

## Combining them

- An optional item or adjustable quantity can sit inside a choose-one option or inside an optional section.
- Each kind of choice you add is one more thing for the client to work out. Most quotes read best with one or two kinds.
- Any of these choices, except a term choice on its own, adds the **Confirm Configuration** step before the client can accept.

## Related

- [Optional items and quantity changes]({{ "/docs/client-experience/optional-items-and-quantities/" | relative_url }})
- [How clients use optional sections]({{ "/docs/client-experience/optional-sections/" | relative_url }})
- [Choose-one options, option cards and the comparison table]({{ "/docs/client-experience/choose-one-options/" | relative_url }})
- [Term pricing choices]({{ "/docs/client-experience/term-pricing/" | relative_url }})
- [Using options that start off without confusing totals]({{ "/docs/tips/default-off-options/" | relative_url }})
