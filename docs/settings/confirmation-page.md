---
title: The confirmation page
parent: Settings and administration
nav_order: 10
group: client
description: Write the message a client sees straight after accepting a quote, and add a button for the next step.
---

# The confirmation page

The confirmation page is what a client sees in the moment after they accept. Use it to thank them, say what happens next and, if you like, give them one thing to do, such as booking an onboarding call.

## Before you start

You have the QuoteOwl **Admin** role.

## Set it up

1. Go to **QuoteOwl → Settings → Quotes**. The **Confirmation Page** card is at the top.
2. Enter a **Heading**, for example `Thank you, {contactName}!`
3. Enter a **Message**, for example `{companyName} will follow up within 24 hours.`
4. Tick **Display MSP contact information on confirmation page** to show your contact details from [Branding]({{ "/docs/getting-started/branding/" | relative_url }}).
5. To add a button, fill in both **CTA Button Label** (for example "Schedule Onboarding Call") and **CTA Button URL** (for example a booking page). Leave both empty for no button.

   ![Confirmation Page card at the top of the Quotes tab with each field numbered]({{ "/assets/images/screenshots/settings/confirmation-page/01-heading-message-button.png" | relative_url }}){: width="2720" height="2031" loading="lazy" }
   *Set the heading, 1, message, 2, contact details, 3, button wording, 4, and the page the button opens, 5.*
   {: .qo-shot }

6. Check the preview at the bottom of the card. It fills the variables with sample values.
7. Click **Save Settings**. You see **Confirmation settings saved successfully.**

## Variables you can use

Type these exactly, with single curly brackets, in the heading or the message. QuoteOwl replaces them for each client.

| Variable | Becomes |
|---|---|
| `{contactName}` | The client's contact name |
| `{companyName}` | Your company name |
| `{quoteTitle}` | The title of the quote |

{: .note }
`{companyName}` is your own company, not the client's. "Thank you, `{companyName}`!" would thank yourself.

![Confirmation Page card with the template variables, preview and Save Settings button numbered]({{ "/assets/images/screenshots/settings/confirmation-page/02-variables-and-preview.png" | relative_url }}){: width="2720" height="2205" loading="lazy" }
*1 lists the variables you can use, 2 shows how the page will look, and 3 saves it.*
{: .qo-shot }

## What your client sees

Straight after accepting, the quote page shows your heading and message, the button if you set one, and your contact details if you ticked the box.

The confirmation page is one site-wide setting. A change applies to every client who accepts from then on, including on quotes you sent before the change.

![Accepted client page with the confirmation heading and message numbered]({{ "/assets/images/screenshots/settings/confirmation-page/03-client-confirmation.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*Your client sees your heading, 1, and message, 2, once they accept.*
{: .qo-shot }

## Related

- [Acceptance form fields]({{ "/docs/settings/acceptance-form-fields/" | relative_url }})
- [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }})
- [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }})
