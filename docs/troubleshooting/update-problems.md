---
title: "Update problems: no update offered, channels and PHP notices"
parent: Troubleshooting and FAQ
nav_order: 17
group: site
description: Find out why your site is not offered a QuoteOwl update, choose the right release channel, and understand the PHP version notices.
---

# Update problems: no update offered, channels and PHP notices

## How updates normally work

QuoteOwl updates arrive like any other plugin update. Your site looks for a new version about twice a day. When one is available it appears on the WordPress **Plugins** screen and under **Dashboard → Updates**, where you install it.

## No update is offered

Work through these in order.

### 1. Check now

1. Go to **Settings → System** in QuoteOwl.
2. Under **Check for Updates**, click **Check Now**.
3. Read the result:
   - "Update available: v… (currently v…). Go to Dashboard → Updates to install." Install it from the WordPress updates screen.
   - "You're on the latest version (v…)." There is nothing newer on your channel.

![Settings on the System tab with the Check Now button marked in the Updates card]({{ "/assets/images/screenshots/troubleshooting/update-problems/01-check-now.png" | relative_url }}){: width="2720" height="1860" loading="lazy" }
*On the System tab, 1, click Check Now, 2, and read the result beside it.*
{: .qo-shot }

Clicking **Check Now** also clears the stored result of the last check, so use it whenever the WordPress updates screen seems out of date.

### 2. Check your license

Go to **Settings → General → License** and read **License Status**.

| Status | What it means, and what to do |
|---|---|
| **Active** or **Trial License** | The license is in good standing. Your site looks for updates. |
| **Grace Period** | Your license needs renewing, or your site has not been able to confirm it recently. Your site still looks for updates. If none is offered, renew if needed, click **Verify Now**, then **Check Now**. |
| **Expired** | The license is no longer valid, or your site has not been able to confirm it for a long time. A banner with a **Renew** button appears on QuoteOwl screens. Your site still looks for updates; if none is offered, renew, click **Verify Now**, then **Check Now**. |
| **Unlicensed** | No key is saved. Without a key your site does not look for updates at all, and shows no message about it. Enter your key and click **Save License Key**. |
| **License Key Unreadable** | The saved key can no longer be read, so your site does not look for updates. Paste the key in again. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |
| **Not Yet Checked** | Click **Verify Now**. |

Whatever the license status, QuoteOwl keeps working. Your quotes, data and integrations are never locked or deleted because of a license.

### 3. Check your release channel

Under **Settings → System → Updates**, **Current Channel** shows which releases your site receives.

| Channel | What you get |
|---|---|
| **Stable** | Production-ready releases. Recommended for all users. |
| **Beta** | Pre-release builds with new features still being tested. |

A feature you read about may be on the beta channel only. Help articles mark such features with a beta label. A site on **Stable** gets it when it reaches a stable release.

To change channel, choose one under **Select Channel** and click **Save Channel**, then **Check Now**.

- A channel shown greyed out with "(not available on your license)" has to be enabled for your license first. Email [help@quoteowl.tech](mailto:help@quoteowl.tech).
- On the beta channel, QuoteOwl screens show "QuoteOwl is running on the beta channel. Some features may be experimental." That is a reminder, not an error.

{: .warning }
Use the beta channel only if you are comfortable testing new features. QuoteOwl's own advice on that screen is to use caution when entering live client data on a beta version.

### 4. Your server's PHP is too old for the new version

QuoteOwl needs PHP 8.2 or newer. If your server runs an older PHP, WordPress does not install the update and shows its own message about PHP compatibility next to it. Ask your hosting provider to move your site to a current PHP version, then check for updates again.

You can confirm what QuoteOwl thinks of your server on the Dashboard: the **Env** badge in **System Health** reads **Compatible** or **Incompatible**.

## An update was rejected

If WordPress reports that the update could not be verified, or you see the notice "A QuoteOwl update was rejected because it failed integrity verification. This may indicate a security issue. Please contact support.", QuoteOwl refused to install the download. Nothing on your site was changed.

1. Click **Check Now** and try the update again later.
2. If it is rejected again, contact support, and do not install a copy of the plugin from anywhere other than your own account at [quoteowl.tech](https://quoteowl.tech/login). See [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

## Notices about PHP

### "This server runs PHP …, which is missing the latest PHP security fixes."

Your PHP version is supported but not fully up to date. Ask your host to update to the version the notice names. Some hosts apply security fixes without changing the version number; if yours does, you can ignore the notice. QuoteOwl keeps working either way. The notice can be closed but returns until PHP is updated.

### "This server runs PHP …, which no longer receives security fixes."

Your PHP version is out of support. Ask your host to upgrade.

### "This server's curl library includes Brotli …, which has a critical security flaw"

A component on your server, not QuoteOwl, has a known flaw. QuoteOwl has already protected its own outgoing connections and tells you so in the notice. Ask your hosting provider to update the component. You can dismiss this notice; QuoteOwl's protection stays on.

### "QuoteOwl Activation Failed"

When you activate QuoteOwl on a server that does not meet its requirements, WordPress shows this page with the reason. The requirements are:

- PHP 8.2 or higher
- MySQL 8.0 or higher, or MariaDB 10.5 or higher
- a standard single WordPress site (WordPress Multisite is not supported)
- the PHP features the message names, if any are missing

Ask your hosting provider to fix the item named, then activate again.

## After an update

- **A notice about a database update.** See [A database update notice appears]({{ "/docs/troubleshooting/database-update-notice/" | relative_url }}).
- **The QuoteOwl screen is blank or shows an error.** See [The QuoteOwl screen is blank or will not load]({{ "/docs/troubleshooting/admin-screen-blank-after-update/" | relative_url }}).
- **Client links show your site's "Page Not Found".** See [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }}).

## Related

- [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }})
- [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }})
- [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
