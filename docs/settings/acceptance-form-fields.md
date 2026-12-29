---
title: Acceptance form fields
parent: Settings and administration
nav_order: 9
group: client
description: Add your own fields, such as a PO number, to the form a client completes when accepting a quote.
---

# Acceptance form fields

When a client accepts a quote they always give their full name and email address, and can give their title. Acceptance form fields let you ask for more: a purchase order number, a preferred install date, a billing contact, a tick box for something they must confirm.

Fields you define here appear on every quote finalized afterwards. An individual quote can hide a field or change whether it is required.

## Before you start

You have the QuoteOwl **Admin** role.

## Add a field

1. Go to **QuoteOwl → Settings → Quotes** and find the **Acceptance Form Fields** card.
2. Click **+ Add Field**.

   ![Acceptance Form Fields card on the Quotes tab with the + Add Field button marked]({{ "/assets/images/screenshots/settings/acceptance-form-fields/01-add-field-button.png" | relative_url }}){: width="2720" height="2410" loading="lazy" }
   *On the Quotes tab, 1, find the Acceptance Form Fields card and click + Add Field, 2.*
   {: .qo-shot }

3. Enter the **Label** the client will see, for example "PO Number" (up to 200 characters).
4. Choose the **Field Type**:

   | Type | The client gets |
   |---|---|
   | **Text** | A one-line text box |
   | **Email** | A box for an email address |
   | **Phone** | A box for a phone number |
   | **Textarea** | A larger box for several lines |
   | **Select** | A drop-down list of options you define |
   | **Checkbox** | A tick box |
   | **Date** | A date picker |

5. For Text, Email, Phone and Textarea you can enter a **Placeholder**: grey example text shown in the empty box.
6. For Select, add the choices under **Options (max 20)** with **+ Add Option**. Use the arrows to reorder them and **×** to remove one. Each option can be up to 100 characters.

   ![Add Field window set to Select with three sample options, the arrows and + Add Option numbered]({{ "/assets/images/screenshots/settings/acceptance-form-fields/03-select-options.png" | relative_url }}){: width="2720" height="2410" loading="lazy" }
   *With Field Type set to Select, write the choices in 1. 2 adds another choice and 3 changes their order.*
   {: .qo-shot }

7. Tick **Required** if the client must complete the field before they can accept. A required checkbox must be ticked.
8. Click **Save**. You see **Field saved successfully.**

![Add Field window over the Quotes tab with the label, type, placeholder, required box and Save numbered]({{ "/assets/images/screenshots/settings/acceptance-form-fields/02-add-field-window.png" | relative_url }}){: width="2720" height="2410" loading="lazy" }
*Name the field in 1, pick its type in 2 and add a hint in 3. Tick 4 if clients must fill it in, then click Save, 5.*
{: .qo-shot }

You can have up to 20 fields.

## Change the order

Drag a field by the handle at the start of its row. The client sees the fields in this order.

## Edit or delete a field

Click **Edit** or **Delete** on the field's row. Deleting asks you to confirm.

{: .note }
Adding, changing or deleting a field affects quotes finalized from then on. A quote that is already finalized keeps the form it was finalized with, so a client holding an older quote still sees the older fields.

## Keep it short

QuoteOwl warns you when you have more than four required fields: **More than 4 required fields may increase client friction during acceptance**. Every required field is one more thing between the client and "yes". Ask only for what you cannot get any other way.

## Change the form for one quote

In the quote builder, open the **Acceptance Form** panel. For each field you can hide it on this quote or change whether it is required. This can be done until the quote is finalized. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

## What your client sees

When the client clicks to accept, a window asks for **Full Name**, **Title / Role** and **Email Address**, then your fields in order, then a box confirming they have authority to sign. Required fields are marked, and the client cannot complete the acceptance until they are filled in.

## Where the answers go

The client's answers are saved with the acceptance, and you see them on the accepted quote. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

{: .warning }
Do not use these fields to collect card numbers, passwords or other sensitive data. The answers are stored with the quote and shown to your team.

## Related

- [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }})
- [The confirmation page]({{ "/docs/settings/confirmation-page/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
