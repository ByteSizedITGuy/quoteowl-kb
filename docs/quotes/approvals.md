---
title: Approvals
parent: Building and sending quotes
nav_order: 26
group: send
description: Understand when a quote needs internal approval, submit it with a reason, and approve or return quotes as an approver.
---

# Approvals

An approval is an **internal** check. When a quote breaks one of your company's pricing rules, one of your own approvers must approve it before it can be finalized. Your client is not involved and is sent nothing until the quote is approved and you send it.

## What triggers an approval

QuoteOwl checks the quote against your pricing rules when you click **Finalize & Generate Link**. A quote needs approval when any of these is true:

| Rule | The quote needs approval when |
|---|---|
| **Margin Floor** | Its overall margin is below your margin floor. |
| **Max Discount** | A line is discounted more than its category allows. |
| **Approval Value Threshold** | Its total is above the amount that needs approval. |
| **Reseller Price Missing** | On a [reseller quote]({{ "/docs/quotes/reseller-quotes/" | relative_url }}), a line the reseller earns on has no reseller price. From stable version 1.22.67 and beta version 1.22.68. |

On a reseller quote, from stable version 1.22.67 and beta version 1.22.68, the margin floor is checked against what the reseller pays you, not the end customer's price. Some reseller quotes that went straight through before now ask for approval.

{% include beta.html since="1.22.71" %}
From beta version 1.22.71 the margin floor looks at what the client can choose. The quote is checked as offered and on each single choice the client can make: every option of a choose-one group or section, each optional item or optional section switched on or off, and each term length. If any of them is below your floor, the quote needs approval, and the request names that choice, for example "10.0% if the client chooses Plans: Basic". A choice the client pays nothing for but that costs you money also needs approval. Quantities are checked as offered. People who cannot see cost see only that the pricing needs review.

These rules are your own. An administrator sets them under **Settings**, with optional overrides for each product category. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

A quote that breaks none of them is finalized straight away, with no approval step.

{: .tip }
You can see trouble coming. The totals bar shows **Below N% floor** when the margin is too low, and a line shows a warning triangle when its margin or its discount is outside the limit for its category.

![Draft quote with a warning triangle on a discounted line and a below floor warning in the totals bar]({{ "/assets/images/screenshots/quotes/approvals/01-pricing-warnings.png" | relative_url }}){: width="2720" height="2022" loading="lazy" }
*1 warns that this line is below your floor, 2 shows the same warning for the whole quote.*
{: .qo-shot }

## Submit a quote for approval

1. Finish the quote and save it.
2. Click **Finalize & Generate Link**.
3. If the quote needs approval, a dialog opens: **This quote needs internal approval**. It lists the reasons, for example that the margin is below your margin floor, with the figures from your own settings. Users who cannot see cost are told only that the quote needs a pricing review.
4. In **Reason for your approvers**, explain why the quote should go out as it is, for example "Competitive displacement — matching an incumbent's price for year one." A reason is required.
5. Click **Submit for Approval**.

![Window titled This quote needs internal approval, with the rules broken, a typed reason and a Submit for Approval button]({{ "/assets/images/screenshots/quotes/approvals/02-submit-for-approval.png" | relative_url }}){: width="2720" height="2176" loading="lazy" }
*1 is why the quote needs approval, 2 is your reason for the approvers, 3 sends it to them.*
{: .qo-shot }

The quote's status becomes **Pending Approval** and it appears in the **Approval Queue**.

You can submit a quote if you created it or if you are an approver yourself.

### How your approvers find out
{% include beta.html since="1.22.58" %}

From version 1.22.58 everyone who can approve quotes (Admins and Managers) is told at once:

- an email with the subject "Quote '(title)' needs your approval";
- a notice the next time they open a WordPress admin page. It is shown once.

Both name the quote, who submitted it and its total value. For an approver with **View Cost** both also give the margin, and the email gives the reason. An approver without it gets no margin figures, and the email gives the reason only as "pricing review".

The person who submits the quote is not notified, even if they are an approver themselves. If nobody else in your team can approve quotes, nobody is told. The quote still waits in the **Approval Queue**.

In earlier versions, including the stable release, approvers are not notified. Tell one of them yourself that the quote is waiting.

## While a quote is awaiting approval

The builder shows a banner: "Awaiting approval — withdraw it to make changes."

- The quote is **locked**. Lines, sections and content blocks cannot be changed, so the approver sees exactly what will be sent.
- Nothing has been sent to your client and there is no client link yet.
- On the **Quotes** list, the quote shows **Pending** on the **Active** tab.

### Withdraw

To change the quote, click **Withdraw** in the banner. The quote returns to **Draft** and leaves the approval queue. Edit it and finalize again; if it still breaks a rule, you are asked for a reason again.

## Approve or return a quote

Approvers see **Approvals** in the QuoteOwl menu, with a count of quotes waiting.

Each quote in the **Approval Queue** shows its title, client, the rep, the total, why it needs approval (**Margin Floor**, **Value Exceeded**, **Max Discount**, **Reseller Price Missing**), and the **Rep's justification**. Approvers who can see cost also see the margin.

### Approve

1. Click **Approve**.
2. Optionally type a **Coaching note** for the rep.
3. Click **Confirm Approve**.

Approving **finalizes the quote**: it is frozen as it stands and gets its client link, and its status becomes **Sent**. The rep is notified.

{: .important }
Approving does not email the client. The rep still opens the quote and uses **View Link / Send Email** to deliver it. See [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }}).

### Return for revision

1. Click **Revision Needed**.
2. Type the **Reason for revision**. It is required.
3. Click **Return for Revision**.

The quote goes back to **Draft**, and the rep is notified with your reason. They change it and finalize again.

If a quote cannot be finalized when you approve it, for example because a credit is larger than the charges, the approval does not go through and the quote stays as it was. Return it for revision with the reason.

## Good practice

- Write the reason for the approver, not for yourself. Say what the client is comparing you with and what you get in return for the concession.
- If you are an approver and you build a quote that breaks a rule, it still goes through the approval step, so there is a record.
- Review the limits from time to time. Rules that everything trips are rules nobody reads.

## Related

- [Margin, cost and who can see them]({{ "/docs/quotes/margin-and-cost/" | relative_url }})
- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
