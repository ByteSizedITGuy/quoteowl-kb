---
title: A logo is not showing in the PDF
parent: Troubleshooting and FAQ
nav_order: 11
group: quoting
description: Find out why your logo or your client's logo is missing from a quote PDF, and which image types to use so it appears.
---

# A logo is not showing in the PDF

## What you see

Your logo appears on the client's quote page, but the PDF shows your company name in plain text instead. Or the client's logo is missing. Or a logo you just changed is not on a quote.

![First page of a quote PDF with the company name printed where the logo would be]({{ "/assets/images/screenshots/troubleshooting/logo-missing-in-pdf/01-pdf-without-logo.png" | relative_url }}){: width="2720" height="1308" loading="lazy" }
*When the logo cannot be used, the PDF prints your company name.*
{: .qo-shot }

## Why it happens, and what to do

### Your logo is an SVG file

The client's web page can show an SVG logo. The PDF cannot. The PDF draws your logo only when it is a **PNG**, **JPEG**, **GIF** or **WebP** image. For any other type it prints your company name in the logo's place.

**What to do:**

1. Export your logo as a PNG. A transparent PNG works best.
2. Go to **Settings → General → MSP Branding**.
3. Click **Change Logo**, upload the PNG to the media library, and select it.
4. Click **Save Branding**.

The file must be a real image of one of those types.

### The quote was finalized before you changed the logo

Your branding is copied into a quote at the moment you finalize it. A logo you upload afterwards appears on quotes finalized from then on. Quotes already sent keep the branding they had.

**What to do:** for a quote that must carry the new logo, click **Revise Quote**, finalize the new version and send it.

### The PDF could not fetch the logo

When the PDF is created, your site fetches the logo image from its web address. The logo is skipped, and your company name printed instead, when:

- the image's address does not start with `https://`;
- the image cannot be loaded from its public web address;
- the image takes too long to load.

**What to do:**

1. Make sure your site, including its media files, is served over https.
2. Open the logo's address in a private browser window. If it does not load there, fix that first.
3. Use a reasonably small image file. A logo does not need to be large.

### No logo appears in any PDF at all

If neither your logo nor any client logo ever appears in a PDF, your server may be missing PHP's standard image feature (called GD). Without it the PDF is created with names in place of all logos. Ask your hosting provider to enable the GD extension for PHP.

### The client's logo is missing

A client logo is uploaded on the **Clients** screen, in the client's expanded row, or from the quote builder.

- Accepted types: **PNG**, **JPEG** and **WebP**. SVG and GIF are not accepted for client logos.
- Maximum size: **2 MB**. A larger file shows "File is too large (… MB). Maximum is 2 MB."
- Another type shows "Only PNG, JPEG, and WebP images are supported."
- Only QuoteOwl Admins can upload or remove a client logo.

Like your own branding, the client's logo is copied into the quote when you finalize it. Upload it before finalizing, or revise the quote afterwards.

![The New Quote builder with the client, title, logo upload and Create Quote button numbered]({{ "/assets/images/screenshots/troubleshooting/logo-missing-in-pdf/03-client-logo-on-new-quote.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*While you make a quote, choose the client, 1, and add their logo with 3. 2 is the title and 4 creates the quote.*
{: .qo-shot }

![Clients page with a client's details open and the logo upload marked]({{ "/assets/images/screenshots/troubleshooting/logo-missing-in-pdf/04-client-logo-on-clients.png" | relative_url }}){: width="2720" height="1776" loading="lazy" }
*You can also add the logo on the Clients page, 1: open the client with 2, then click Upload Logo, 3.*
{: .qo-shot }

## What the PDF does differently from the web page

These are intended, not faults:

- **The PDF never uses your dark-background logo.** The PDF is always printed on a light background, so it uses your normal logo.
- **Show company name beside the logo does not apply to the PDF.** With a logo, the PDF shows the logo alone. Without one, it shows your company name.
- **Your logo is never cropped.** It is shown at its own shape. If it looks small, trim empty space around it in the image file.

## Related

- [Branding]({{ "/docs/getting-started/branding/" | relative_url }})
- [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
