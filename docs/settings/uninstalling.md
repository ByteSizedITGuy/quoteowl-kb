---
title: Uninstalling QuoteOwl
parent: Settings and administration
nav_order: 20
group: site
description: Know the difference between deactivating and deleting QuoteOwl, what each does to your data, and what to save first.
---

# Uninstalling QuoteOwl

WordPress gives you two ways to switch a plugin off, and for QuoteOwl they are very different. **Deactivating** pauses QuoteOwl and keeps everything. **Deleting** removes your quotes, clients, products and settings for good.

## Deactivate or delete?

| | Deactivate | Delete |
|---|---|---|
| Quotes, acceptance records, clients, products, templates | Kept | **Removed** |
| Settings, snapshots, saved license key and API keys | Kept | **Removed** |
| Some other QuoteOwl records, such as team roles | Kept | Not removed (see below) |
| Uploaded files (such as signed documents and client logos) | Kept | Left on the server |
| Records already created in Syncro (customers, estimates, invoices, tickets) | Not affected | Not affected |
| Can be undone | Yes, activate again | **No** |

## Deactivating

Use this to pause QuoteOwl, for example while you investigate a conflict with another plugin.

1. In WordPress, go to **Plugins**.
2. Click **Deactivate** under QuoteOwl.

![WordPress Plugins page with the Plugins menu item and the Deactivate link on the QuoteOwl row numbered]({{ "/assets/images/screenshots/settings/uninstalling/01-plugins-deactivate.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*Open Plugins, 1, find QuoteOwl and click Deactivate, 2.*
{: .qo-shot }

While QuoteOwl is deactivated:

- **Client links stop working.** Quote pages and order tracker pages are produced by QuoteOwl, so they do not open while it is deactivated.
- Nothing is synced from Syncro and nothing is sent to Syncro.
- No reminder emails or notifications are sent.
- Clients cannot accept quotes.

Your data is untouched. When you click **Activate** again, everything is where you left it and the scheduled work starts again. After reactivating, open one client link to check that it works; if it does not, go to **Settings → Permalinks** in WordPress and click **Save Changes**.

{: .warning }
Do not leave QuoteOwl deactivated while quotes are out with clients. Every link you have sent is dead for as long as it is off.

## Deleting

Use this only when you are finished with QuoteOwl on this site.

### Before you delete

Deleting cannot be undone, and QuoteOwl has no way to bring the data back. First:

1. **Take a full backup of the WordPress site**, database and files. This is your only way back.
2. **Save the documents you need to keep.** Download the PDF of each accepted quote you may have to refer to later, and any signed documents. An accepted quote is your record of what the client agreed to.
3. **Tell clients with open quotes.** Their links will stop working.
4. **Note your settings** if you might set QuoteOwl up again elsewhere. A [settings snapshot]({{ "/docs/settings/settings-snapshots/" | relative_url }}) does not help here, because snapshots are deleted too.
5. **Keep your license key** somewhere safe. To move QuoteOwl to another site, remove the license from this site first under **Settings → General → License → Remove License**.

![License card on the General tab with the Remove License button marked]({{ "/assets/images/screenshots/settings/uninstalling/02-remove-license.png" | relative_url }}){: width="2720" height="1543" loading="lazy" }
*On the General tab, 1, click 2 before you uninstall if you want to use the key on another site.*
{: .qo-shot }

### Delete the plugin

1. In WordPress, go to **Plugins**.
2. Click **Deactivate** under QuoteOwl, then **Delete**, and confirm.

### What deleting removes

- Your quotes and their acceptance records.
- Clients and products as held in QuoteOwl. Your Syncro account is not touched.
- Templates, settings and settings snapshots.
- Your saved license key, Syncro API key and other saved credentials.

### What deleting leaves behind

- **Some QuoteOwl records.** Deleting the plugin does not remove everything QuoteOwl stored. Some records, such as team roles, stay in the WordPress database, unused.
- **Uploaded files.** Files such as signed documents and client logos stay on your server.
- **Everything in Syncro.** Customers, estimates, invoices and tickets that QuoteOwl created remain in Syncro.
- **WordPress user accounts.** Your team's WordPress logins are not affected.

{: .note }
Some QuoteOwl records and your uploaded files remain after the plugin is deleted. If you need to be certain that nothing at all remains, for example for a data-protection request, contact QuoteOwl support to remove everything.

## Reinstalling later

Installing QuoteOwl again after deleting it starts you at the [setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}) again. Products and clients come back from Syncro at the first sync. Quotes, settings and saved keys do not come back unless you restore your full site backup.

## Moving QuoteOwl to another site

There is no export and import of quotes between sites. To move, migrate the whole WordPress site (database and files) with a site migration tool or your host's help, rather than deleting and reinstalling.

{: .important }
When you move a site, keep its WordPress security keys the same: if they change, saved credentials must be entered again, and quote and order tracker links already with clients stop working. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}).

## Related

- [Settings snapshots]({{ "/docs/settings/settings-snapshots/" | relative_url }})
- [Installing QuoteOwl]({{ "/docs/getting-started/installing-quoteowl/" | relative_url }})
- [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }})
