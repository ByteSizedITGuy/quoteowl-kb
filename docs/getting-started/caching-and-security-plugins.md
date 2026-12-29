---
title: Caching, CDN and security plugins
parent: Getting started
nav_order: 10
group: setup
description: Exclude QuoteOwl's client pages from caching and keep security plugins from blocking them.
---

# Caching, CDN and security plugins

Client quote pages and order tracker pages must be built fresh on every visit: QuoteOwl records each view, checks whether the quote is still open, and shows the client's own choices. A cached copy breaks all of that. If your site uses any kind of cache, set these exclusions before you send your first quote.

You need this article if your site uses:

- a caching plugin (for example WP Super Cache, W3 Total Cache or LiteSpeed Cache);
- server-level caching from your host;
- a CDN (for example Cloudflare or Sucuri);
- a security plugin with a firewall.

## What to exclude from caching

Exclude these everywhere caching happens (the plugin, the host and the CDN):

| Exclude | What it is |
|---|---|
| `/quote/*` | The client's quote page |
| `/order-tracker/*` | The client's order tracker page |
| QuoteOwl's own requests | The requests QuoteOwl's screens make while you and your client work. The in-product FAQ lists the exact pattern to exclude: go to **QuoteOwl → FAQ & Setup** and open **Caching & CDN Configuration**. |

{: .important }
Exclude by address pattern. QuoteOwl's links carry a hint asking not to be cached, but many caches ignore it.

![FAQ & Setup Guide page with the caching answer open and the three patterns to exclude numbered]({{ "/assets/images/screenshots/getting-started/caching-and-security-plugins/01-caching-faq.png" | relative_url }}){: width="2720" height="2141" loading="lazy" }
*Open FAQ & Setup, 1, and find Caching & CDN Configuration, 2. Copy the three patterns in 3.*
{: .qo-shot }

### Caching plugins

Find the plugin's "never cache these pages" or "exclusions" setting and add the two page patterns and the pattern for QuoteOwl's own requests. The exact name of the setting differs between plugins.

### Cloudflare

Create cache rules that bypass the cache for:

1. `yourdomain.com/quote/*`
2. `yourdomain.com/order-tracker/*`
3. QuoteOwl's own requests, using the pattern from the in-product FAQ.

If you use Cloudflare's Automatic Platform Optimization for WordPress, these rules matter even more, because it caches whole pages.

### Server-level caching

If your host caches pages at server level, ask them to exclude the same three things.

## Optimisation features that change the page

Some plugins and CDN features rewrite every page on the site: combining scripts, delaying scripts, optimising images or hiding email addresses. QuoteOwl's client page is built to stand apart from your theme and plugins, but an aggressive optimiser can still alter it.

If a client's quote page looks broken or shows content that should not be there:

1. Add `/quote/*` to the optimisation plugin's exclusion list.
2. In Cloudflare, switch off Rocket Loader, Auto Minify and Email Obfuscation for `/quote/*`.
3. If you are not sure which plugin is responsible, deactivate optimisation plugins one at a time and reload the quote.

## Security plugins and firewalls

A security plugin that restricts the WordPress REST API, or a web application firewall, can block the requests QuoteOwl's screens rely on. The usual symptom is that QuoteOwl's admin screens fail to load data or to save.

QuoteOwl checks for common security plugins. If it finds one, a line appears under the **System Health** row on the **Dashboard** with the plugin's name and what to do. In general: allow QuoteOwl's own requests in the security plugin or firewall (the in-product FAQ lists the exact pattern).

## Sites behind a proxy or load balancer

QuoteOwl records the client's IP address when they open or accept a quote. If something stands between the internet and your website, such as a load balancer, QuoteOwl may record the address of that machine instead.

| Your site is behind | What to do |
|---|---|
| Nothing, or Cloudflare | Nothing. |
| One proxy or load balancer with a private (internal) address | Nothing. |
| A proxy or load balancer with a public address, or more than one | List them in `wp-config.php`, as below. |

If you do not know, ask your host, or do the check below. This applies from stable version 1.22.55 and beta version 1.22.63.

### List your proxies

Ask your host for the addresses. Then add one line to `wp-config.php`, above the line that says to stop editing. Separate addresses or ranges with commas. The addresses here are made up:

```php
define('QUOTEOWL_TRUSTED_PROXIES', '10.0.0.5, 192.168.10.0/24');
```

{: .warning }
List only proxies that you or your host run.

### Check that it works

1. Make a small test quote for a test client. On the saved quote, set **Auto-push** to **Auto-push: Skip**, so nothing is billed in Syncro.

   ![Draft quote in the builder with the Auto-push choice set to Skip and outlined]({{ "/assets/images/screenshots/getting-started/caching-and-security-plugins/02-auto-push-skip.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
   *Set Auto-push to Skip so the test bills nothing in Syncro.*
   {: .qo-shot }

2. Finalize it, open the client link in a private browser window and accept it.
3. Open the quote in QuoteOwl. In the **Acceptance Details** panel, under **Acceptance Evidence**, read **IP address**.
4. On the same device, search the web for "what is my IP address" and compare.

If they are the same, you are done. If they differ, a proxy is probably missing from the list. Some connections have two addresses, a short one (IPv4) and a long one (IPv6); either is right.

## After an update

- Go to **Settings → Permalinks** in WordPress and click **Save Changes**.

  ![WordPress Permalink Settings page with Permalinks in the left menu and the Save Changes button numbered]({{ "/assets/images/screenshots/getting-started/caching-and-security-plugins/04-permalinks-save-changes.png" | relative_url }}){: width="2720" height="2286" loading="lazy" }
  *1 is Permalinks in the Settings menu. Click Save Changes, 2, without changing anything.*
  {: .qo-shot }

- Clear your caches.
- If the site still behaves like the old version after an update, ask your host to restart PHP. Some hosts keep compiled copies of plugin files until PHP restarts.

## Tick it off

The [Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}) has two items for this, **Caching plugin exclusions added** and **Reviewed CDN / cache exclusion rules**. You tick them yourself once the exclusions are in place.

## Related

- [Requirements]({{ "/docs/getting-started/requirements/" | relative_url }})
- [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
