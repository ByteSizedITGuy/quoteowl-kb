---
title: Updating QuoteOwl and release channels
parent: Getting started
nav_order: 14
group: live
description: Install QuoteOwl updates, check for a new version on demand, and choose between the stable and beta channels.
---

# Updating QuoteOwl and release channels

QuoteOwl updates arrive through the normal WordPress update screen, like any other plugin. This article explains how to install them, how to check on demand, and what the release channels mean.

## Before you start

- A license key is saved. Without one, the site does not check for updates. See [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }}).
- You have the QuoteOwl **Admin** role for the QuoteOwl settings, and you are a WordPress Administrator for installing the update.

## Install an update

1. In WordPress, go to **Dashboard → Updates** (or **Plugins**).

   ![WordPress Plugins screen with the QuoteOwl row offering a new version and the update now link outlined]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/01-plugins-update-now.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *Open Plugins, 1. When a new version is out, QuoteOwl's row, 2, says so. Click update now, 3.*
   {: .qo-shot }

2. When a QuoteOwl update is listed, update it as you would any plugin.

   ![WordPress Updates screen with QuoteOwl ticked and the Update Plugins button outlined]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/02-wordpress-updates-page.png" | relative_url }}){: width="2720" height="1540" loading="lazy" }
   *Or open Dashboard, Updates, 1, tick QuoteOwl, 2, and click Update Plugins, 3.*
   {: .qo-shot }

3. Afterwards, go to **Settings → Permalinks** in WordPress and click **Save Changes**.

   ![WordPress Permalink Settings page with Permalinks in the left menu and the Save Changes button numbered]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/03-permalinks-save-changes.png" | relative_url }}){: width="2720" height="2286" loading="lazy" }
   *1 is Permalinks in the Settings menu. Click Save Changes, 2, without changing anything.*
   {: .qo-shot }

4. Clear any page cache or CDN cache.
5. Reload QuoteOwl in your browser.

QuoteOwl looks for a new version twice a day, so an update can take up to twelve hours to show by itself.

{: .tip }
Take a backup of your WordPress site before any plugin update, and a [settings snapshot]({{ "/docs/settings/settings-snapshots/" | relative_url }}) in QuoteOwl.

## Check for an update now

1. Go to **QuoteOwl → Settings → System**.
2. In the **Updates** card, under **Check for Updates**, click **Check Now**.

![System tab of Settings with the Check Now button marked in the Updates card]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/04-check-for-updates.png" | relative_url }}){: width="2720" height="1860" loading="lazy" }
*On the System tab, 1, click Check Now, 2, to look for a new version right away.*
{: .qo-shot }

You see one of:

- **Update available: v(new) (currently v(yours)). Go to Dashboard → Updates to install.**
- **You're on the latest version (v(yours)).**

The WordPress **Dashboard → Updates** screen's own check also asks QuoteOwl to look again.

## Install an update from a .zip file

You do not normally need this: updates arrive through WordPress. If you prefer to install a release by hand:

1. Sign in at [quoteowl.tech](https://quoteowl.tech/login) and click **All versions & channels** on your dashboard.
2. Click **Download** next to the release you want. Choose a version higher than the one your site runs.
3. In WordPress, go to **Plugins → Add New Plugin → Upload Plugin**, choose the .zip file and click **Install Now**.

   ![WordPress Add Plugins screen with the upload box open and Upload Plugin, Choose File and Install Now numbered]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/05-upload-plugin.png" | relative_url }}){: width="2720" height="1313" loading="lazy" }
   *Click Upload Plugin, 1, pick the .zip file with Choose File, 2, then click Install Now, 3.*
   {: .qo-shot }

4. Click **Replace current with uploaded**. Your license, settings and quotes stay as they are.
5. Save your permalinks and clear your caches, as in steps 3 and 4 of [Install an update](#install-an-update).

The page lists recent releases for the channels your license includes. It shows downloads only while your license is active.

## Release channels

A channel decides which releases your site is offered.

| Channel | What you get |
|---|---|
| **Stable** | Production-ready releases. Recommended for all users. |
| **Beta** | Pre-release builds with new features still being tested. |

The **Updates** card shows your **Current Channel**.

### What the channels mean in practice

- Stable and beta are separate lines of releases. A feature normally appears on beta first and reaches stable later.
- In this help center, anything that is only on the beta channel so far carries a **Beta** marker with the version it first appeared in. If your site is on stable and a screen does not match an article, check for that marker.
- A beta site also receives newer stable releases.
- On beta you see a warning in the card: **You are on the beta channel. This version may contain new features that are still being tested. Use caution when entering live client data.**

### Change channel

1. Go to **QuoteOwl → Settings → System**.
2. Under **Select Channel**, choose **Stable** or **Beta**.
3. Click **Save Channel**. You see **Update channel saved successfully.**

   ![System tab of Settings with the current channel, the channel choices and the Save Channel button numbered]({{ "/assets/images/screenshots/getting-started/updating-quoteowl/06-change-channel.png" | relative_url }}){: width="2720" height="2520" loading="lazy" }
   *1 shows your current channel. Choose another in 2, then click Save Channel, 3. It stays grey until you change the choice.*
   {: .qo-shot }

4. Click **Check Now** to see what the new channel offers. From version 1.22.64 QuoteOwl looks by itself when you save.
5. If a new version is offered, install it from **Dashboard → Updates**.

A channel marked **(not available on your license)** cannot be selected. If you want that channel, contact QuoteOwl support.

When support has just enabled a channel for you, it can take up to an hour to reach your site. Then click **Check Now** and reload the page. Before version 1.22.64 it can take up to a day if you do not click **Check Now**.

{: .warning }
Moving from beta back to stable does not downgrade the plugin. Your site stays on the version it has until the stable channel has a release with a higher version number. When the site takes that release, features that were only in beta can disappear until they reach stable; your data stays. Do not install an older version by hand over a newer one.

{: .important }
Use **Stable** on the site you quote real clients from, unless you have a reason to test a specific new feature.

## When an update needs a newer PHP

A QuoteOwl release states the PHP version it needs. If your server is too old, WordPress does not offer that update. Ask your host to move the site to a current PHP version. See [Requirements]({{ "/docs/getting-started/requirements/" | relative_url }}).

## After an update

- If a notice in WordPress says a QuoteOwl database update did not complete, reload an admin page: QuoteOwl tries again by itself. If the notice stays, generate a [bug report]({{ "/docs/settings/bug-report/" | relative_url }}) and contact support.
- If client links show "Page Not Found", save your permalinks again (step 3 above).
- If the site seems to be running the old version, clear caches and ask your host to restart PHP.

## Related

- [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }})
- [Settings snapshots]({{ "/docs/settings/settings-snapshots/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
