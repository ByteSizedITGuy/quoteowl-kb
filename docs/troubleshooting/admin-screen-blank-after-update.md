---
title: The QuoteOwl screen is blank or will not load
parent: Troubleshooting and FAQ
nav_order: 16
group: site
description: Get the QuoteOwl screens working again when they are blank, show "Something went wrong", or refuse to load or save, especially after an update.
---

# The QuoteOwl screen is blank or will not load

## What you see

- The QuoteOwl screen in WordPress is empty or stuck loading.
- The screen shows "Something went wrong" with an error message.
- Parts of a screen show "Failed to load…" or saving does not work.
- A message begins "The request was blocked before it reached QuoteOwl" and says that a firewall or security service may be filtering it.
- The QuoteOwl menu has disappeared.

## Why it happens

The QuoteOwl screens run in your browser and talk to your own website in the background. They stop working when something gets between the two: a security plugin or firewall that blocks those background requests, a cache that serves old answers, or a server that is still running the old version of the plugin after an update.

## What to do

Try these in order. Stop when the screen works.

### 1. Reload the page properly

Do a hard refresh: hold **Ctrl** and press **F5** (Windows), or hold **Cmd** and **Shift** and press **R** (Mac). A screen that has been open for a long time can also stop saving; reloading it starts a fresh session for the page.

### 2. Check whether you still have a QuoteOwl role

If the **QuoteOwl** menu is missing altogether, your WordPress user has no QuoteOwl role. Being a WordPress Administrator is not enough on its own. Ask a QuoteOwl Admin to add you under **Settings → Team**. See [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }}).

![Settings on the Team tab with the Role column and the Add User button numbered]({{ "/assets/images/screenshots/troubleshooting/admin-screen-blank-after-update/01-team-roles.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*On the Team tab, 1, an Admin can check your role, 2, or add you with Add User, 3.*
{: .qo-shot }

### 3. Look at the security plugin warnings

Open the QuoteOwl **Dashboard**, if it loads, and look under the **System Health** row. When QuoteOwl detects one of these plugins it shows a yellow line with advice:

| Plugin | What to do |
|---|---|
| Wordfence | Add QuoteOwl's requests to the Wordfence allowlist under its firewall rules. |
| iThemes Security (Solid Security) | Make sure access to the WordPress REST API is not restricted in its settings. |
| All In One WP Security | If its REST API blocking is on, add an exception for QuoteOwl. |
| Sucuri Security | If its firewall is blocking requests, allowlist QuoteOwl's requests in your Sucuri dashboard. |

The exact wording on your Dashboard tells you what to allow. QuoteOwl needs the WordPress REST API to work; any plugin or service that blocks or restricts it for logged-in users will break the QuoteOwl screens.

The "request was blocked before it reached QuoteOwl" message means exactly this: something in front of your site answered instead of QuoteOwl. If you use a web firewall or a content delivery network, check its log of blocked requests for your own visit and allow it.

### 4. Stop caches from storing QuoteOwl's requests

A caching plugin, a content delivery network or server-level caching must not cache QuoteOwl. Exclude these from caching:

- QuoteOwl's own requests (see the cache exclusion list in the in-product FAQ) — the background requests the QuoteOwl screens make. Caching these causes stale data and saves that fail.
- `/quote/*` — your clients' quote pages.
- `/order-tracker/*` — your clients' order tracker pages.

Then clear every cache. The **FAQ & Setup** screen inside QuoteOwl has a **Caching & CDN Configuration** section with the full list and examples for common setups.

### 5. After an update: make sure the server is running the new version

On most hosts, new plugin files take effect at once. Some hosts keep the old program code in memory for speed until it is cleared. The signs are old behaviour or missing features straight after an update.

- In your hosting control panel, restart PHP or clear the PHP code cache (often called OPcache).
- Or ask your host to do it. Tell them you updated a plugin and the old code still seems to be running.

### 6. Check for a failed database update

If a red notice says "QuoteOwl could not finish a database update.", see [A database update notice appears]({{ "/docs/troubleshooting/database-update-notice/" | relative_url }}).

### 7. Read the error

If the screen shows "Something went wrong", copy the message under it. If a message says "The server hit an error while handling this request", your site's PHP error log holds the reason; your host can read it for you. If you turn on the WordPress debug log yourself, keep it outside the public folder, and turn it off and delete it afterwards. See "If you are asked for a debug log" in [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

Then [send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }}) if the screens load far enough, or [contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}) with the message and what you were doing.

## If it is the client's page, not yours

A client page that looks broken or shows content that is not yours is a different problem. See "The page opens but looks broken" in [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }}).

## Related

- [Caching, CDN and security plugins]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }})
- [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }})
