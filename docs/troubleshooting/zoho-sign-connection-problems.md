---
title: Zoho Sign connection problems
parent: Troubleshooting and FAQ
nav_order: 15
group: syncro
description: Read the ZohoSign connection status, understand each error message, and reconnect so signature requests go out again.
---

# Zoho Sign connection problems

## What you see

- Clients accept quotes but no signature request is created.
- The connection status in QuoteOwl is not "Connected".
- **Test Connection** or **Save Settings** shows an error.
- The connection worked for a short time and then stopped.

QuoteOwl writes the product name as one word, **ZohoSign**. All settings are under **Settings → Integrations → ZohoSign E-Signature**, and only QuoteOwl Admins can open them.

{: .note }
A ZohoSign problem never stops a client from accepting. The acceptance is recorded either way; only the signature request is missing.

## Read the connection status

With **Enable ZohoSign e-signatures on accepted proposals** ticked, the card shows one of three status lines.

| Status line | Meaning | What to do |
|---|---|---|
| "Not connected. Enter the client credentials and a grant code below." | Nothing usable is stored. | Connect (steps below). |
| "Connected. The access token refreshes automatically…" | Everything is in place and the connection renews itself. | Nothing. Click **Test Connection** if you want to be sure. |
| "A token is stored but there is no refresh token, so it cannot renew itself…" | The connection will stop working shortly. This is what "worked for a short time, then stopped" looks like. | Reconnect with a grant code (steps below). |

If the card says "ZohoSign is configured but disabled", tick the enable box and save.

![Settings on the Integrations tab with the ZohoSign E-Signature card and its Not connected line marked]({{ "/assets/images/screenshots/troubleshooting/zoho-sign-connection-problems/01-connection-status.png" | relative_url }}){: width="2720" height="2037" loading="lazy" }
*On the Integrations tab, 1, the line at 2 tells you whether QuoteOwl is connected to Zoho Sign.*
{: .qo-shot }

## Connect or reconnect

1. In Zoho's API Console, open your Self Client. Use the console for the same Zoho data centre as your ZohoSign account.
2. In QuoteOwl, choose that data centre under **API Domain**.
3. Enter the **Client ID** and **Client Secret** from the console.
4. In the console, generate a code with the scope shown in the help text under **Grant Code** in QuoteOwl, and copy it.
5. Paste it into **Grant Code** and click **Save Settings** straight away. A grant code lasts only a few minutes and works once.
6. Wait for "Connected to ZohoSign. The access token will refresh automatically."
7. Click **Test Connection**. You should see "ZohoSign connection successful."

You do this once. After that QuoteOwl renews the connection by itself.

{: .warning }
Do not use the **Auth Token (legacy)** field for a new connection. A connection made through that field cannot renew itself and soon stops working.

## Messages when you save

| Message | Why | What to do |
|---|---|---|
| "Client ID and Client Secret must be saved before exchanging a grant code." | The client details are missing. | Enter both, then the grant code, and save. |
| "The grant code is invalid, already used, or expired…" | The code was too old or was used before. | Generate a new code and save at once. |
| "The Client ID or Client Secret is wrong, or belongs to a different Zoho data centre than the one selected above." | The details do not match the chosen **API Domain**. | Check the three fields against the API Console you actually use. |
| "The Client Secret is wrong." | As it says. | Copy the secret again from the console. |
| "Zoho denied the request. Check the scope on the generated code." | The code was generated with the wrong scope. | Generate a new code with the scope shown under **Grant Code**. |
| "Connected, but Zoho returned no refresh token…" | The connection cannot renew itself. | In the API Console, make sure the client is a Self Client or a Server-based Application, generate a new code, and save again. |
| "Could not reach Zoho: …" | Your site could not contact Zoho. | Try again. If it persists, ask your host whether outgoing connections to Zoho are blocked. |

## Messages from Test Connection

| Message | Why | What to do |
|---|---|---|
| "ZohoSign is not connected." | Nothing is stored. | Connect. |
| "The stored access token has expired and no refresh token is available." | The connection could not renew itself. | Reconnect with a grant code. |
| "Zoho rejected the grant. If this is a refresh token it may have been revoked in the API Console — reconnect with a new grant code." | Access was revoked on Zoho's side. | Reconnect with a new grant code. |
| "The stored access token could not be decrypted." | The saved details can no longer be read, usually after your site's WordPress security keys changed. | Enter the Client ID, the Client Secret and a fresh grant code again. See [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}). |
| "Authentication failed. The auth token may be invalid or expired." | Zoho refused the connection. | Reconnect with a grant code. |
| "Client credentials or refresh token are missing." | Part of the connection is missing. | Reconnect with a grant code. |

## The connection is fine but a quote was not sent for signature

Check these in order.

1. **Is e-signature on for this quote?** In the builder, the selector at the top reads **E-Signature: Default**, **E-Signature: Required** or **E-Signature: Disabled**. It is fixed once the client has the quote; revise the quote to change it.
2. **Was the quote accepted by the client on their page?** An acceptance recorded by your team with **Mark as accepted…** captures no signature and sends no signature request.
3. **Look at the E-Signature Status panel** on the quote (Admins only). It shows **In Progress**, **Signed**, **Declined**, **Expired** or **Recalled**, with the dates.

## The status does not change after the client signed

Signature updates reach QuoteOwl through a webhook from ZohoSign.

1. In QuoteOwl, copy the **Webhook URL** from the ZohoSign card.
2. In your ZohoSign account, add that address under its webhook settings.
3. If you set a secret there, paste the same value into **Webhook HMAC Secret** in QuoteOwl and save.

## The signed PDF will not download

On a **Signed** quote, **Download Signed PDF** fetches the document from ZohoSign.

- "The signed PDF for this signature request could not be retrieved right now." Try again later, and check the connection with **Test Connection**.
- "The download failed. Reload the page and try again." Reload and retry.

## Signed-copy emails are not arriving

Under "When the client signs, email a copy of the signed document to:" you choose who gets the signed PDF: **The signer**, **The quote's owner**, **The acceptance notification list** and **The reseller (reseller quotes only)**. All four are off until you tick them.

If ZohoSign does not have the PDF ready at once, QuoteOwl tries again several times over the following hours. If it still cannot get the PDF, nobody is sent a copy; download it from the quote instead. For email that is sent but does not arrive, see [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }}).

## Related

- [Set up Zoho Sign]({{ "/docs/integrations/zoho-sign-setup/" | relative_url }})
- [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }})
- [The client cannot click Accept]({{ "/docs/troubleshooting/client-cannot-accept/" | relative_url }})
- [Integrations]({{ "/docs/integrations/" | relative_url }})
