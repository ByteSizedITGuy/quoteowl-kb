---
title: Finalize asks for approval or is refused
parent: Troubleshooting and FAQ
nav_order: 9
group: quoting
description: Understand why Finalize opens an internal approval request or shows an error, and what to do to get the quote out.
---

# Finalize asks for approval or is refused

## What you see

You click **Finalize & Generate Link** and, instead of the client link, one of these happens:

- A dialog opens titled "This quote needs internal approval".
- A red message appears at the top of the builder and the quote stays a draft.
- The **Finalize & Generate Link** button is not there at all.

## The approval dialog

### Why it happens

Your company has set pricing rules under **Settings → Quotes → Pricing Governance**. When a quote breaks one of them, QuoteOwl asks for an internal approval before the quote can go out. The dialog lists which rule applies:

| The dialog says | The rule |
|---|---|
| "The margin (18.0%) is below your margin floor (20.0%)." | The quote's margin is below **Margin Floor (%)**. If no floor has been set, 20% is used. |
| "The quote total ($12,000.00) is above the amount that needs approval ($10,000.00)." | The quote's value is above **Approval Value Threshold ($)**. This rule is off until you set an amount. |
| "A line is discounted more than its category allows." | A catalog line is discounted, compared with the product's current catalog price, by more than **Max Discount (%)**. A category can have its own limit under **Per-Category Overrides**. This rule is off until you set a limit. |

{: .important }
This is an **internal** approval. One of your own approvers decides. Your client is not asked for anything, and nothing is sent to your client until the quote is approved.

If you are not allowed to see cost, the margin line reads "The margin is below your margin floor." without the percentages.

The value rule looks at the value of **every** line on the quote, including optional items that start off and every option of a choose-one group. A quote can therefore need approval even when the client's starting total is under your threshold.

{% include beta.html since="1.22.71" %}
From beta version 1.22.71 the margin rule checks the quote as offered and each single choice the client can make (each option, each optional item or section switched on or off, each term length). The message names the choice that is below your floor, for example "The margin is 10.0% if the client chooses Plans: Basic". A choice the client pays nothing for but that costs you money is also reported. To pass, raise the price of that choice or remove it. Before 1.22.71, and in the stable release, the margin rule looks at the value of every line added together. See [Totals on the client page differ from the quote builder]({{ "/docs/troubleshooting/totals-differ-from-builder/" | relative_url }}).

### What to do

1. Type why this pricing is right in **Reason for your approvers**. The field is required.
2. Click **Submit for Approval**.

   ![This quote needs internal approval window over a draft, with a reason box and Submit for Approval]({{ "/assets/images/screenshots/troubleshooting/finalize-asks-for-approval/01-approval-dialog.png" | relative_url }}){: width="2720" height="2176" loading="lazy" }
   *1 says which rule was broken. Write your reason in 2, then click Submit for Approval, 3.*
   {: .qo-shot }

3. The quote's status becomes **Pending Approval** and it appears on the **Approvals** screen.
4. Wait for the decision, or change the quote so it no longer breaks the rule (see "Withdraw" below).

If the quote no longer breaks a rule when you submit, it is finalized straight away and the link dialog opens.

**Who can submit:** the person who created the quote, or anyone who can approve quotes. Others see "Only the person who created this quote, or someone who can approve quotes, can submit it for internal approval. Ask one of them to finalize it."

### Do I need to tell an approver?
{% include beta.html since="1.22.58" %}

Not from version 1.22.58. Everyone who can approve quotes, except the person who submitted this one, gets an email and a WordPress notice. If they say they got nothing, see [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}). If you are the only person who can approve quotes, open **Approvals** yourself.

In earlier versions, including the stable release, nobody is notified. Tell one of your approvers that the quote is waiting.

### The request cannot be saved
{% include beta.html since="1.22.59" text="Fixed in the beta release channel." %}

In versions before 1.22.59, including the stable release, a quote that breaks all three rules at once (margin floor, value threshold and maximum discount) cannot be submitted. The message is "The approval request could not be saved, so the quote was not submitted. Try again.", and trying again does not help. Change the quote so that it breaks only two of the rules, or ask an Admin to raise one of the limits while you submit it.

### What the approver does

Admins and Managers can approve. They open **Approvals** in the QuoteOwl menu, where each waiting quote shows the rule it broke, the client, the amount and the reason you gave.

- **Approve**, then **Confirm Approve**, finalizes the quote as it stands. Its status becomes **Sent** and its client link exists. The approver can add an optional coaching note.
- **Revision Needed**, then **Return for Revision**, sends the quote back to **Draft**. A reason is required.

Either way, you get a notice and an email with the decision and the approver's note.

{: .warning }
Approving finalizes the quote but does not email your client. After approval, open the quote, click **View Link / Send Email**, and send or copy the client link yourself.

### Withdraw

While a quote is waiting it is locked, and the builder shows "Awaiting approval — withdraw it to make changes." Click **Withdraw** to return it to **Draft** and take it out of the approval queue. Then edit it and finalize again.

### Changing the rules

A QuoteOwl Admin can change the limits under **Settings → Quotes → Pricing Governance**:

1. Under **Global Settings**, set **Margin Floor (%)**, **Max Discount (%)** and **Approval Value Threshold ($)**. Leave the last two empty for no limit.
2. Under **Per-Category Overrides**, set a different maximum discount for a product category. Leave a field empty to use the global setting. A category's own **Margin Floor (%)** changes the low-margin warning shown on that category's lines in the quote builder; the approval check at Finalize compares the whole quote's margin with the global floor.
3. Click **Save Settings**.

![Quotes tab in Settings with the Pricing Governance limits and the table of category overrides]({{ "/assets/images/screenshots/troubleshooting/finalize-asks-for-approval/04-pricing-governance.png" | relative_url }}){: width="2720" height="1955" loading="lazy" }
*1 to 3 are the limits for every quote. Per-Category Overrides, 4, sets them for one kind of product. Click Save Settings, 5.*
{: .qo-shot }

## Finalize is refused with a message

| Message | Why | What to do |
|---|---|---|
| "The one-time credits on this quote ($X) are more than its one-time charges the client always pays ($Y). Optional items, choices and deposits do not count. Lower the credit or add one-time charges." (also for monthly credits) | A credit must never be able to push a total below zero, whatever the client chooses. Only charges the client is certain to pay count against it. | Lower the credit, or add required charges of the same kind (one-time or monthly). |
| "…comes to less than zero. Fix its discount or quantity; to take money off the quote, add a credit instead." | A line's discount is larger than its price. | Correct the discount or quantity. To give money off, use **+ Credit**. |
| "A line item cannot have a negative price. Add a credit instead." | An ordinary line has a negative price. | Remove the negative price and add a credit. |
| "A line item change has not been saved yet. Save the quote first." | The quote has unsaved changes. | Click **Save**, then finalize. |
| "This quote has already been finalized. Clone it to create a revision." | The quote is already sent. | Open the sent quote and use **Revise Quote**. |
| "This quote is awaiting internal approval. It is finalized when one of your approvers approves it." | It is already in the approval queue. | Wait, or click **Withdraw**. |
| "The approval request could not be saved, so the quote was not submitted. Try again." | The request did not go through. | Try again. If it keeps failing, see [How to send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }}). |

### Messages about acknowledgements and attachments

{% include beta.html since="1.22.56" %}

Two more messages exist on the beta channel:

| Message | What to do |
|---|---|
| "…requires a client acknowledgement, but it sits in a choice inside another choice, which the client page does not show. Move the item, or switch its acknowledgement off." | Move the item out of the nested choice, or untick **Client must acknowledge this item**. |
| "The attachment … is marked for the client but its file is missing or damaged on the server. Remove it from the quote, or remove it and attach it again, then finalize." | Remove the file from the **Attachments** panel and attach it again. |

## The Finalize button is missing or greyed out

**Finalize & Generate Link** needs a saved **Draft** with at least one line item and no unsaved changes. Hover over the greyed-out button to see the reason:

- "Save changes first" — click **Save**.
- "Add line items first" — add at least one line.
- "Quote must be in draft status" — the quote is already sent, awaiting approval or expired. See [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }}).

## Related

- [Approvals]({{ "/docs/quotes/approvals/" | relative_url }})
- [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }})
- [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }})
- [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
