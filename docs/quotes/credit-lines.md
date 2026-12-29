---
title: Credit lines
parent: Building and sending quotes
nav_order: 11
group: pricing
description: Take a fixed amount off a quote's one-time or monthly total with a credit the client sees as its own line.
---

# Credit lines

A credit is an amount taken off the quote, shown to the client as its own line with a minus amount. Use it for a goodwill gesture, a trade-in, a first-month concession or a loyalty credit, where you want the client to see what they were given.

A credit is always included, at the amount you set. The client cannot switch it off, and no discount applies to it.

## Add a credit

1. In the quote builder, click **+ Credit** next to the **Line Items** heading. To put it in a section, use **Add Credit** at the foot of that section.

   ![The Line Items area with the Credit button at the top and Add Credit at the foot of a section marked]({{ "/assets/images/screenshots/quotes/credit-lines/01-add-credit-button.png" | relative_url }}){: width="2720" height="1582" loading="lazy" }
   *1 is + Credit at the top of Line Items. 2 is Add Credit at the foot of a section.*
   {: .qo-shot }

2. A line with a **Credit** badge appears, named "Courtesy credit". Click the name to rename it.
3. Under **Applies**, choose **One-time** or **Monthly**.
   - **One-time** comes off the one-time total.
   - **Monthly** comes off the monthly total, every month.
4. Type the **Credit amount $** as a positive number, without a minus sign. Press Enter or click away to apply it.

   ![A new credit line with its name, Applies choice, amount field and warning numbered]({{ "/assets/images/screenshots/quotes/credit-lines/02-credit-fields.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
   *1 marks the line as a credit, 2 is its name, 3 is one-time or monthly, 4 is the amount and 5 shows until you enter one.*
   {: .qo-shot }

5. Optionally click **+ Add description** and say why the client is getting the credit.

{: .note }
A credit is not saved until it has an amount above 0. While a credit has no amount, the quote cannot be saved; the builder says "Enter an amount. This credit is not saved until it has one."

### Worked example

A quote has $1,500.00 of one-time charges and $800.00 a month. You add a one-time credit of $200.00 and a monthly credit of $50.00.

- One-time total: $1,500.00 − $200.00 = **$1,300.00**
- Monthly total: $800.00 − $50.00 = **$750.00**

## The limit: a credit cannot exceed the charges

Credits of one kind can never be more than the charges of the same kind that the client is certain to pay. One-time credits are measured against one-time charges, and monthly credits against monthly charges.

"Certain to pay" matters when the quote has choices. Optional items the client could switch off, and the cheaper options in a choose-one section, are not certain. QuoteOwl works from the lowest amount the client could end up owing.

- If the credits are more than the charges the client always pays, the totals bar shows a warning, and the quote **cannot be finalized** until you lower the credit or add charges.
- If the answer depends on what the client chooses, the bar warns that the quote may be refused when you finalize it.

Example: the only one-time charge on a quote is an optional $300.00 setup item. A $100.00 one-time credit is refused, because the client could switch the setup item off and be left with a negative one-time total. Make the setup item required, or apply the credit to the monthly total instead.

![The quote builder with an oversized credit and the warning in the totals bar marked]({{ "/assets/images/screenshots/quotes/credit-lines/03-credit-over-limit.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*The credit (1) is larger than the one-time charges, so the totals bar (2) warns that the quote can't be sent.*
{: .qo-shot }

## Where a credit can go

A credit can sit:

- outside sections (**Ungrouped**), or
- in a **standard** section that is **not optional**.

A credit cannot sit in a term pricing section, a single-select section, a project or phase, a section group or one of its options, or an optional section. The section list on the credit greys out the sections it cannot move to.

A section that holds a credit cannot be changed to term pricing or single-select, or made optional. Move or remove the credit first.

## What a credit cannot be

A credit is always quantity 1, one-time or monthly, billed by you. It cannot be optional, a deposit, vendor-billed or discounted, and it is not tied to a catalog product.

You cannot make a credit by typing a negative price on an ordinary line. Prices cannot be negative. Use **+ Credit**.

## What the client sees

The credit appears as its own line with a minus amount, for example −$200.00, and the totals are lower by that amount. On a quote with a Cost Summary, the credit is shown as its own **Credit** figure rather than inside a category.

![The client's quote page with a credit shown as a minus amount and the lower total marked]({{ "/assets/images/screenshots/quotes/credit-lines/04-client-view.png" | relative_url }}){: width="2720" height="1726" loading="lazy" }
*1 is the credit, shown to the client as its own line with a minus amount. 2 is the one-time total after the credit.*
{: .qo-shot }

## Related

- [Discounts]({{ "/docs/quotes/discounts/" | relative_url }})
- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
- [Sections]({{ "/docs/quotes/sections/" | relative_url }})
