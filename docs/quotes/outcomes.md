---
title: "Outcomes: won, lost, no decision"
parent: Building and sending quotes
nav_order: 37
group: after
description: Record how a quote ended and why, so your win rate and template figures mean something.
---

# Outcomes: won, lost, no decision

An outcome tag records how a quote ended, **Won**, **Lost** or **No Decision**, with an optional reason. Tagging takes a few seconds and is what makes the win rate on each template meaningful.

## When you can tag an outcome

The **Tag Outcome** button appears in the quote builder's action bar when a quote is **Accepted** or **Expired**.

{: .note }
An accepted quote is not tagged **Won** automatically. Tag it yourself.

To record a quote as lost while it is still Sent or Viewed, mark it **Expired** from the **Quotes** list first (see [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})), then tag it.

## Tag an outcome

1. Open the quote and click **Tag Outcome**.

   ![Expired quote with the Tag Outcome button marked in the header]({{ "/assets/images/screenshots/quotes/outcomes/01-tag-outcome-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *Tag Outcome appears once a quote is accepted or expired.*
   {: .qo-shot }

2. In **Tag Quote Outcome**, choose **Won**, **Lost** or **No Decision**.
3. Optionally give a reason. Click one of the **Suggested reasons** or type your own in **Reason (optional)**.

   | Outcome | Suggested reasons |
   |---|---|
   | **Won** | Won on value; Won on price |
   | **Lost** | Price too high; Chose competitor; Budget frozen; Timeline mismatch |
   | **No Decision** | Budget frozen; Timeline mismatch; Lost contact; Project cancelled |

4. Click **Save Outcome**.

![Tag Quote Outcome window with Lost chosen, suggested reasons and Save Outcome]({{ "/assets/images/screenshots/quotes/outcomes/02-tag-outcome-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*1 pick the outcome, 2 click a suggested reason or 3 type your own, then 4 save.*
{: .qo-shot }

## Where the outcome shows

- In the builder, a line under the header that reads **Outcome:**, followed by the tag and your reason.

  ![Expired quote with an outcome line reading Lost, Chose competitor, and an Update Outcome button]({{ "/assets/images/screenshots/quotes/outcomes/03-outcome-on-the-quote.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
  *1 is the outcome and its reason, 2 lets you change them.*
  {: .qo-shot }

- On the **Quotes** list, beside the status.

  ![Quotes list with a Lost tag beside the Expired status of one quote]({{ "/assets/images/screenshots/quotes/outcomes/04-outcome-on-the-list.png" | relative_url }}){: width="2720" height="1785" loading="lazy" }
  *The Quotes list shows the outcome beside the status.*
  {: .qo-shot }

- On a template's page, in its **Win Rate**, **Won** and **Lost** figures and its list of recent quotes. See [Templates]({{ "/docs/quotes/templates/" | relative_url }}).

## Change an outcome

Once a quote is tagged, the button reads **Update Outcome**. Click it, change the outcome or the reason, and save.

## Tips

- Agree with your team on which reasons to use. Five consistent reasons tell you more than fifty free-text ones.
- Use **No Decision** for quotes where the client went quiet or the project was shelved. Mixing those into **Lost** hides how often you lose on price.
- Tag as you archive. A quote is easiest to classify when it has just ended.

## Related

- [The quotes list]({{ "/docs/quotes/quotes-list/" | relative_url }})
- [Archive and restore quotes]({{ "/docs/quotes/archive-and-restore/" | relative_url }})
- [Templates]({{ "/docs/quotes/templates/" | relative_url }})
