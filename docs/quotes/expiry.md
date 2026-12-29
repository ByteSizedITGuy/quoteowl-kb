---
title: Expiry
parent: Building and sending quotes
nav_order: 33
group: after
description: Set how long a quote stays open, close one early, and know what the client sees when a quote has expired.
---

# Expiry

A quote can carry an expiry date: the last day the client can accept it. After that day the client's link stops showing the quote and its prices, so an old quote cannot be accepted, or held up months later as a price you must honour.

## How the expiry date is set

- **Your standard validity period.** An administrator sets **Valid for (days)** under **Quote Validity** in **Settings**. A new quote's expiry is that many days after its **Issue Date**. Set to 0, quotes never expire unless you give one a date. Changing the setting does not affect quotes that already exist.

  ![Quote Validity card on the Quotes settings tab with 30 days entered]({{ "/assets/images/screenshots/quotes/expiry/01-quote-validity-setting.png" | relative_url }}){: width="2720" height="2017" loading="lazy" }
  *Set how many days a new quote stays open. Each quote can still have its own date.*
  {: .qo-shot }

- **This quote's own date.** In the quote builder, type a date in **Expires** to override the standard period for this quote. Clear the field to go back to the standard period.

![Draft quote details with the Issue Date and Expires fields marked]({{ "/assets/images/screenshots/quotes/expiry/02-expires-on-a-quote.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*The expiry date, 2, counts from the issue date, 1, unless you type your own.*
{: .qo-shot }

The expiry is counted from the **issue date**, not from the day you typed the quote. If you set the issue date back, the expiry moves back with it, unless you typed your own expiry date, which is kept.

Example: your validity period is 30 days. A quote issued on 1 June expires on 1 July. You set the issue date back to 20 May because that is when you quoted verbally, and the expiry becomes 19 June.

The **Expires** field can be changed while the quote is a draft. It becomes part of the client's copy when you finalize.

## What the client sees before expiry

The quote page and the PDF show the date the quote is valid until. The quote can be accepted through the **end** of that day.

## What happens when the date passes

Nothing needs to be done; the date takes effect by itself.

- **The client link shows a notice instead of the quote.** No items and no prices are shown:

  > This proposal has expired. Please contact your account manager at (your company) to request a revised quote.

  ![Page saying the proposal has expired and to contact the account manager for a revised quote]({{ "/assets/images/screenshots/quotes/expiry/03-client-expiry-notice.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
  *After expiry the client sees this notice, with no items or prices.*
  {: .qo-shot }

- **The quote cannot be accepted.**
- **Follow-up reminders stop.**
- **Mark as accepted…** is unavailable in the action bar, with the reason "This quote has expired — revise it to issue a new offer".

{: .note }
The quote's **status** on the Quotes list does not change by itself when the date passes. A quote that was **Sent** or **Viewed** still shows that status. Look at the **Expires** date in the builder, or mark the quote **Expired** yourself to make it obvious in the list.

An **accepted** quote is not affected by its expiry date. The client's page keeps showing what they accepted.

## Close a quote early: Expire

To close a quote before its date, or to mark one whose date has passed:

1. On the **Quotes** list, find the quote. It must be **Sent** or **Viewed**.
2. Click the **Expire** icon at the end of the row.

   ![Quotes list with the Expire icon marked on a sent quote and the revise icon marked on an expired quote]({{ "/assets/images/screenshots/quotes/expiry/04-expire-and-revise-on-list.png" | relative_url }}){: width="2720" height="1785" loading="lazy" }
   *1 closes a sent quote early. The quote then shows 2, and later the hint 3. 4 starts a new version of it.*
   {: .qo-shot }

3. Confirm **Expire quote**.

The status becomes **Expired**, and the client can no longer view or accept the quote. Their link shows the same expiry notice.

Expired quotes stay on the **Active** tab until you archive them, marked **Archivable**. On the **Archived** tab you can filter by **Expired**.

## Offer an expired quote again

An expired quote is not reopened by changing its date. Issue a new version instead:

1. On the **Quotes** list, click **Revise quote — creates a new version** on the expired quote.
2. Check prices and the new **Expires** date on the draft.
3. Finalize and send it.

See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).

In the builder, the preview button on an expired quote reads **Preview what the client was sent**, so you can still see exactly what was offered.

### Emailing an expired quote

**Send Email to Client** is refused for an expired quote, with the reason: its link would show the client an expiry notice and no prices. Revise the quote and send the new version.

The review link for an expired quote shows the same notice as the client link. To read an expired quote, sign in and use the preview.

## Tips

- Pick a validity period that matches how long your supplier prices hold.
- A shorter expiry on a discounted quote gives the client a reason to decide.
- Use the {% raw %}`{{date_expires}}`{% endraw %} placeholder in a content block to state the deadline in your own words. See [Content blocks in a quote]({{ "/docs/quotes/content-blocks-in-a-quote/" | relative_url }}).

## Related

- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
- [Archive and restore quotes]({{ "/docs/quotes/archive-and-restore/" | relative_url }})
- [Follow-up reminders]({{ "/docs/quotes/follow-up-reminders/" | relative_url }})
