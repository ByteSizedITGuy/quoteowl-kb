---
title: The acceptance email
parent: After a quote is accepted
nav_order: 2
group: accepted
description: Choose who on your team is emailed when a client accepts a quote, and know what the email and the client's confirmation contain.
---

# The acceptance email

When a client accepts a quote, QuoteOwl emails your team at once. This page covers who receives the email, how to add people, what it says, and what the client sees.

## Who receives it

- **The person who created the quote**, always, at the email address of their WordPress account.
- **Everyone on your notification list.** Each person gets their own message. An address is never mailed twice.

The client does not receive an email from QuoteOwl. They see a confirmation on the quote page.

## Add people to the notification list

You need the QuoteOwl **Admin** role.

1. Go to **Settings** and open the **Quotes** tab.
2. Find **Acceptance Notifications**.
3. In **Also notify**, type one email address per line. You can enter up to 20.
4. Click **Save**.

![Settings page, Quotes tab, with the Also notify box and Save button of the Acceptance Notifications card marked]({{ "/assets/images/screenshots/after-acceptance/acceptance-notifications/01-notification-list.png" | relative_url }}){: width="2720" height="2072" loading="lazy" }
*On the Quotes tab, 1, type one email address per line in 2, then click Save, 3.*
{: .qo-shot }

{: .note }
The same list is used for reseller paperwork and, if you switch it on, for copies of signed Zoho Sign documents.

## What the email says

- **Subject:** Quote '{quote title}' accepted
- A header in your brand colour with your logo.
- The heading **Proposal Accepted** and the sentence "Great news! Your proposal "{title}" has been accepted by {client company}."
- The client's contact name and the time of acceptance. The time is shown in UTC.
- A **View in Dashboard** button that opens the quote.

The email contains no prices, line items, costs or margins, so it is safe to send to anyone on your team.

When a team member recorded the acceptance, the email says who recorded it, how the customer accepted and on what date.

### Acknowledged items
{% include beta.html since="1.22.56" %}

When the quote has items the client had to acknowledge, the email lists each item's name and the statement the client ticked.

## What the client sees

After accepting, the client's quote page shows a confirmation at the top: a heading, a message, an optional button and, if you choose, your contact details. The quote itself is folded away under **View Proposal Details**.

Without any changes the confirmation reads "Thank you, {contact name}!" and "{your company name} will follow up within 24 hours."

To change it:

1. Go to **Settings** and open the **Quotes** tab.
2. In **Confirmation Page**, edit **Heading** and **Message**. You can use `{contactName}`, `{companyName}` and `{quoteTitle}`.
3. Optional: fill in **CTA Button Label** and **CTA Button URL** to add a button, for example a link to book an onboarding call. Leave both empty for no button.
4. Tick or untick **Display MSP contact information on confirmation page**.
5. Check the **Preview** and click **Save Settings**.

![Settings page, Quotes tab, with the fields and preview of the Confirmation Page card numbered]({{ "/assets/images/screenshots/after-acceptance/acceptance-notifications/04-confirmation-page-settings.png" | relative_url }}){: width="2720" height="2732" loading="lazy" }
*Write the heading, 1, and message, 2. 3 shows your contact details, 4 and 5 set the button. Check the preview, 6, before you save.*
{: .qo-shot }

{: .note }
The confirmation is not frozen with the quote. A change here also changes what clients of already accepted quotes see when they open their link again.

## Check that the email reaches you

Use **Send test email** under **Settings**, **Quotes** tab, **Test email**. It sends the real acceptance email, marked [TEST], without touching any quote. See [Email delivery]({{ "/docs/integrations/email-delivery/" | relative_url }}).

![Settings page, Quotes tab, with the Send test email button outlined]({{ "/assets/images/screenshots/after-acceptance/acceptance-notifications/05-send-test-email.png" | relative_url }}){: width="2720" height="1506" loading="lazy" }
*Send test email sends you a copy marked [TEST] without touching any quote.*
{: .qo-shot }

## Other emails after acceptance

| Email | Goes to | More |
|---|---|---|
| Signed, declined or expired signature notice | The quote's creator | [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }}) |
| Reseller paperwork | The quote's creator and the notification list | [Reseller quotes after acceptance]({{ "/docs/after-acceptance/reseller-quotes-after-acceptance/" | relative_url }}) |
| Order tracker email | The client, only when you send it | [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }}) |

## Related

- [What happens when a client accepts]({{ "/docs/after-acceptance/what-happens-on-acceptance/" | relative_url }})
- [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }})
- [The confirmation page]({{ "/docs/settings/confirmation-page/" | relative_url }})
- [Notifications and the test email]({{ "/docs/settings/notifications/" | relative_url }})
