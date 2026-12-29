---
title: How to contact support
parent: Troubleshooting and FAQ
nav_order: 25
group: help
description: Know what to try first, what to send, and how to reach QuoteOwl support so your problem is solved quickly.
---

# How to contact support

## Before you write

Many problems have a fix you can apply in a few minutes.

1. Search this help center for the words of the message you see.
2. Look through [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }}) for your symptom.
3. Open **FAQ & Setup** inside QuoteOwl. Its **Getting Started** checklist covers the setup steps that most often cause trouble: permalinks, caching exclusions and email delivery.

   ![FAQ & Setup Guide page with the menu item and the Getting Started checklist, 8 of 13 complete, numbered]({{ "/assets/images/screenshots/troubleshooting/contact-support/01-getting-started-checklist.png" | relative_url }}){: width="2720" height="2640" loading="lazy" }
   *Open FAQ & Setup, 1, and check the Getting Started list, 2, for anything unfinished.*
   {: .qo-shot }

4. Check the **System Health** row on the QuoteOwl Dashboard for anything that is not green.

   ![Dashboard with the four System Health indicators and the refresh button numbered]({{ "/assets/images/screenshots/troubleshooting/contact-support/02-system-health-row.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
   *The System Health row often shows the cause: Syncro, 1, your site, 2, email, 3, and mail transport, 4. Click 5 to refresh it.*
   {: .qo-shot }

5. Make sure you are on the latest version: **Settings → System → Check Now**.

![System tab of Settings with the Check Now button marked in the Updates card]({{ "/assets/images/screenshots/troubleshooting/contact-support/03-check-now.png" | relative_url }}){: width="2720" height="1860" loading="lazy" }
*On the System tab, 1, click Check Now, 2, to make sure you have the latest version before you write.*
{: .qo-shot }

## How to reach support

Email [help@quoteowl.tech](mailto:help@quoteowl.tech).

QuoteOwl is made by ROI Technology Inc. The QuoteOwl website is linked at the top of this help center.

## What to send

The fastest way to a solution is a bug report file plus a clear description.

1. Create a bug report with the built-in tool: **Help → Submit a bug report**. See [How to send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }}).

   ![QuoteOwl Dashboard with the Help menu open and Submit a bug report marked]({{ "/assets/images/screenshots/troubleshooting/contact-support/04-help-menu.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
   *Open Help, 1, at the top right of any QuoteOwl screen, then choose Submit a bug report, 2.*
   {: .qo-shot }

2. Attach the downloaded zip file to your email.
3. Quote the **report ID** shown on screen.
4. Describe:
   - what you were doing, step by step;
   - what you expected and what happened instead;
   - the exact wording of any message;
   - when it started and whether it happens every time;
   - anything that changed recently, such as an update, a new plugin or a move to a new host.

If you cannot create a report because the QuoteOwl screens will not load, say so, and include your QuoteOwl version (shown on the WordPress **Plugins** screen), your WordPress version and your PHP version.

## What not to send

{: .warning }
Never email passwords, API keys, your WordPress login or your site's security keys. Support does not need them to read a bug report.

- Do not paste a client link, review link or order tracker link into an email unless support asks for one and you agree. Anyone who has such a link can open the page.
- Do not send customer lists or exports of your quotes unless you are asked and agree. An **Export JSON** file contains internal figures such as your costs.

## If you are asked for a debug log

WordPress can write errors to a log file. Turn it on only while you look into a problem, and keep the file **outside your website's public folder**, because the log can hold details about your site and your clients.

1. Ask your host for a folder that visitors cannot reach.
2. In `wp-config.php`, above the line that says to stop editing, change or add these lines, with your own path:

```php
define('WP_DEBUG', true);
define('WP_DEBUG_LOG', '/path/outside/your/website/wp-debug.log');
define('WP_DEBUG_DISPLAY', false);
```

Repeat what went wrong and copy the lines you need. Then set `WP_DEBUG` and `WP_DEBUG_LOG` back to `false` and delete the file. Read the lines before you send them, and take out client names and links.

{: .warning }
Do not set `WP_DEBUG_LOG` to `true`. WordPress then writes to `wp-content/debug.log`, which anyone can open in a browser on many hosts. If that file exists on your site from an earlier time, delete it.

## Problems that are not QuoteOwl's to fix

Support can point you in the right direction, but these are fixed elsewhere:

| Problem | Who fixes it |
|---|---|
| Email is sent but does not arrive | Your mail plugin, your email provider, and whoever manages your domain's mail records |
| PHP or database version too old; database user lacks rights | Your hosting provider |
| A firewall, security plugin or cache blocks QuoteOwl | Whoever manages that plugin or service on your site |
| Syncro refuses a request, or a Syncro API key lacks rights | Your Syncro account administrator |
| ZohoSign rejects your credentials | Your Zoho account administrator |

## Related

- [How to send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }})
- [Frequently asked questions]({{ "/docs/troubleshooting/faq/" | relative_url }})
- [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }})
