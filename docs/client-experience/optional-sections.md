---
title: Optional sections
parent: What your client sees
nav_order: 7
group: choices
description: Understand how a client includes or leaves out a whole section with one switch, and how the totals respond.
---

# Optional sections

An optional section lets the client take or leave a whole section with one switch, for example a "Backup add-on" section with five items in it. Every item in the section comes or goes together. This article describes what the client sees.

## What the client sees

An optional section has an **Optional** label beside its title. The section also shows:

- a switch labelled **Include in my quote**;
- the section's state, **Included** or **Not included**;
- what the section costs: its amount when it is included, or "adds" and its amount when it is not, for example "adds $120.00/mo + $400.00 one-time".

Whether the section starts included is your choice in the quote builder (**Starts on** or **Starts off**).

### The control bar
{% include beta.html since="1.22.55" %}

From version 1.22.55 the switch, the state and the amount sit together in one bar under the section heading, and the client can click anywhere on the bar to switch the section.

From version 1.22.56 the bar also shows the state by its look:

- **Included:** the bar is green with an **Included** chip, and a green line runs down the side of the section.
- **Not included:** the bar has a dashed outline. The section's items are hidden, and the count of items stays visible in the heading.

On the stable release the switch sits in the section heading, beside the **Optional** label, and the state and the amount are on a line under the heading.

## Including or leaving out a section

1. The client finds the section. Its heading shows the **Optional** label.
2. The client clicks the **Include in my quote** switch.
3. The section's items appear or disappear, and every total on the page updates.

While a section is not included:

- its items are not in the quote and not in any total;
- the bar shows what including it would add;
- checkboxes and quantity controls inside it cannot be used. They keep their settings and work again when the section is included.

## What kinds of section can be optional

You can make a standard section, a Single-Select section or a project optional. A term pricing section, a project phase and a choose-one group cannot be optional.

When an optional project is priced separately from the main total, switching it on or off changes the **Project Total** row in the side panel instead of the headline total.

## The client must confirm their choice

A quote with an optional section has a **Confirm Configuration** button under **Next Steps**. The client cannot accept until they click it, and must confirm again if they switch a section afterwards. See [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }}).

## In print

A printed page keeps the choice visible. A section that is not included prints one line, "Not included (optional): would add" and its amount, without its items.

## After acceptance

On the accepted quote a section the client included is labelled **Optional · included**. A section the client left out is not shown at all, and it is not billed.

## Related

- [Optional items and quantity changes]({{ "/docs/client-experience/optional-items-and-quantities/" | relative_url }})
- [Optional items, optional sections or choose-one?]({{ "/docs/tips/optional-items-sections-or-choose-one/" | relative_url }})
- [Using options that start off without confusing totals]({{ "/docs/tips/default-off-options/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
