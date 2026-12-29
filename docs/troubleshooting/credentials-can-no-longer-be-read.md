---
title: "The \"credentials can no longer be read\" notice"
parent: Troubleshooting and FAQ
nav_order: 19
group: site
description: Know why QuoteOwl asks you to re-enter saved credentials after your site's security keys change, and exactly what to enter where.
---

# The "credentials can no longer be read" notice

## What you see

A red notice at the top of your WordPress admin screens:

> QuoteOwl can no longer read your stored credentials — please re-enter them.

It lists which saved credentials are affected and ends with a link, **Re-enter credentials in Settings**. Only QuoteOwl Admins see it.

You may also see one or more of these:

- Under **Settings → General → License**: "License Status: License Key Unreadable" and "Your license key is stored, but QuoteOwl can no longer read it".
- Under **Settings → Integrations → Syncro Connection**: "Syncro credentials could not be decrypted".
- On the Dashboard, the **Syncro** health badge reads **Error**.
- A second red notice: "QuoteOwl can no longer verify the signatures on your sealed quotes."

## Why it happens

Your saved license key and integration keys depend on your WordPress site's security keys. If those security keys change, the saved credentials can no longer be read. They cannot be recovered; they have to be entered again.

Security keys change when someone replaces them on purpose, and some managed hosts and security plugins change them automatically. Moving a site to a new server with a fresh configuration can have the same effect.

Your quotes, clients, products and settings are still in QuoteOwl. The connections that depend on those credentials stop working until you re-enter them. The links you already sent to clients are affected too: see step 3.

## What to do

### 1. Re-enter each credential the notice lists

| The notice lists | Where to re-enter it |
|---|---|
| **QuoteOwl license key** | **Settings → General → License**. Paste the key into **License Key** and click **Save License Key**. |
| **Syncro PSA API key** | **Settings → Integrations → Syncro Connection**. Enter the **Syncro Subdomain** and **Syncro API Key**, click **Validate**, then **Save**. |
| **Webhook signing secret** | **Settings → Integrations → Webhooks**. Enter or generate the signing secret and save. If you generate a new one, give the new secret to the system that receives your webhooks. |
| Any **ZohoSign** item (auth token, refresh token, OAuth client ID, OAuth client secret, webhook secret) | **Settings → Integrations → ZohoSign E-Signature**. Enter the **Client ID** and **Client Secret** again, paste a fresh **Grant Code**, and save. Re-enter the **Webhook HMAC Secret** if you use one. See [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }}). |

You will need the original values. Copy your license key from where you keep it, and create or copy the keys in Syncro and Zoho.

![QuoteOwl Settings on the General tab with the License Key field and Save License Key button marked]({{ "/assets/images/screenshots/troubleshooting/credentials-can-no-longer-be-read/01-license-key.png" | relative_url }}){: width="2720" height="1543" loading="lazy" }
*On the General tab, 1, paste your license key in 2, then click 3 to save it.*
{: .qo-shot }

### 2. Check that the notice goes away

The notice can be closed with its **×**, but it comes back on the next page until every listed credential is re-entered. After you save the last one it clears, though it can take a few minutes.

### 3. Deal with links that are already with clients

If you also see "QuoteOwl can no longer verify the signatures on your sealed quotes.", the same change of security keys has affected quotes you finalized earlier. A client can still read such a quote at first, but cannot accept it. As soon as you finalize any new quote or new version, the client links and review links of the quotes finalized before the change stop opening. So deal with all open quotes in one go.

For every quote you are still waiting on:

1. Open the quote and click **Revise Quote**.
2. Click **Finalize & Generate Link** on the new version.
3. Send the client the new link.

**Accepted quotes.** The quote and its acceptance stay in QuoteOwl, but the client's page stops opening in the same way. If an accepted quote is not in Syncro yet, do not push it. QuoteOwl can no longer confirm which options the client chose, so the push may be refused, or may bill the quote as it was offered. Bill it in Syncro by hand, from your own record of what was accepted.

**Order tracker links.** Tracker links sent before the change stop opening, and sending the tracker email again sends the same link. [Contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

### 4. Stop it happening again

Ask your host, or whoever manages your site's security plugin, whether your WordPress security keys are changed automatically, and have that switched off if you can. Each change means re-entering the credentials and re-issuing open quotes.

{: .note }
If a notice says the security key "is missing", your site's configuration has lost it altogether. No new quote can be finalized until your host or site administrator restores it.

## The sample security key notice

From stable version 1.22.55 and beta version 1.22.63 you may see a different red notice:

> QuoteOwl cannot protect the credentials saved on this site.

**What it means.** WordPress comes with a sample text where your site's own security key should be. Your site still uses that sample, or a very short key. Until this is corrected, saved credentials are not properly protected.

**What still works.** Your saved connections, and viewing, sending and accepting quotes.

**What does not.** You cannot save new Syncro, ZohoSign or webhook credentials. You see "Not saved. This site uses the sample security key that comes with WordPress, or a very short one…"

**What to do.** [Contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}) before you change the key. Changing it has all the effects described on this page: every saved credential must be entered again, and links already with clients stop working. Do not send the key itself.

## Related

- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
- [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }})
- [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }})
- [If your WordPress site was hacked]({{ "/docs/troubleshooting/site-was-hacked/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
