---
title: Branding
parent: Getting started
nav_order: 8
group: setup
description: Set the company name, logos, accent colour and contact details that appear on your quotes, emails and order tracker.
---

# Branding

Branding is what makes a quote look like it came from your company: your name, your logo, your colour and your contact details. You set it in step 2 of the setup wizard and can change it at any time.

## Before you start

- You have the QuoteOwl **Admin** role.
- You have your logo as an image file. A transparent PNG works best.

## Where to find it

Go to **QuoteOwl → Settings**. On the **General** tab, find the **MSP Branding** card. A **Live Preview** on the right changes as you type.

![MSP Branding card with company name, logo uploads and a Live Preview of a quote]({{ "/assets/images/screenshots/getting-started/branding/01-msp-branding-card.png" | relative_url }}){: width="860" height="568" loading="lazy" }
*Your name, logo and contact details, with a live preview.*
{: .qo-shot }

## The fields

### Company Name

Required, up to 200 characters. It is shown in the quote header, in emails and on the order tracker.

### Logo

Click **Upload Logo** (or **Change Logo**). The WordPress media library opens: pick an existing image or upload a new one, then confirm.

The logo is shown at the top left of your quotes at its own shape. It is never cropped.

{: .tip }
Use a PNG or JPEG. A logo in SVG format is not drawn on the PDF version of a quote; the PDF shows your company name instead.

### Logo for dark backgrounds (optional)

A client can switch the quote page to dark mode, and you can make dark the default (see [Client page theme]({{ "/docs/settings/client-page-theme/" | relative_url }})). A dark logo on a dark page is hard to read, so you can upload a second, light or white version here with **Upload Dark Logo**.

Without one, your normal logo is shown on a light panel in dark mode. Click **Remove** to go back to that.

### Show company name beside the logo

Ticked by default. Clear it if your logo already spells out your company name, so the name is not shown twice. With no logo uploaded, the name is always shown.

### Accent Color

The colour used for buttons and highlights on the client's page and in emails. Pick it with the colour picker or type a six-digit hex code such as `#2563eb`.

If you see **Low contrast with white text**, white text on your colour is hard to read. Choose a darker shade. The warning shows the contrast ratio; aim for at least 4.5:1.

### Contact Email, Contact Phone, Contact Address

Optional. These are shown to the client so they know how to reach you. The email must be a valid address, the phone number can be up to 50 characters and the address up to 500.

## Save

Click **Save Branding** (in the wizard, **Save & Continue**). You see **Branding settings saved.**

![MSP Branding card on the General tab with the three contact fields and the Save Branding button numbered]({{ "/assets/images/screenshots/getting-started/branding/02-contact-details-and-save.png" | relative_url }}){: width="2720" height="2964" loading="lazy" }
*Fill in your contact email, 1, phone, 2, and address, 3, then click Save Branding, 4. The Live Preview shows them.*
{: .qo-shot }

## What your client sees

- **The quote page:** your logo and name at the top, your accent colour on buttons and highlights, your contact details.
- **Emails:** the quote email, reminders and order tracker emails carry your name, logo and colour.
- **The PDF:** your logo and name.
- **The order tracker:** your name, logo and colour.

{: .important }
A quote keeps the branding it had when you finalized it. If you change your logo or colour today, quotes you finalize from now on use the new branding; quotes already sent to clients look as they did. To give a sent quote the new branding, revise it and send the new version.

![Client quote page with the company name and its initials tile, the Accept Proposal button in the accent colour and the company name in the side panel, numbered 1 to 3]({{ "/assets/images/screenshots/getting-started/branding/03-branding-on-the-client-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*1 is your logo and company name, 2 a button in your accent colour, 3 your company in the side panel. Without a logo, letters of your name show.*
{: .qo-shot }

## Related

- [Client page theme]({{ "/docs/settings/client-page-theme/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
