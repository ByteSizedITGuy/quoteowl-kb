---
title: Optional sections
parent: Building and sending quotes
nav_order: 18
group: sections
description: Let the client add or remove a whole section, or a whole project, with a single switch.
---

# Optional sections

An optional section gives the client one switch for everything in it: every line comes or goes together. Use it for a self-contained add-on such as "Security Awareness Training" or an optional project.

For a switch on a single item, see [Optional items and adjustable quantities]({{ "/docs/quotes/optional-items-and-quantities/" | relative_url }}).

## Make a section optional

1. On the section header, click **Edit section**.
2. Tick **Client can opt out of this whole section**.
3. Choose how it starts:
   - **Starts on**: "Included in the total until the client removes it."
   - **Starts off**: "Left out of the total until the client adds it."
4. Click **Save**.

![The edit form of a section with the opt-out box, the Starts on or Starts off choice and Save numbered]({{ "/assets/images/screenshots/quotes/optional-sections/01-opt-out-setting.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 makes the section optional, 2 chooses whether it starts on or off, 3 is Save.*
{: .qo-shot }

The section header now shows **Optional · starts on** or **Optional · starts off**.

For a project, tick **Client can opt out of this whole project** inside the project block. The same two choices apply.

## How it affects the total

- A section that **starts on** is in the quote's total.
- A section that **starts off** is not. The totals bar lists it, for example "Not in total: Security Awareness Training (starts off, +$250.00/mo)", so you can see what it would add.

![A section header marked Optional, starts off, and the Not in total note in the totals bar]({{ "/assets/images/screenshots/quotes/optional-sections/02-not-in-total.png" | relative_url }}){: width="2720" height="1734" loading="lazy" }
*1 marks a section that starts off, 2 shows that it is not in the total.*
{: .qo-shot }

### Worked example

A quote has managed services at $2,000.00 a month and an optional section "Security Awareness Training" with two lines totalling $250.00 a month.

- **Starts on:** the client opens the quote at $2,250.00 a month and can switch the section off to get $2,000.00.
- **Starts off:** the client opens the quote at $2,000.00 a month and can switch the section on to get $2,250.00.

## Items inside an optional section

Items inside the section can still be optional or have adjustable quantities of their own. An item counts only when the section is switched on **and** the item itself is switched on.

## What the client sees

- A switch labelled **Include in my quote** under the section's heading.
- The page totals change when they use it.
- The client clicks **Confirm Configuration** before accepting, and what they confirmed is what is billed. A section the client switched off is left out of the accepted quote.

### The section bar

{% include beta.html since="1.22.56" %}

The switch is one wide bar under the section heading that shows whether the section is included and its amount. The whole bar can be clicked.

### Included and not-included states

{% include beta.html since="1.22.56" %}

When the section is included, the bar is green with an **Included** chip. When it is not included, the bar is dashed and still shows how many items the section holds.

![The client's quote page with the section bar in green, its Include in my quote switch on and an Included label]({{ "/assets/images/screenshots/quotes/optional-sections/03-client-view-on.png" | relative_url }}){: width="2720" height="1679" loading="lazy" }
*1 is the client's switch, 2 says Included while the section is on.*
{: .qo-shot }

### Items of a section that is not included

{% include beta.html since="1.22.57" %}

A section that is not included keeps its items on the client's page, in grey and not clickable, under a grey bar with a **Not included** chip and "adds" with the amount. The client can read what the section holds before switching it on. The items still count in no total. In earlier versions, and on the stable release, the items are hidden until the client switches the section on.

The printed page and the PDF are the same in every version, and so is an accepted quote: a section the client left out is not shown. See [How clients use optional sections]({{ "/docs/client-experience/optional-sections/" | relative_url }}) for the client's view.

![The client's quote page with a grey section bar, a Not included label and two greyed items beneath it]({{ "/assets/images/screenshots/quotes/optional-sections/04-client-view-off.png" | relative_url }}){: width="2720" height="1679" loading="lazy" }
*1 is the section's bar, 2 says Not included, 3 shows its items in grey.*
{: .qo-shot }

## Which sections can be optional

| Section | Can be optional? |
|---|---|
| Standard section | Yes |
| Single-select section | Yes |
| Project | Yes |
| Term pricing section | No. The client already chooses a term for every line in it. |
| A phase of a project | No. Make the project optional instead. |
| A section group, or an option inside one | No. Add a "None" option to the group instead. |

{: .note }
An optional section with no lines is not offered to the client. The builder marks it **Optional · no lines, not offered** until you add a line. The same goes for an optional project with no phases.

## Credits and optional sections

A section that holds a credit line cannot be made optional, and a credit cannot be added to an optional section. Otherwise the client could switch off the charges and keep the credit. See [Credit lines]({{ "/docs/quotes/credit-lines/" | relative_url }}).

## Related

- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
- [Optional items and adjustable quantities]({{ "/docs/quotes/optional-items-and-quantities/" | relative_url }})
- [Project sections]({{ "/docs/quotes/project-sections/" | relative_url }})
