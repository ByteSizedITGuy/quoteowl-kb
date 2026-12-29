---
title: Client page theme
parent: Settings and administration
nav_order: 11
group: client
description: Choose whether clients first see your quote pages in light mode, dark mode, or whatever their own device uses.
---

# Client page theme

Client pages can be shown light or dark. This setting chooses which one a client sees the first time. It covers the quote page, the password page and the order tracker.

## Before you start

You have the QuoteOwl **Admin** role.

## Choose the default

1. Go to **QuoteOwl → Settings**. On the **General** tab, find the **Client page theme** card.
2. Under **Default theme**, choose one:

   | Option | The client first sees |
   |---|---|
   | **Light** | A light page. This is the starting setting. |
   | **Dark** | A dark page. |
   | **Match the client's device** | Dark when their phone or computer is set to dark, light otherwise. |

3. Click **Save**. You see **Saved.**

![Client page theme card on the General tab with the three theme choices and Save button numbered]({{ "/assets/images/screenshots/settings/client-page-theme/01-default-theme.png" | relative_url }}){: width="2720" height="2143" loading="lazy" }
*1 is the General tab. 2 sets the theme clients see first: light, dark or their own device's setting. 3 saves it.*
{: .qo-shot }

The setting takes effect immediately on every client page, including quotes already sent.

## What your client sees

- The page opens in the theme you chose.
- A button on the page lets the client switch between light and dark. Their choice is remembered on that device and wins over your default the next time they open one of your pages.
- Printed pages and PDFs are always light.

![Client quote page in light mode with the Dark mode button marked]({{ "/assets/images/screenshots/settings/client-page-theme/02-light-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The quote page in light mode. The client can switch with this button.*
{: .qo-shot }

![The same client quote page in dark mode with the Light mode button marked]({{ "/assets/images/screenshots/settings/client-page-theme/03-dark-page.png" | relative_url }}){: width="2720" height="1967" loading="lazy" }
*The same page in dark mode.*
{: .qo-shot }

## Your logo in dark mode

A dark logo can disappear on a dark page. Upload a light version under **Logo for dark backgrounds (optional)** in [Branding]({{ "/docs/getting-started/branding/" | relative_url }}). Without one, your normal logo is shown on a light panel in dark mode.

{: .note }
A dark-background logo reaches a quote when the quote is finalized. Quotes finalized before you uploaded it show your normal logo on the light panel.

## Why your own preview may not match

Your browser remembers the theme button too. If you have ever used the button while previewing a quote, your browser keeps showing your choice, not the default you set here. To see what a new client sees, open the quote in a private browser window.

## Related

- [Branding]({{ "/docs/getting-started/branding/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
