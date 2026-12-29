---
title: The acceptance dialog
parent: What your client sees
nav_order: 14
group: accepting
description: Know every field a client fills in to accept a quote, including your custom fields, terms and per-item acknowledgements.
---

# The acceptance dialog

When a client clicks an Accept button, a dialog opens over the quote. The client reviews the totals, says who they are, confirms they have the authority to sign, and accepts. This article describes every part of the dialog.

## What the dialog contains

The dialog is headed **Confirm Acceptance**. From top to bottom:

1. **Investment Summary.** The totals the client is accepting: **One-Time**, **Monthly** and the headline figure (**First Month Total** or **Total**). When the quote has vendor-billed items, **Estimated vendor cost** is listed apart from the totals.
2. **Full Name**, required. The placeholder reads "Enter your full name".
3. **Title / Role**, not required. The placeholder reads "e.g., IT Director".
4. **Email Address**, required. The placeholder reads "Enter your email address".
5. **Your custom fields**, when you have set any up.
6. **Items to acknowledge**, when the quote has any. See below.
7. **The authority checkbox:** "I certify that I have the authority to sign this proposal on behalf of the listed organization."
8. The line "This acceptance is binding and cannot be undone."
9. **Cancel** and **I Accept**. When you use Zoho Sign for the quote, the second button reads **Accept & Sign**.

![Confirm Acceptance window over the quote with the summary, name, email, authority box and I Accept numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/acceptance-dialog/01-acceptance-dialog.png" | relative_url }}){: width="2720" height="1726" loading="lazy" }
*The client checks the total at 1, fills in 2 and 3, ticks 4, and only then does I Accept, 5, light up.*
{: .qo-shot }

## Accepting

1. The client types their full name.
2. The client types their email address.
3. The client fills in any other required fields. Required fields are marked with a red asterisk.
4. The client ticks each item to acknowledge, if any are listed.
5. The client ticks the authority checkbox.
6. The client clicks **I Accept**.

**I Accept** stays unavailable until the name and email address are filled in, every required custom field is filled in or ticked, every listed item is acknowledged, and the authority checkbox is ticked.

While the acceptance is being sent the button reads "Processing…". Then the page reloads and shows the accepted quote. See [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }}).

The client can leave the dialog without accepting by clicking **Cancel**, clicking outside the dialog or pressing Escape. Nothing is recorded.

### Messages a client may see

| Message | Meaning |
|---|---|
| "Full name is required." | The name box is empty. |
| "Email address is required." | The email box is empty. |
| "Please enter a valid email address." | The email address is not in a valid form. |
| "This proposal has already been accepted." | Someone accepted the quote, perhaps in another tab or on another device. The page reloads and shows the accepted quote. |
| "Too many attempts. Please try again later." | Acceptance was tried too many times in a short period. The client waits and tries again. |
| "Something went wrong. Please check your internet connection and try again." | The page could not reach your website. Nothing was accepted. |
| A message that a newer version has been sent | The page reloads onto the newer version. |

A refusal is shown beside the Accept button, and the client can try again unless the message says the quote is closed.

## Custom fields

You can add your own fields to the dialog under **Settings** → **Quotes** → **Acceptance Form Fields**, for example a purchase order number or a preferred installation date. They appear after the email address, in your order. Each field shows your label, your placeholder text, and an asterisk when you made it required.

| Field kind | What the client gets |
|---|---|
| Text | A one-line box |
| Email | A one-line box for an email address |
| Phone | A one-line box for a phone number |
| Date | A date picker |
| Long text | A larger box for several lines |
| Choice list | A drop-down that starts at "-- Select --" |
| Checkbox | A tick box with your label |

A required checkbox must be ticked before the client can accept.

![Settings page on the Quotes tab with the Acceptance Form Fields card and + Add Field marked]({{ "/assets/images/screenshots/client-experience/acceptance-dialog/02-acceptance-form-fields.png" | relative_url }}){: width="2720" height="2410" loading="lazy" }
*Add your own questions with + Add Field, in the Acceptance Form Fields card on the Quotes tab.*
{: .qo-shot }

## Terms and conditions

Terms are agreed with the checkbox on the quote page, before the dialog opens. The dialog does not repeat them. See [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }}).

How the client reads your terms depends on your setting under **Settings** → **Quotes** → **Terms & Conditions**:

- **No terms:** the agreement sentence mentions none.
- **Terms at a web address:** the words "Terms & Conditions" in the agreement sentence link to your address.
- **Terms shown on the page:** a **Terms & Conditions** fold-out sits near the foot of the quote, and the words in the agreement sentence open it.

## Per-item acknowledgements
{% include beta.html since="1.22.56" %}

You can flag a line item as needing the client's acknowledgement, with a statement of your own, for example "I understand this hardware cannot be returned once ordered."

### On the quote page

- The item's card shows an **Acknowledgement required** badge and the statement under the description.
- When any item is flagged, a line near the top of the items reads "Some items need your acknowledgement".
- In a choose-one set, an option that contains a flagged item is marked "Includes an item needing acknowledgement".
- When the Cost Summary folds the itemized quote away, flagged items stay visible.

### In the dialog

A group headed **Please confirm each of these** lists every flagged item the client has actually selected. Each entry has a tick box, the item's name and your statement. A counter shows progress, for example "1 of 2 confirmed".

Only items in the client's selection are listed. A flagged optional item the client left out, or a flagged item inside an option they did not choose, is not asked about.

**I Accept** stays unavailable until every listed entry is ticked.

If you leave the statement blank, the client sees the default: "I have read this item and accept its terms."

{: .note }
Ticks are not remembered. If the client changes their selection, confirms again or reloads the page, the list starts unticked.

### What is recorded

What the client acknowledged is recorded with the acceptance, in the words they saw. It is shown on the accepted quote, where each item carries an **Acknowledged** badge, and on the PDF, in your team's acceptance email and in the acceptance record.

### Limits

- An item in a term pricing section, a project or a project phase cannot require an acknowledgement.
- The statement is plain text.

## Related

- [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }})
- [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }})
- [Signing with Zoho Sign]({{ "/docs/client-experience/signing-with-zoho-sign/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
- [Acceptance form fields]({{ "/docs/settings/acceptance-form-fields/" | relative_url }})
- [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }})
- [Item acknowledgement]({{ "/docs/quotes/item-acknowledgement/" | relative_url }})
