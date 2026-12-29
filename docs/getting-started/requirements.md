---
title: Requirements
parent: Getting started
nav_order: 2
group: before
description: Check that your WordPress site, hosting, email and Syncro account are ready before you install QuoteOwl.
---

# Requirements

Check these before you install. QuoteOwl tests the server requirements itself when you activate it and will not activate on a site that fails them.

## Your WordPress site

| Requirement | Needed |
|---|---|
| WordPress | 6.5 or newer |
| PHP | 8.2 or newer |
| Database | MySQL 8.0 or newer, or MariaDB 10.5 or newer |
| PHP extensions | `openssl`, `mbstring`, `json` |
| Site type | A standard single-site WordPress install. WordPress Multisite is not supported. |
| HTTPS | A valid SSL certificate on the site |
| Permalinks | Any setting other than **Plain** (**Post name** is recommended) |

If you do not know your PHP or database version, ask your hosting provider, or look at **Tools → Site Health → Info** in WordPress.

![WordPress Site Health page, Info tab, with the PHP version and database server version numbered]({{ "/assets/images/screenshots/getting-started/requirements/01-site-health-info.png" | relative_url }}){: width="2720" height="2196" loading="lazy" }
*On the Info tab, 1, open Server to see your PHP version, 2, and Database to see its server version, 3.*
{: .qo-shot }

{: .important }
HTTPS is not optional. Client links and the order tracker only open over a secure connection, because the client reads prices and enters their name and email address there. A site without a certificate cannot show quotes to clients. Most hosts offer a free certificate.

{: .important }
With permalinks set to **Plain**, client links do not work. Set them under **Settings → Permalinks** in WordPress before you send your first quote.

![WordPress Permalink Settings page with Post name selected, and the Plain and Post name choices numbered]({{ "/assets/images/screenshots/getting-started/requirements/02-permalinks-not-plain.png" | relative_url }}){: width="2720" height="1576" loading="lazy" }
*Any choice works except Plain, 1. Post name, 2, is a common one.*
{: .qo-shot }

## Email that actually arrives

QuoteOwl sends every email through WordPress, using whatever mail setup your site has. On a default WordPress site that usually means mail is sent straight from the web server, and that mail is often filed as spam or rejected.

Because a client can only reach a quote through the link in the email, set up a mail plugin connected to your email provider before you go live. See [Making sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).

## A license key

You need a QuoteOwl license key to receive updates. You find it on your dashboard when you sign in at [quoteowl.tech](https://quoteowl.tech/login). See [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }}).

## A Syncro account

QuoteOwl gets its customers and products from Syncro and creates estimates, invoices and tickets there after a client accepts. You need:

- your Syncro subdomain (the first part of your Syncro address, as in `your-company.syncromsp.com`);
- a Syncro API key. QuoteOwl states, and tests when you connect, that the key can read **Customers**, **Contacts** and **Products**.

QuoteOwl also creates records in Syncro: estimates, invoices and tickets when an accepted quote is pushed, and a customer when you use **New client**. It reads invoices to follow their payment status. The connection test does not check these, so make sure the key is also allowed to create estimates, invoices, tickets and customers and to read invoices, if you want those features.

{: .note }
The setup wizard lets you skip the Syncro step and connect later. Until Syncro is connected you cannot add clients or sync your catalog, so you cannot build a real quote.

## Caching, CDN and security plugins

If your site uses a caching plugin, a CDN or a security plugin with a firewall, a few QuoteOwl pages must be excluded. See [Caching, CDN and security plugins]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }}).

## What happens next

When the site meets these requirements, go on to [Installing QuoteOwl]({{ "/docs/getting-started/installing-quoteowl/" | relative_url }}).
