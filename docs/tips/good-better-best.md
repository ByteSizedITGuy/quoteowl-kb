---
title: Structuring a quote for good, better, best
parent: Tips and tricks
nav_order: 1
group: structure
description: Build a three-option quote that shows clearly on the client page and steers the client to the option you recommend.
---

# Structuring a quote for good, better, best

Offering three levels lets the client choose instead of deciding yes or no. QuoteOwl has a structure made for this: a section group, where each option is its own section and the client takes exactly one. This tip shows how to build it so it reads well on the client page.

## Build it as a section group

1. In the quote builder, click **+ Section Group** and give the group a title, for example "Managed IT plan".
2. Add one section to the group for each option: "Good", "Better", "Best".
3. Add each option's items to its section.
4. On the option you want to steer the client to, click **★ Set Recommended**.

![Line Items in the quote builder with a section group of Essential, Standard and Complete sections, numbered 1 to 5]({{ "/assets/images/screenshots/tips/good-better-best/01-section-group-in-builder.png" | relative_url }}){: width="2720" height="1516" loading="lazy" }
*1 adds a section group, 2 is its title. Click 3 on the option you recommend, which then shows 5. 4 copies an option.*
{: .qo-shot }

Once you have built one option, **Duplicate** on its card gives you a copy to adjust into the next one.

On the client page the options appear side by side and one option is always selected. See [Choose-one options, option cards and the comparison table]({{ "/docs/client-experience/choose-one-options/" | relative_url }}).

## Tip 1: Recommend the option you want accepted

The recommended option does two things at once: it gets a star and a **★ Recommended** badge, and it is the option selected when the client first opens the page. The totals the client first sees are therefore the totals of your recommended option.

If you recommend nothing, the first option in the group starts selected. Put your options in the order that makes that a sensible default.

## Tip 2: Decide between cards and the comparison table

QuoteOwl picks the presentation from your item names:

| Your options | The client sees |
|---|---|
| Every option has items with exactly the same names | A comparison table: one row per item, one column per option, with a **Total** row |
| The item names differ between options | Option cards, with the selected option's items shown with them |

Use the table when the options are the same things at different levels, for example the same five services at three service tiers. Name the items identically in each option and the table lines them up.

Use cards when the options are different things, for example three different laptop models. Different names are natural here and the cards show each option's own items and descriptions.

![Client quote page with three option cards, one selected and recommended, its included items below and the side panel totals, numbered 1 to 6]({{ "/assets/images/screenshots/tips/good-better-best/02-option-cards.png" | relative_url }}){: width="2720" height="1999" loading="lazy" }
*1 is the choice, 2 your recommendation, 3 the selected option, 4 its saving, 5 its details, 6 the totals, which change with it.*
{: .qo-shot }

### Choosing from the comparison table
{% include beta.html since="1.22.56" %}

The client can choose an option from the comparison table from version 1.22.56. On the stable release the table can be read but not clicked, so the client cannot leave the option that starts selected.

{: .warning }
Until your site has 1.22.56, make at least one item name differ between options so the client gets option cards.

## Tip 3: Let the page show the saving

Each cheaper option shows what it saves against the most expensive option, for example "Save $150.00/mo". This appears on its own; you do not enter it. When all the options are of one kind (all monthly, or all one-time) a percentage is shown as well.

That comparison flatters your middle option when the top option is priced well above it. It does nothing for you when all three options cost about the same.

## Tip 4: Add a "None" option instead of making the group optional

A choose-one group cannot be made optional, and one option is always selected. If the client should be able to decline the whole offer, add an option that represents declining, for example "No backup plan", containing a zero-priced line that says so.

## Tip 5: Keep options comparable

- Use the same billing type across options where you can. An option that is all monthly beside one that is all one-time is hard to compare, and no saving percentage is shown.
- Keep option titles short. They are the card titles and the table's column headings.
- Give each option a one-line description. It appears with the selected option's details.
- An item inside an option can be optional or have an adjustable quantity. Use that sparingly: the option's price then moves as the client ticks, which makes the three prices harder to compare.

## Simpler alternative: a Single-Select section

If each option is one item, you do not need a group. Create a section of type **Single-Select** and add one item per option. The client sees the items as selectable cards under "Choose one option", with the first item selected.

## What the client must do

Any quote with a choose-one set asks the client to click **Confirm Configuration** before accepting, even if they keep the recommended option. Mention it when you send the quote; it is the step clients most often miss.

![Next Steps with Configuration pending, Confirm Configuration, the agreement box and a grey Accept button numbered 1 to 5]({{ "/assets/images/screenshots/tips/good-better-best/04-confirm-configuration.png" | relative_url }}){: width="2720" height="1720" loading="lazy" }
*While 1 shows, the client clicks 2 and ticks 3. Until then 4 says why the Accept button, 5, stays grey.*
{: .qo-shot }

## Related

- [Choose-one options, option cards and the comparison table]({{ "/docs/client-experience/choose-one-options/" | relative_url }})
- [Optional items, optional sections or choose-one?]({{ "/docs/tips/optional-items-sections-or-choose-one/" | relative_url }})
- [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
