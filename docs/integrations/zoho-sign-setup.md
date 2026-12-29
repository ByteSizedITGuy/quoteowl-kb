---
title: Set up Zoho Sign
parent: Integrations
nav_order: 7
group: zoho
description: Connect QuoteOwl to your Zoho Sign account so clients sign accepted quotes electronically.
---

# Set up Zoho Sign

With Zoho Sign connected, a client who accepts a quote is asked to sign it electronically. QuoteOwl prepares the quote as a PDF showing what the client accepted, places the signature fields, sends it to Zoho Sign, and tracks whether it was signed.

Signing is an extra step after acceptance. It never blocks an acceptance. See [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }}).

## Before you start

- You need a Zoho Sign account and permission to create an API client for it in the Zoho API Console.
- You need the QuoteOwl **Admin** role.
- Know which Zoho data centre your account is in: US, Europe, India, Australia or Japan. Everything you do must be in that one data centre.
- Open the QuoteOwl settings page before you generate the grant code. The code is only valid for a few minutes.

## Step 1: Create an API client in Zoho

QuoteOwl needs three things from Zoho: a **Client ID**, a **Client Secret** and a one-time **grant code**. QuoteOwl's own help text describes where they come from:

1. In the Zoho API Console for your data centre, add a client and choose **Self Client**.
2. Copy its **Client ID** and **Client Secret**.
3. In the self client, open **Generate Code**. Enter this scope exactly:

   ```
   ZohoSign.documents.CREATE,ZohoSign.documents.READ
   ```

4. Pick a duration and copy the code.

{: .note }
This scope lets QuoteOwl create and read documents only. It prevents accidental deletion of your existing Zoho Sign documents.

{: .important }
The grant code expires within minutes and works once. If saving fails, generate a new code.

## Step 2: Connect QuoteOwl

1. Go to **Settings** and open the **Integrations** tab.
2. In **ZohoSign E-Signature**, tick **Enable ZohoSign e-signatures on accepted proposals**. The other fields appear.
3. In **API Domain**, pick your data centre: **zoho.com (US)**, **zoho.eu (Europe)**, **zoho.in (India)**, **zoho.com.au (Australia)** or **zoho.jp (Japan)**.
4. Paste the **Client ID** and the **Client Secret**.
5. Paste the code into **Grant Code**.
6. Click **Save Settings**.

![ZohoSign E-Signature card on the Integrations tab with its switch, credential fields and Save Settings button numbered]({{ "/assets/images/screenshots/integrations/zoho-sign-setup/02-connect-quoteowl.png" | relative_url }}){: width="2720" height="2336" loading="lazy" }
*Tick 1 and pick your Zoho region in 2. Paste the Client ID, 3, Client Secret, 4, and Grant Code, 5, then click Save Settings, 6.*
{: .qo-shot }

QuoteOwl connects and keeps the connection renewed by itself. You see "Connected to ZohoSign. The access token will refresh automatically." You do not repeat this step.

7. Click **Test Connection**. It should answer "ZohoSign connection successful."

{: .warning }
Ticking **Enable ZohoSign e-signatures on accepted proposals** asks for a signature on **every** quote you finalize from then on, unless you switch it off for a quote. See [Choose which quotes need a signature]({{ "/docs/integrations/zoho-sign-requiring-signatures/" | relative_url }}).

Leave **Auth Token (legacy)** empty. A connection made through that field cannot renew itself and soon stops working. Use **Grant Code**.

## The connection states

The box under **API Domain** shows one of three states:

| State | Meaning |
|---|---|
| "Not connected. Enter the client credentials and a grant code below." | Nothing is stored yet. |
| "Connected. The access token refreshes automatically…" | Working. Nothing more to do. |
| "A token is stored but there is no refresh token, so it cannot renew itself…" | The connection works now and will stop soon. Generate a new grant code and save. |

{: .note }
The box shows what is stored, not whether Zoho still accepts it. Click **Test Connection** to check for real, for example after you change something in the Zoho API Console.

## If saving fails

QuoteOwl shows the reason.

| Message says | What to do |
|---|---|
| "The grant code is invalid, already used, or expired…" | Generate a fresh code and save straight away. |
| "The Client ID or Client Secret is wrong, or belongs to a different Zoho data centre than the one selected above." | Check both values and the **API Domain**. |
| "The Client Secret is wrong." | Copy it again from Zoho. |
| "Zoho denied the request. Check the scope on the generated code." | Generate a new code with the scope shown above. |
| "Connected, but Zoho returned no refresh token…" | The connection cannot renew itself and will stop working soon. Generate a new code from a Self Client and save again. |

For every message, see [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }}).

## Step 3: Let Zoho report signatures at once (optional)

QuoteOwl checks outstanding signature requests regularly, so status arrives without any more setup. To learn about a signature at once, add a webhook in Zoho Sign:

1. In QuoteOwl's **ZohoSign E-Signature** card, copy the **Webhook URL** with the copy button.
2. In your Zoho Sign account, under its webhook settings, add a webhook with that address.
3. To have QuoteOwl check that each message really comes from Zoho: in Zoho Sign's webhook settings, expand the **Integrity** dropdown under **Security**, enable **HMAC signature** and **Timestamp**, and copy the secret Zoho generates.
4. Paste it into **Webhook HMAC Secret** in QuoteOwl and click **Save Settings**.

{: .tip }
Get the webhook working first, then add the secret. If status stops arriving after you add the secret, the secret does not match. Paste it again.

## Step 4: Choose who gets the signed copy (optional)

Four switches email the signed PDF to the signer, the quote's owner, your notification list and the reseller. All are off to begin with. See [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }}).

![ZohoSign E-Signature card with the webhook secret, the webhook address and the four signed copy boxes numbered]({{ "/assets/images/screenshots/integrations/zoho-sign-setup/04-webhook-and-signed-copies.png" | relative_url }}){: width="2720" height="2398" loading="lazy" }
*Paste the secret from Zoho in 1, copy the webhook address from 2, and tick who gets the signed PDF in 3.*
{: .qo-shot }

## Switch Zoho Sign off

Untick **Enable ZohoSign e-signatures on accepted proposals** and save. No new signature requests are created, including for quotes that were finalized with a signature required. The card then reads "ZohoSign is configured but disabled."

## If WordPress says the ZohoSign connection has stopped working

A notice in WordPress tells people who manage QuoteOwl's settings when Zoho no longer accepts the connection. Generate a new grant code and connect again as in the steps above. The notice can stay for up to about an hour after you reconnect.

QuoteOwl marks a document as signed only after Zoho has confirmed it, so signatures made while the connection was down appear once it works again.

## If WordPress says the credentials cannot be read

The notice "QuoteOwl can no longer read your stored credentials — please re-enter them" lists the Zoho Sign items affected. This usually follows a change to your WordPress security keys. Generate a new grant code, enter the Client ID, Client Secret and grant code again, and save. Re-enter the webhook secret too if it is listed.

## Related

- [Choose which quotes need a signature]({{ "/docs/integrations/zoho-sign-requiring-signatures/" | relative_url }})
- [Signed documents with Zoho Sign]({{ "/docs/after-acceptance/signed-documents/" | relative_url }})
- [Zoho Sign connection problems]({{ "/docs/troubleshooting/zoho-sign-connection-problems/" | relative_url }})
