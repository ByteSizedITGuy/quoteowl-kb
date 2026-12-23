---
title: Connect QuoteOwl to Syncro
parent: Integrations
nav_order: 2
group: syncro
description: Enter your Syncro subdomain and API token, validate the connection and save it.
---

# Connect QuoteOwl to Syncro

Connecting Syncro lets QuoteOwl pull in your customers and products and bill accepted quotes. You do it once, in the setup wizard or in Settings.

## Before you start

- You need the QuoteOwl **Admin** role.
- You need a Syncro API token. Create one in Syncro with the access listed in [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).
- You need your Syncro subdomain: the part before `.syncromsp.com` in the address you use to sign in to Syncro.

## Steps

1. Go to **Settings** and open the **Integrations** tab.
2. In **Syncro Connection**, type your subdomain in **Syncro Subdomain**. For `your-company.syncromsp.com`, type `your-company`.
3. Paste the token into **Syncro API Key**.
4. Click **Validate**.
5. Read the results under **Endpoint Validation**. QuoteOwl checks five areas: Customers, Contacts, Products, Estimates and Invoices.
6. When every check passes, the button changes to **Save**. Click it.

The status line reads "Syncro connected. Your data is encrypted at rest." The token is never shown in full again.

If you change either field after validating, validate again before you can save.

## If a check fails

| Message | What to do |
|---|---|
| "Invalid API key. Please verify your Syncro API key is correct." | Copy the token again from Syncro. Check the subdomain too. |
| "Missing permission: {area} (read)…" | Edit the token in Syncro and give it read access to that area, then click **Re-validate**. |
| "Syncro API rate limit reached. Please wait a minute and try again." | Wait a minute and click **Re-validate**. |
| "Unable to reach Syncro API…" | Check that your website can reach the internet, then try again. |
| "Invalid Syncro subdomain format." | Enter only the subdomain: letters, numbers and hyphens, with no dots or slashes. |

{: .important }
Validation checks reading only. It cannot tell whether the token is allowed to create invoices, estimates, tickets or customers. If a push later fails with a permission error, add that access to the token in Syncro.

## What happens next

- Run the first sync to bring in your products and customers. See [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }}).
- Decide whether accepted quotes should be billed automatically. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).

## Connect during first-time setup

The setup wizard has the same form as its **Syncro Connection** step. The button there reads **Save & Continue**. If you click **Skip for now**, you can connect later from **Settings**. Until you do, catalog sync and billing in Syncro are not available.

## Replace or remove the token

- **Replace:** enter the new token, click **Validate**, then **Save**.
- **Remove:** click **Disconnect**.

{: .warning }
**Disconnect** removes the stored token and subdomain at once, without asking you to confirm.

## "Syncro credentials could not be decrypted"

If this alert appears on the connection form, or WordPress shows "QuoteOwl can no longer read your stored credentials — please re-enter them", the stored token can no longer be read. This usually follows a change to your WordPress security keys, which some hosts and security plugins make automatically. Your quotes, clients and settings are not affected. Enter the token again, validate and save.

## Related

- [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
- [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})
