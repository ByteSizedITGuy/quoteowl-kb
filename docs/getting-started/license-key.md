---
title: Entering your license key
parent: Getting started
nav_order: 6
group: install
description: Save and verify your QuoteOwl license key, and understand what each license status means.
---

# Entering your license key

Your license key connects this site to your QuoteOwl license. It is what lets the site receive updates. Enter it once after installing, and again if you ever replace the key.

## Before you start

- You have the QuoteOwl **Admin** role.
- You have your license key. Sign in at [quoteowl.tech](https://quoteowl.tech/login) and copy it from **Your License** on your dashboard.
- The setup wizard's first three steps are complete. Until then QuoteOwl opens the wizard instead of the Settings screen.

## Enter the key

1. Go to **QuoteOwl → Settings**. The **General** tab opens.
2. In the **License** card, paste the key into **License Key**. The key is hidden as you type; use the eye button to show it.
3. Click **Save License Key**. You see **License key saved successfully.** and the status line at the top of the card updates.

![General tab of Settings with the License card, its status, key field and buttons numbered, and the license badge in the left menu]({{ "/assets/images/screenshots/getting-started/license-key/01-license-card.png" | relative_url }}){: width="2720" height="1543" loading="lazy" }
*On the General tab, 1, paste your key in 2 and click 3. 4 shows the status, 5 checks it again, and 6 shows it in the left menu.*
{: .qo-shot }

Once a key is saved, the card shows a masked version of it, the expiry date (with the days remaining) and when the license was last verified.

## Check the license again

Click **Verify Now** to check the license straight away, for example just after renewing. You see **License verified successfully.** when the check completes.

## Replace or remove the key

- **Replace:** type the new key into **License Key** (the box reads **Enter new license key to replace**) and click **Save License Key**.
- **Remove:** click **Remove License**, then **Yes, Remove License**. This deactivates the license on this site. You can enter it again at any time.

## License statuses

The card shows **License Status:** followed by one of these. A small badge in the QuoteOwl sidebar shows the same state in short form.

| Status in Settings | Sidebar badge | What it means |
|---|---|---|
| **Active** | **Licensed** | The license is valid. Updates are available. |
| **Trial License** | **Trial** (with the days left) | You are on a trial. The card shows when it ends. |
| **Grace Period** | **Grace Period** | The license needs renewing. The card shows how many days remain. |
| **Expired** | **Expired** | The license has run out. A renewal banner appears on QuoteOwl screens; you can dismiss it, and it returns after a day. |
| **Unlicensed** | **Unlicensed** | No key has been entered. |
| **License Key Unreadable** | **License Unreadable** | A key is saved but QuoteOwl can no longer read it. See below. |
| **Not Yet Checked** | **Not Checked** | The license has not been checked yet. Click **Verify Now**. |

{: .note }
QuoteOwl does not lock you out because of a license status. Your quotes, your data and your integrations keep working. What you lose without a valid license is updates.

{: .warning }
With no license key saved, the site does not check for updates at all, so it will not be offered security fixes. Enter the key even on a site you are only testing.

## "Your license key is stored, but QuoteOwl can no longer read it"

If your site's WordPress security keys are changed, saved credentials must be entered again. Some managed hosts and security plugins change those keys automatically.

When that happens the status reads **License Key Unreadable**. Your quotes are still in QuoteOwl, but links already sent to clients are affected: see [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). To fix the license:

1. Paste your license key into **License Key** again and click **Save License Key**.
2. Re-enter the credentials for your other connections too (Syncro, webhooks, ZohoSign). See [Integrations]({{ "/docs/integrations/" | relative_url }}).

## Related

- [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
