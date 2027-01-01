---
title: Pricing governance
parent: Settings and administration
nav_order: 4
group: quotes
description: Set a margin floor, a maximum discount and a value threshold so that quotes outside your rules need internal approval before they reach a client.
---

# Pricing governance

Pricing governance is a set of rules that decide when a quote may go straight to a client and when someone senior has to approve it first. Use it to stop a quote leaving the building with a margin that is too thin, a discount that is too deep, or a value that deserves a second pair of eyes.

Approval here is always internal: it is your own Manager or Admin who approves, never the client.

## Before you start

You have the QuoteOwl **Admin** role.

## Set the rules

1. Go to **QuoteOwl → Settings → Quotes** and find the **Pricing Governance** card, at the bottom of the tab.
2. Under **Global Settings**, fill in the rules you want:

   | Field | A quote needs approval when | If left empty |
   |---|---|---|
   | **Margin Floor (%)** | its overall margin is below this percentage. | The floor is 20% until you save this card for the first time. Saving the field empty stores 0, which switches the margin rule off. |
   | **Max Discount (%)** | a catalog item is offered at more than this percentage below its catalog price. | No limit. |
   | **Approval Value Threshold ($)** | the quote's value is above this amount. | No limit, as long as no amount was ever saved (see the note below). |

3. Click **Save Settings**. You see **Pricing governance settings saved successfully.**

![Pricing Governance card at the bottom of the Quotes tab with the three global limits and Save Settings numbered]({{ "/assets/images/screenshots/settings/pricing-governance/01-global-settings.png" | relative_url }}){: width="2720" height="2203" loading="lazy" }
*Set the lowest margin, 1, the biggest discount, 2, and the quote value that needs approval, 3, then click Save Settings, 4.*
{: .qo-shot }

{: .warning }
Once an **Approval Value Threshold** has been saved, emptying the field and saving does not remove it: the earlier amount stays in force. To stop the rule, enter an amount higher than any quote you will write. Do not enter 0, which sends every quote with a value for approval.

### Per-category overrides

A **Per-Category Overrides** table lists your product categories with the number of products in each. For any category you can set its own **Margin Floor (%)** and **Max Discount (%)**. Leave a field empty to use the global value.

- A category's **Max Discount** replaces the global one for items in that category when a quote is checked.
- A category's **Margin Floor** is what the quote builder compares each line of that category against when it warns about a thin margin.

![Per-Category Overrides table with product counts and the margin floor and discount boxes numbered]({{ "/assets/images/screenshots/settings/pricing-governance/02-per-category-overrides.png" | relative_url }}){: width="2720" height="1952" loading="lazy" }
*Each category shows its product count, 1. Give it its own margin floor, 2, or discount limit, 3, or leave a box empty to use the global one.*
{: .qo-shot }

## What happens when a quote is finalized

When someone clicks **Finalize & Generate Link**, QuoteOwl checks the quote against the rules.

- **Within the rules:** the quote is finalized and its client link is created.
- **Outside a rule:** the quote is not finalized. A window explains which rule was broken and asks for a reason. Submitting it sends the quote for approval.

While a quote is waiting for approval it cannot be edited and has no client link. It can be withdrawn to make changes.

A Manager or an Admin reviews it under **Approvals** in the sidebar. Approving finalizes the quote and creates its client link. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}) for the approval steps.

![Window over the quote builder that names the broken pricing rule and asks for a reason]({{ "/assets/images/screenshots/settings/pricing-governance/03-reason-window.png" | relative_url }}){: width="2720" height="2176" loading="lazy" }
*1 is the rule the quote breaks. Say why in 2 before it goes for approval.*
{: .qo-shot }

### How each rule is measured

- **Margin** is measured on the whole quote. A quote with no revenue is not checked for margin. From beta version 1.22.71 it is measured on the quote as offered and on each single choice the client can make, and a choice the client pays nothing for but that costs you money needs approval too. See [Internal approvals]({{ "/docs/quotes/approvals/" | relative_url }}).
- **Discount** is measured item by item, on the lowest price the client can actually reach for that item, after line discounts, section discounts and term pricing. It is compared with the product's current catalog price, so the discount rule applies to catalog items. The margin and value rules apply to the whole quote.
- **Value** is the quote's monthly total plus its one-time total.

## Warnings in the quote builder

Before anyone finalizes, the builder already shows:

- a warning on a line whose margin is below its category's floor (only to people who can see cost);
- a warning on a line whose discount is above the maximum.

These are warnings. The check that matters happens at finalize.

{: .note }
A salesperson who cannot see cost can still trip the margin rule. QuoteOwl knows the cost of catalog items even when it does not show it. The approval window shows margin figures only to people who are allowed to see cost.

![The quote builder with a warning triangle on a line and a below floor warning in the totals bar]({{ "/assets/images/screenshots/settings/pricing-governance/05-line-warning.png" | relative_url }}){: width="2720" height="2066" loading="lazy" }
*The builder warns you while you work: 1 marks a line under its floor, and 2 shows when the whole quote is under it.*
{: .qo-shot }

## Choosing sensible values

- Start with a margin floor and nothing else. Add a discount limit only if discounting is a real problem.
- Set the value threshold above your typical deal, so that approval is the exception. If most quotes need approval, people stop reading what they approve.
- Make sure at least two people can approve (Managers or Admins), so that one absence does not hold up a deal.

## Related

- [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }})
- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
