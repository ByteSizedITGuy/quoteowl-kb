---
title: Margin, cost and who can see them
parent: Building and sending quotes
nav_order: 10
group: pricing
description: Read the margin figures in the quote builder, and understand what a user without cost permission sees and can change.
---

# Margin, cost and who can see them

QuoteOwl tracks what each item costs you as well as what you charge, so you can see your margin while you build a quote. Not everyone on your team needs to see cost, so cost and margin are shown only to users who are allowed to.

Your client never sees cost or margin. They are not on the quote page, the PDF or any email.

## Where margin appears

For users who can see cost:

- **On each line:** the **Cost** field, and a coloured dot with the line's margin percentage. Hover over it for the margin amount.
- **In the totals bar:** **Margin** as a percentage and an amount, **MRR Margin** and **NRR Margin**, **Cost**, **Monthly profit** and **One-time profit**.

![The quote builder with the cost and margin on a line and the margin figures in the totals bar numbered]({{ "/assets/images/screenshots/quotes/margin-and-cost/01-where-margin-appears.png" | relative_url }}){: width="2720" height="2066" loading="lazy" }
*On the line: 1 is Cost and 2 is the margin. In the totals bar: 3 Margin, 4 MRR Margin, 5 NRR Margin, 6 cost and profit.*
{: .qo-shot }

### How the figures are worked out

- Cost of a line = quantity × unit cost.
- Profit = what you charge − cost.
- Margin % = profit ÷ what you charge.

Example: a quote charges $2,000.00 a month for services that cost you $1,200.00, plus $5,000.00 one-time for hardware that costs you $4,250.00.

| | Charge | Cost | Profit | Margin |
|---|---|---|---|---|
| Monthly (MRR) | $2,000.00 | $1,200.00 | $800.00 | 40.0% |
| One-time (NRR) | $5,000.00 | $4,250.00 | $750.00 | 15.0% |
| Overall | $7,000.00 | $5,450.00 | $1,550.00 | 22.1% |

What is not counted: vendor-billed lines (neither their price nor their cost), optional items and sections that start off, and the options of a choose-one section other than the one that starts selected.

## The margin floor

Your administrator sets a **Margin Floor** under **Settings**, and can set a different floor for each product category.

- A line's dot is green, amber or red against the floor for its category.
- A line under its floor shows a warning triangle. Hover to read "Margin (x%) is below the y% floor".
- If the whole quote is under the floor, the totals bar shows **Below y% floor**.

A quote under the floor can still be saved. When you finalize it, it goes for internal approval first. See [Approvals]({{ "/docs/quotes/approvals/" | relative_url }}).

![The quote builder with a warning triangle on a line and a below floor warning in the totals bar]({{ "/assets/images/screenshots/quotes/margin-and-cost/02-below-the-floor.png" | relative_url }}){: width="2720" height="2066" loading="lazy" }
*1 is the triangle on a line under its floor. 2 is the warning when the whole quote is under the floor.*
{: .qo-shot }

## Cost on a line

A line's cost starts as the product's cost in your catalog. On a custom item you type it.

- To change the cost for one quote, click the **Cost** figure on the line and type the new one. A small marker shows that it differs from the catalog; hover to see the catalog figure.
- Changing cost on a quote does not change your catalog.

![A line in the builder with a changed cost and the small dot that marks it numbered]({{ "/assets/images/screenshots/quotes/margin-and-cost/03-change-cost.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*1 is the Cost typed for this quote. The small dot (2) shows it differs from your catalog. Point at the dot to see the catalog cost.*
{: .qo-shot }

## What a user without cost permission sees

A user who is not allowed to see cost:

- has no **Cost** field on lines,
- sees no margin dot, margin warning, **Margin**, **Cost** or profit figures,
- still sees **Total**, **MRR** and **NRR**, which are revenue, not cost,
- does not see cost in templates, the product picker, bundles or a quote export.

Even so, their quotes carry the right cost:

- When they add a **catalog product**, the line takes the product's cost from the catalog behind the scenes. They cannot see it or change it.
- When they add a **custom item**, it has no cost recorded until someone who can see cost enters it.
- When they edit a line, any cost already on it is left alone.

So margins and approval checks work the same whoever builds the quote. A rep who cannot see cost can still be told that a quote needs approval because its margin is too low, but the message does not include the margin figures.

{: .tip }
If reps who cannot see cost often add custom items, have a manager review the cost on those lines before the quote is finalized. A custom item with no cost looks like pure profit.

## Who can see cost

Cost visibility is set per user by an administrator, on the team page in **Settings**. Admins always see cost. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

## Related

- [Approvals]({{ "/docs/quotes/approvals/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [Line item fields]({{ "/docs/quotes/line-item-fields/" | relative_url }})
