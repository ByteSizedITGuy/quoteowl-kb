---
title: Outgoing webhooks
parent: Integrations
nav_order: 11
group: other
description: Send a signed message to another system whenever a quote is accepted, and verify it on the receiving side.
---

# Outgoing webhooks

A webhook is a message QuoteOwl sends to a web address of yours when a quote is accepted. Use it to start work in another system: create a project, post in a chat channel, add a row to a sheet. It works with automation services such as Zapier, Make and n8n, and with your own code.

## Before you start

- You need the QuoteOwl **Admin** role.
- You need a receiving address that starts with `https://` and answers within 15 seconds.

## Switch webhooks on

1. Go to **Settings** and open the **Integrations** tab.
2. In **Webhooks**, tick **Enable webhooks**.
3. Type the receiving address in **Webhook URL**.
4. In **Signing Secret**, click **Generate**, or type a secret of your own.
5. Click the eye icon to reveal the secret and copy it into your receiver now.
6. Click **Save Settings**.

![Integrations tab with the Webhooks card, its address, secret, save and test controls numbered]({{ "/assets/images/screenshots/integrations/webhooks/01-switch-webhooks-on.png" | relative_url }}){: width="2720" height="1647" loading="lazy" }
*Tick 1, enter your address in 2 and a secret in 3. 4 makes a secret for you and 5 shows it. Click 6 to save, then 7 to test.*
{: .qo-shot }

{: .warning }
Copy the secret before you save. After saving it is never shown again. If you lose it, enter a new one, save, and update your receiver.

The address must start with `https://`, must not contain a username or password, and can be up to 500 characters.

## When a webhook is sent

One message is sent for each accepted quote, shortly after acceptance, whether the client accepted on the quote page or a team member recorded the acceptance. The event is named `quote_accepted`. It is the only event.

## Test it

1. Save your settings first.
2. Click **Send Test**.

QuoteOwl sends a sample message to your address, signed with your secret, with the event name `test`. On success you see "Test webhook delivered successfully (HTTP 200)."

If the test fails you may see only a general error. Check that the address is right, is reachable from your website, and answers with a success status.

## What your receiver must do

- Answer with any status from 200 to 299 within 15 seconds. Anything else counts as a failure.
- Do slow work after answering, not before.

{: .important }
A failed delivery is not sent again. A failure shows only as a "Post Acceptance Step Failed" entry in the quote's activity. If your receiver must not miss an acceptance, make sure it is reliable, or check accepted quotes in QuoteOwl from time to time.

## The request

QuoteOwl sends an HTTP `POST` with a JSON body and these headers:

| Header | Value |
|---|---|
| `Content-Type` | `application/json` |
| `X-QuoteOwl-Event` | `quote_accepted`, or `test` for a test |
| `X-QuoteOwl-Timestamp` | The time the message was sent, as Unix time in seconds |
| `X-QuoteOwl-Signature` | `sha256=` followed by 64 hexadecimal characters |

## Verify the signature

The signature proves the message came from your QuoteOwl site and was not changed on the way. Verify it before you trust a message.

1. Read the **raw request body**, exactly as received, before any JSON parsing.
2. Compute an HMAC-SHA256 of those bytes, using your signing secret as the key.
3. Write the result as lowercase hexadecimal and put `sha256=` in front.
4. Compare it with the `X-QuoteOwl-Signature` header using a constant-time comparison.
5. Reject the message if they differ.
6. Reject a message whose `X-QuoteOwl-Timestamp` is more than a few minutes old.

{: .note }
Compute the signature over the bytes you received. If you parse the JSON and write it out again, the bytes change and the signature will not match.

A receiver should also:

- accept messages only over `https://`;
- keep the signing secret out of logs and shared documents;
- treat the whole message as confidential.

Example in Node.js:

```js
const crypto = require('crypto');

// rawBody: a Buffer holding the request body exactly as received
// header:  the value of the X-QuoteOwl-Signature header
function isFromQuoteOwl(rawBody, header, secret) {
  const expected =
    'sha256=' +
    crypto.createHmac('sha256', secret).update(rawBody).digest('hex');

  const a = Buffer.from(expected);
  const b = Buffer.from(header || '');
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
```

Example in PHP:

```php
<?php
$rawBody  = file_get_contents('php://input');
$header   = $_SERVER['HTTP_X_QUOTEOWL_SIGNATURE'] ?? '';
$expected = 'sha256=' . hash_hmac('sha256', $rawBody, $secret);

if (!hash_equals($expected, $header)) {
    http_response_code(401);
    exit;
}

$data = json_decode($rawBody, true);
```

Where you can, use a receiver that verifies the signature. If your automation service cannot do that, keep the receiving address private and share it with nobody.

## What the message contains

| Field | Contains |
|---|---|
| `event` | `quote_accepted` |
| `timestamp` | When the message was built, in UTC |
| `quote_id` | An identifier for the quote in your QuoteOwl site. This is not the quote number printed on the quote. |
| `quote` | `id`, `title`, `status`, `mrr_total`, `nrr_total`, `created_at`, `accepted_at` |
| `client` | `id`, `company_name`, `contact_name`, `email` |
| `acceptor` | The person who accepted: `name`, `title`, `email` |
| `line_items` | One entry per accepted line: `name`, `type`, `quantity`, `unit_price`, `line_total`, `billed_by`, `vendor_name` |
| `totals` | `mrr`, `nrr`, `annual_value`, `deposit`, `vendor_recurring`, `vendor_one_time` |

Things to know about the contents:

- **It describes what the client accepted.** Options the client declined are left out, and quantities and prices are the accepted ones, after discounts. The lines you bill carry the same quantities and prices as the Syncro invoice.
- **Money values are text** with two decimals, such as `"100.00"`.
- A line's `type` is `recurring`, `one_time` or `deposit`.
- `billed_by` is `msp` for a line you bill and `vendor` for a line the client pays a vendor for directly. Vendor lines are listed but are not counted in `mrr`, `nrr` or `annual_value`. They are totalled in `vendor_recurring` and `vendor_one_time`.
- Deposits are listed and totalled under `deposit`, not in `nrr`.
- `annual_value` is twelve times `mrr`, plus `nrr`.
- A time-and-materials project's fees appear as extra `one_time` lines.
- **Never included:** your costs and margins.
- The message can hold fields that are not listed here. Ignore any field you do not use.

{: .important }
The message contains personal details: the names and email addresses of the client contact and of the person who accepted. Treat the whole message as confidential and send it only to systems that are allowed to hold it.

### The quote number
{% include beta.html since="1.22.58" %}

From version 1.22.58 the `quote` object has `quote_number`: the number printed on the quote, as text. Use it to match a message to a quote your team can look up.

{: .warning }
From the same version `quote.uuid` is no longer sent. In earlier versions, including the stable release, the `quote` object has `uuid` and no `quote_number`. If an automation reads `quote.uuid`, change it to `quote.quote_number`, or to `quote_id` if it only needs a value that identifies the quote on your site. Click **Send Test** after you update to see a message in the new form.

### A message can arrive twice
{% include beta.html since="1.22.59" %}

If the work after an acceptance stops part-way, QuoteOwl may start it again, and a message that was already sent can be sent a second time. Use `quote_id` to recognise an acceptance you have already handled.

### Acknowledged items
{% include beta.html since="1.22.56" %}

When the client acknowledged items while accepting, the message also has an `acknowledgements` list. Each entry has `item_id`, `name` and `statement`. The field is absent when there is nothing to report.

## If the secret can no longer be read

If WordPress shows "QuoteOwl can no longer read your stored credentials" and lists the webhook signing secret, no webhooks are sent until you enter a secret again. This usually follows a change to your WordPress security keys. Enter a new secret, save, and update your receiver.

## Related

- [What happens when a client accepts]({{ "/docs/after-acceptance/what-happens-on-acceptance/" | relative_url }})
- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [Credentials can no longer be read]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }})
