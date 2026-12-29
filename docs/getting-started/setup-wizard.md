---
title: The setup wizard
parent: Getting started
nav_order: 4
group: install
description: Complete the five steps of the QuoteOwl setup wizard and know which ones you can skip.
---

# The setup wizard

The first time you open QuoteOwl you see the setup wizard, headed **Welcome to QuoteOwl** and **Let's get you set up.** It has five steps, listed down the side with a progress line (**Step 1 of 5**).

From beta version 1.22.65 a new site shows the Early Access Agreement before step 1. See [The Early Access Agreement]({{ "/docs/getting-started/early-access-agreement/" | relative_url }}).

QuoteOwl keeps opening the wizard until steps 1, 2 and 3 are complete. Steps 4 and 5 are strongly recommended but do not hold you in the wizard.

{: .important }
Do steps 4 and 5 in the same sitting as step 3. Once steps 1 to 3 are complete, the wizard does not open again after you leave it or reload the page. If that happens, run the first sync from **Settings → Integrations** instead (see [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})); every product category is then available for quoting.

You work through the steps in order. A step opens only when every step before it is complete. You can click a completed step to look at it again.

## Before you start

- You have the QuoteOwl **Admin** role (the person who activated the plugin has it).
- You have your logo as an image file and your brand colour as a hex code, for example `#2563eb`.
- You have your Syncro subdomain and a Syncro API key. See [Requirements]({{ "/docs/getting-started/requirements/" | relative_url }}).

## Step 1: Environment Check

**Verify your server meets QuoteOwl requirements.**

QuoteOwl runs its checks and shows each result one after another:

- the PHP version;
- the database version (MySQL or MariaDB);
- that this is a single-site WordPress install;
- that the required PHP extensions are loaded;
- that QuoteOwl can read its own plugin folder.

When you see **All checks passed! Your environment is ready.**, click **Continue**.

If you see **Some checks failed**, the failed items are listed with what is wrong, for example a PHP version that is too old. These are fixed on the server, usually by your hosting provider. Reload the page when they are fixed.

## Step 2: Branding

**Configure your company branding for quotes.**

Enter your **Company Name** (required), upload your **Logo**, choose an **Accent Color**, and add your **Contact Email**, **Contact Phone** and **Contact Address**. A **Live Preview** beside the form shows how a quote will look.

Click **Save & Continue**.

Every field is explained in [Branding]({{ "/docs/getting-started/branding/" | relative_url }}). You can change all of it later under **Settings → General → MSP Branding**.

## Step 3: Syncro Connection

**Connect your Syncro PSA account.**

1. Enter your **Syncro Subdomain**. This is the first part of your Syncro address: for `your-company.syncromsp.com`, enter `your-company`.
2. Paste your **Syncro API Key**.
3. Click **Validate**. QuoteOwl tests the key against Syncro and lists the result for each area it needs under **Endpoint Validation**: Customers, Contacts and customer details, and Products. It also warns you when the key can do more than QuoteOwl needs. For the permissions to give the key, see [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).
4. When everything passes you see **All permissions verified. Ready to save.** Click **Save & Continue**.

If a test fails you see **Some permissions are missing. See details below.** Correct the key's permissions in Syncro, then click **Re-validate**.

**Skipping this step.** Click **Skip for now** if you do not have the key to hand. You can connect later under **Settings → Integrations**. Until you do, you cannot sync your catalog or customers, and nothing is sent to Syncro when a quote is accepted.

More detail: [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}).

## Step 4: Catalog Sync

**Sync your product catalog and clients from Syncro.**

1. Click **Start Initial Sync**. QuoteOwl imports all your products and customers from Syncro. This can take a moment for a large catalog.
2. When the sync finishes you see how many products and clients were imported, and a list headed **Select product categories for quoting**. Each category shows how many products it holds.
3. Tick the categories you want to quote from. Use **Select all** or **Deselect all** to move faster. At least one category must be ticked.
4. Click **Save & Continue**. You see **Catalog setup complete!**
5. Click **Continue**.

Products in a category you leave unticked are not offered when you build a quote. This choice of categories is made only here, in the wizard.

After this first sync, QuoteOwl refreshes products and customers from Syncro automatically every 4 hours.

If you see **Sync failed**, read the message and click **Retry Sync**. If you skipped step 3, the sync cannot run; connect Syncro first.

## Step 5: Test Quote

**Create a test quote to verify everything works.**

Click **Create Test Quote**. QuoteOwl creates a draft quote titled **Test Quote — Onboarding** for the first client in your list. The wizard then closes and you arrive on the dashboard. You find the test quote in the **Quotes** list.

If you see **No clients found**, the catalog sync in step 4 has not brought in any customers yet.

You can also click **Skip this step**.

{: .note }
The test quote is an ordinary draft. Nothing is sent to anyone. Archive it from the **Quotes** list when you no longer need it.

## After the wizard

The QuoteOwl sidebar appears, with **Dashboard** at the top. A **Getting Started** banner points you to the rest of the setup. See [The Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}).

Still to do:

1. [Enter your license key]({{ "/docs/getting-started/license-key/" | relative_url }}).
2. [Make sure email is delivered]({{ "/docs/getting-started/email-delivery/" | relative_url }}).
3. [Exclude QuoteOwl pages from caching]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }}).
4. [Add your team]({{ "/docs/getting-started/adding-your-team/" | relative_url }}).
5. Set your [quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) and [terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }}).

![QuoteOwl Dashboard with the left menu outlined]({{ "/assets/images/screenshots/getting-started/setup-wizard/06-dashboard-after-setup.png" | relative_url }}){: width="2720" height="2417" loading="lazy" }
*After the wizard, the left menu appears and you land on the Dashboard.*
{: .qo-shot }
