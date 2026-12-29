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
- You need a Syncro API token. Create one in Syncro under **Admin > API > API Tokens**, with the permissions listed in [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).
- You need your Syncro subdomain: the part before `.syncromsp.com` in the address you use to sign in to Syncro.

![Settings page on the Integrations tab with the blue list of Syncro token permissions numbered]({{ "/assets/images/screenshots/integrations/syncro-connect/02-token-permissions.png" | relative_url }}){: width="2720" height="2641" loading="lazy" }
*On the Integrations tab, 1, the blue box, 2, lists every permission the Syncro token needs.*
{: .qo-shot }

## Steps

1. Go to **Settings** and open the **Integrations** tab.
2. In **Syncro Connection**, type your subdomain in **Syncro Subdomain**. For `your-company.syncromsp.com`, type `your-company`.
3. Paste the token into **Syncro API Key**.
4. Click **Validate**.

   ![Syncro Connection card on the Integrations tab with the two fields and the Validate and Disconnect buttons numbered]({{ "/assets/images/screenshots/integrations/syncro-connect/03-subdomain-and-api-key.png" | relative_url }}){: width="2720" height="2052" loading="lazy" }
   *Enter your Syncro subdomain in 1 and your API key in 2, then click Validate, 3. Disconnect, 4, removes the connection.*
   {: .qo-shot }

5. Read the results under **Endpoint Validation**. QuoteOwl checks three areas: **Customers**, **Contacts and customer details**, and **Products**.
6. Read the box below them. It says whether the token can do more than QuoteOwl needs. See [The warning about too much access](#the-warning-about-too-much-access).
7. When every check passes, the button changes to **Save**. Click it.

The status line reads "Syncro connected. Your data is encrypted at rest." The token is never shown in full again.

If you change either field after validating, validate again before you can save.

{: .note }
Before stable version 1.22.55 and beta version 1.22.63, QuoteOwl also tested Estimates and Invoices and would not save a token without them. Update QuoteOwl first, then narrow the token.

## The warning about too much access

When you validate, QuoteOwl also tries four areas of Syncro that it never uses: Assets, RMM alerts, Documentation and Payments.

| You see | Meaning |
|---|---|
| **Access QuoteOwl does not need**, with "This token was refused… That is right." | Good. The token does not reach those areas. |
| **This token can do more than QuoteOwl needs** | The token reaches an area QuoteOwl never uses. You can still save it, but a token with fewer permissions is safer. |
| "Could not check…" | Syncro gave no clear answer. Look at the token in Syncro. |

{: .warning }
QuoteOwl cannot check whether a token can run scripts or change policies. Look in Syncro and make sure yourself that it cannot.

## If a check fails

| Message | What to do |
|---|---|
| "Syncro refused this token for {area}. Either the token is wrong or expired, or it does not have the permission…" | Copy the token again from Syncro and check that it has not expired. If it is right, add the permission named in the message, then click **Re-validate**. |
| "Missing permission:…" | Add the permission named in the message to the token in Syncro, then click **Re-validate**. |
| "Syncro sent QuoteOwl to another address, and the token is not sent there…" | Check the subdomain. It must be the one in the address you use to sign in to Syncro. |
| "Syncro API rate limit reached. Please wait a minute and try again." | Wait a minute and click **Re-validate**. |
| "Unable to reach Syncro API…" | Check that your website can reach the internet, then try again. |
| "Invalid Syncro subdomain format." | Enter only the subdomain: letters, numbers and hyphens, with no dots or slashes. |
| "Not saved. This site uses the sample security key that comes with WordPress, or a very short one…" | See "The sample security key notice" in [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |

{: .important }
Validation cannot tell whether the token is allowed to create invoices, estimates, tickets or customers, or to open an invoice. The form lists these permissions as not tested. If a push later fails with a permission error, add that permission to the token in Syncro.

## What happens next

- Run the first sync to bring in your products and customers. See [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }}).
- Decide whether accepted quotes should be billed automatically. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).

## Connect during first-time setup

The setup wizard has the same form as its **Syncro Connection** step. The button there reads **Save & Continue**. If you click **Skip for now**, you can connect later from **Settings**. Until you do, catalog sync and billing in Syncro are not available.

## Replace or remove the token

- **Replace:** enter the new token, click **Validate**, then **Save**. Then delete the old token in Syncro.
- **Remove:** click **Disconnect**. Then delete the token in Syncro.

{: .important }
Disconnecting or replacing a token in QuoteOwl does not switch the old one off. It works until you delete it in Syncro, under **Admin > API > API Tokens**.

{: .warning }
**Disconnect** removes the stored token and subdomain at once, without asking you to confirm.

## "Syncro credentials could not be decrypted"

If this alert appears on the connection form, or WordPress shows "QuoteOwl can no longer read your stored credentials — please re-enter them", the stored token can no longer be read. This usually follows a change to your WordPress security keys, which some hosts and security plugins make automatically. Your quotes, clients and settings are not affected. Enter the token again, validate and save.

## Related

- [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }})
- [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }})
- [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})
