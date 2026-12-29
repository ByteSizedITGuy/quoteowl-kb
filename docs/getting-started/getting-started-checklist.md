---
title: The Getting Started checklist
parent: Getting started
nav_order: 12
group: setup
description: Use the in-product checklist to see what is left to set up, and control the Getting Started banner.
---

# The Getting Started checklist

QuoteOwl keeps a checklist of thirteen setup tasks inside the product. Most items tick themselves as you complete them; three depend on things outside QuoteOwl and are ticked by you.

The checklist and its banner are shown to QuoteOwl Admins.

## Open the checklist

Go to **QuoteOwl → FAQ & Setup**. The checklist is at the top of the page, with a progress count such as **7 of 13 complete**.

You can also click **View Getting Started** in the banner that appears on QuoteOwl screens.

![FAQ and Setup Guide page with the Getting Started checklist, its progress count and ticked items]({{ "/assets/images/screenshots/getting-started/getting-started-checklist/01-checklist.png" | relative_url }}){: width="2720" height="2063" loading="lazy" }
*Open FAQ & Setup, 1. The bar, 2, shows how far you are, 3 is a finished item, and Learn more, 4, opens its help.*
{: .qo-shot }

## The items

![Getting Started checklist with the three External Configuration items numbered]({{ "/assets/images/screenshots/getting-started/getting-started-checklist/02-items-you-tick.png" | relative_url }}){: width="2720" height="2426" loading="lazy" }
*You tick these three yourself: caching plugin exclusions, 1, CDN and cache rules, 2, and email, 3.*
{: .qo-shot }

### Setup Wizard

These follow the [setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}).

| Item | Ticks itself when |
|---|---|
| **Environment check passed** | Wizard step 1 is complete. |
| **MSP branding configured** | Wizard step 2 is complete. |
| **Syncro PSA connected** | Wizard step 3 is complete. |
| **Product catalog synced** | At least one product has come in from Syncro. |
| **First quote created** | At least one quote exists. A draft counts. |

### Plugin State

| Item | Ticks itself when |
|---|---|
| **Permalinks configured** | WordPress permalinks are set to anything other than **Plain**. |
| **First quote saved** | At least one quote exists. |
| **First quote sent to a client** | At least one quote has been sent, viewed, accepted or expired. |
| **Terms & Conditions configured** | You set a terms link or terms text under **Settings → Quotes**. See [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }}). |
| **Team members assigned** | At least one Manager or Rep has been added. See [Adding your team]({{ "/docs/getting-started/adding-your-team/" | relative_url }}). |

### External Configuration

QuoteOwl cannot check these for you. Tick each one yourself when it is done; you can untick it again.

| Item | What to do |
|---|---|
| **Caching plugin exclusions added** | See [Caching, CDN and security plugins]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }}). |
| **Reviewed CDN / cache exclusion rules** | Same article. |
| **SMTP / transactional email configured** | See [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}). The item's description also tells you what QuoteOwl found about your site's mail setup. |

Most items have a **Learn more →** link that jumps to the matching part of the in-product FAQ below the checklist. Under the checklist, **Where to next?** links to the FAQ sections on caching, Syncro, email, roles and troubleshooting.

{: .note }
An item that ticked itself stays ticked. For example, **Product catalog synced** does not untick if you later archive products.

## The banner

While tasks remain, a banner on QuoteOwl screens reads **Welcome to QuoteOwl — finish setup with our Getting Started guide.** with a **View Getting Started** button.

When everything is ticked the banner changes to **All setup tasks complete — your QuoteOwl install is ready to roll.** with a **Review checklist** button, and disappears by itself after seven days.

### Hide the banner

- Click **Hide for all admins** on the banner, then **Confirm**. This hides it for every QuoteOwl Admin, not only for you.
- Or go to **Settings → General**, find the **Getting Started** card and clear **Show Getting Started banner on admin pages**.

![General tab of Settings with the Getting Started card and its banner tick box marked]({{ "/assets/images/screenshots/getting-started/getting-started-checklist/04-show-banner-setting.png" | relative_url }}){: width="2720" height="1759" loading="lazy" }
*On the General tab, 1, tick 2 to show the banner, or clear it to hide it.*
{: .qo-shot }

Tick that box again to bring the banner back. The checklist itself always stays available under **FAQ & Setup**.

## The one-time notice after an update

On a site that was already set up, Admins may see a one-time notice after an update: **New: a Getting Started guide is now available — check the FAQ for an interactive setup checklist.** Click **View Getting Started** to open it, or dismiss the notice.

## Related

- [The setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
