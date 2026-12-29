---
title: Settings snapshots
parent: Settings and administration
nav_order: 18
group: site
description: Save a copy of your QuoteOwl settings and restore it later.
---

# Settings snapshots

A snapshot is a saved copy of your QuoteOwl settings at one moment. Take one before you change a lot of settings, so you can put everything back if the result is not what you wanted.

A snapshot is not a backup of your quotes.

## Before you start

You have the QuoteOwl **Admin** role.

## What a snapshot contains

| Included | Not included |
|---|---|
| The settings on the Settings screen: branding, quote defaults, terms, confirmation page, reminder settings, pricing rules, notification list, client page theme and so on | Quotes, clients, products, templates, bundles and content blocks |
| | Your license key, your Syncro API key and other saved credentials |
| | Your team and their roles |
| | Acceptance form fields, Cost Summary categories and per-category pricing overrides |

{: .important }
Credentials are deliberately left out of snapshots. Restoring a snapshot does not bring back, change or remove a license key or an API key.

## Take a snapshot

1. Go to **QuoteOwl → Settings → System**.
2. In the **Settings Snapshots** card, click **Take Snapshot**.

![Settings Snapshots card on the System tab with the take, restore and delete buttons numbered]({{ "/assets/images/screenshots/settings/settings-snapshots/01-snapshots-card.png" | relative_url }}){: width="2720" height="1619" loading="lazy" }
*On the System tab, 1, click 2 before you change settings. 3 brings a snapshot back and 4 deletes it.*
{: .qo-shot }

You see **Settings snapshot taken at** followed by the date and time. The snapshot is added to the list.

## Restore a snapshot

1. In the list, find the snapshot by its date and click **Restore**.
2. Read the question: **Restore settings from (date)? Current settings will be overwritten.**

   ![Yellow question on the System tab asking whether to restore settings from a dated snapshot, with the date and Restore numbered]({{ "/assets/images/screenshots/settings/settings-snapshots/02-restore-prompt.png" | relative_url }}){: width="2720" height="1801" loading="lazy" }
   *Check the date, 1, before you click Restore, 2. Your current settings are overwritten.*
   {: .qo-shot }

3. Click **Restore**. You see **Settings restored from snapshot.**
4. Reload the page to see the restored values.

{: .warning }
Restoring replaces all your current settings with the snapshot's. Any setting you changed after the snapshot was taken goes back to what it was, and a setting that did not exist when the snapshot was taken goes back to its starting value. If you might want the current state again, take a new snapshot first.

{: .warning }
Your Syncro subdomain is a setting, but your Syncro API key is a credential. If you restore a snapshot that was taken before you connected Syncro, the subdomain is cleared while the key stays. Go to **Settings → Integrations** afterwards and enter the Syncro connection again.

Restoring settings does not change quotes that have already been sent. Finalized quotes keep what they were finalized with.

## Delete a snapshot

Click **Delete** beside the snapshot and confirm. This cannot be undone.

## Backing up everything else

Snapshots stay inside the same WordPress database as the settings they copy. They protect you from a mistake on the Settings screen, not from losing the site. For that, use a WordPress backup that includes the whole database and the uploads folder, taken on a regular schedule and before every plugin update.

## Related

- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
- [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }})
- [Uninstalling QuoteOwl]({{ "/docs/settings/uninstalling/" | relative_url }})
