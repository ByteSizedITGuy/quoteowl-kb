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

Your quotes, clients, products and settings are not affected, and no QuoteOwl feature is switched off. Only the connections that depend on those credentials stop working until you re-enter them.

## What to do

### 1. Re-enter each credential the notice lists

| The notice lists | Where to re-enter it |
|---|---|
| **QuoteOwl license key** | **Settings → General → License**. Paste the key into **License Key** and click **Save License Key**. |
| **Syncro PSA API key** | **Settings → Integrations → Syncro Connection**. Enter the **Syncro Subdomain** and **Syncro API Key**, click **Validate**, then **Save**. |
| **Webhook signing secret** | **Settings → Integrations → Webhooks**. Enter or generate the signing secret and save. If you generate a new one, give the new secret to the system that receives your webhooks. |
| Any **ZohoSign** item (auth token, refresh token, OAuth client ID, OAuth client secret, webhook secret) | **Settings → Integrations → ZohoSign E-Signature**. Enter the **Client ID** and **Client Secret** again, paste a fresh **Grant Code**, and save. Re-enter the **Webhook HMAC Secret** if you use one. See [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }}). |

You will need the original values. Copy your license key from where you keep it, and create or copy the keys in Syncro and Zoho.

### 2. Check that the notice goes away

The notice can be closed with its **×**, but it comes back on the next page until every listed credential is re-entered. After you save the last one it clears, though it can take a few minutes.

### 3. Deal with quotes that are already with clients

If you also see "QuoteOwl can no longer verify the signatures on your sealed quotes.", the same change of security keys has affected quotes you finalized earlier. The notice explains: quotes already with clients are still readable, but a client cannot accept one until it is issued again.

For every quote you are still waiting on:

1. Open the quote and click **Revise Quote**.
2. Click **Finalize & Generate Link** on the new version.
3. Send the client the new link.

Accepted quotes need no action.

### 4. Stop it happening again

Ask your host, or whoever manages your site's security plugin, whether your WordPress security keys are changed automatically, and have that switched off if you can. Each change means re-entering the credentials and re-issuing open quotes.

{: .note }
If a notice says the security key "is missing", your site's configuration has lost it altogether. No new quote can be finalized until your host or site administrator restores it.

## Related

- [The Syncro push failed or shows an error]({{ "/docs/troubleshooting/syncro-push-failed/" | relative_url }})
- [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }})
- [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
