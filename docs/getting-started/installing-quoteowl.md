---
title: Installing QuoteOwl
parent: Getting started
nav_order: 3
group: install
description: Upload and activate the QuoteOwl plugin, and understand what activation checks and sets up.
---

# Installing QuoteOwl

QuoteOwl installs like any other WordPress plugin that comes as a .zip file. Do this once per site.

## Before you start

- You are signed in to WordPress as an Administrator.
- The site meets the [requirements]({{ "/docs/getting-started/requirements/" | relative_url }}).
- You can sign in to your QuoteOwl account at [quoteowl.tech](https://quoteowl.tech/login).

## Download the plugin

1. Sign in at [quoteowl.tech](https://quoteowl.tech/login).
2. On your dashboard, under **Download Plugin**, click **Download QuoteOwl Plugin**. You get the current stable release as a .zip file. Do not unzip it.

Your license key is on the same page, under **Your License**. You need it after installing.

You only need the .zip file for the first installation. After that, updates arrive through WordPress. See [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }}).

## Install the plugin

1. In WordPress, go to **Plugins → Add New Plugin**.
2. Click **Upload Plugin**, choose the QuoteOwl .zip file and click **Install Now**.

   ![WordPress Add Plugins page with the upload box open and Upload Plugin, Choose File and Install Now numbered]({{ "/assets/images/screenshots/getting-started/installing-quoteowl/02-upload-plugin.png" | relative_url }}){: width="2720" height="1313" loading="lazy" }
   *Click Upload Plugin, 1, pick the .zip file with Choose File, 2, then click Install Now, 3.*
   {: .qo-shot }

3. Click **Activate Plugin**.
4. Open **QuoteOwl** in the WordPress admin menu.

![WordPress Plugins page with QuoteOwl in the left menu and its active row in the list numbered]({{ "/assets/images/screenshots/getting-started/installing-quoteowl/03-quoteowl-in-the-menu.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*Once the plugin is active, QuoteOwl is in the WordPress menu, 1. 2 is its row on the Plugins page.*
{: .qo-shot }

## What activation does

When you activate the plugin, QuoteOwl:

- **Checks the server.** It tests the PHP version, the database version, the required PHP extensions, that the site is not a Multisite install, and that it can read its own files. If any test fails, activation stops and a page titled **QuoteOwl Activation Failed** lists every reason. Fix them (usually with your host) and activate again.
- **Creates its own data storage** in your WordPress database.
- **Makes you the QuoteOwl Admin.** The WordPress user who activates the plugin gets the QuoteOwl **Admin** role, with every permission switched on.
- **Adds a starter set of content blocks** you can use in quotes: Executive Summary, Our Approach, SLA Commitment, Why Choose Us and Next Steps.

## The first time you open QuoteOwl

You land on the setup wizard, titled **Welcome to QuoteOwl**. QuoteOwl keeps opening the wizard until its first three steps are complete. See [The setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}).

{: .tip }
After installing, and after any update, go to **Settings → Permalinks** in WordPress and click **Save Changes** without changing anything. This refreshes WordPress's list of addresses, so client links open correctly. If a client ever reports "Page Not Found" on a quote link, do this first.

![WordPress Permalink Settings page with Permalinks in the left menu and the Save Changes button numbered]({{ "/assets/images/screenshots/getting-started/installing-quoteowl/04-permalinks-save-changes.png" | relative_url }}){: width="2720" height="2286" loading="lazy" }
*1 is Permalinks in the Settings menu. Click Save Changes, 2, without changing anything.*
{: .qo-shot }

## If nobody is the QuoteOwl Admin

If the site ends up with no QuoteOwl Admin at all, any WordPress Administrator who has no QuoteOwl role sees a WordPress notice reading **QuoteOwl: No administrator is assigned.** with a **Claim Admin Role** button. Click it to become the QuoteOwl Admin.

## Other people on the site

Other WordPress users, including other WordPress Administrators, do not see QuoteOwl until a QuoteOwl Admin gives them a role. See [Adding your team]({{ "/docs/getting-started/adding-your-team/" | relative_url }}).

## What happens next

1. [Complete the setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }}). QuoteOwl opens it first, and the Settings screen is not available until its first three steps are done.
2. [Enter your license key]({{ "/docs/getting-started/license-key/" | relative_url }}).

## Related

- [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }})
- [Uninstalling QuoteOwl]({{ "/docs/settings/uninstalling/" | relative_url }})
