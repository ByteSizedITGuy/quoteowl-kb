---
title: Terms and conditions
parent: Settings and administration
nav_order: 8
group: client
description: Choose whether clients must agree to your terms when accepting, and supply the terms as a link or as text.
---

# Terms and conditions

You can require clients to agree to your terms and conditions when they accept a quote. You supply the terms either as a link to a page you already have, or as text you write in QuoteOwl.

## Before you start

- You have the QuoteOwl **Admin** role.
- For a link: your terms are published on a page that opens over `https://`.

## Set up terms

1. Go to **QuoteOwl → Settings → Quotes** and find the **Terms & Conditions** card.
2. Under **Terms & Conditions Mode**, choose one:

   | Mode | Use it when |
   |---|---|
   | **None — no terms required** | You do not want terms on the quote. This is the starting setting. |
   | **External URL — link to an existing T&C page** | Your terms are already on your website. |
   | **Custom Text — paste or write your terms inline** | You want the terms shown on the quote page itself. |

3. Fill in what the mode asks for:
   - **External URL:** enter the address in **Terms & Conditions URL**. It must be an HTTPS address.
   - **Custom Text:** write or paste the terms in **Terms & Conditions Content**. The editor supports bold, italics, headings, links, lists and quotes. The limit is 100 KB of text.

   ![Terms & Conditions card on the Quotes tab with the mode choices, URL box and Save Settings numbered]({{ "/assets/images/screenshots/settings/terms-and-conditions/01-external-url.png" | relative_url }}){: width="2720" height="1573" loading="lazy" }
   *Choose External URL in 1, enter the address of your terms in 2, then click Save Settings, 3.*
   {: .qo-shot }

   ![Terms & Conditions card on the Quotes tab set to Custom Text with the editor numbered]({{ "/assets/images/screenshots/settings/terms-and-conditions/02-custom-text.png" | relative_url }}){: width="2720" height="1704" loading="lazy" }
   *Choose Custom Text in 1, then write your terms in the editor, 2.*
   {: .qo-shot }

4. Click **Save Settings**. You see **Terms & Conditions settings saved successfully.**

## What your client sees

- **None:** the agreement box reads "I have reviewed and agree to accept this proposal."
- **External URL:** the agreement box names your terms as a link. Clicking it opens your terms page in a new tab.
- **Custom Text:** the agreement box names your terms as a link, and the terms are on the quote page in a section the client can open and close. Clicking the link opens that section.

In every mode the client must tick the box before they can accept.

{: .important }
The terms are one site-wide setting, read each time a client opens a quote page. A change takes effect at once on every quote, including quotes you have already sent. QuoteOwl does not keep the earlier wording with each quote, so keep your own dated copies of your terms, and avoid changing them while quotes are out with clients.

## Getting Started checklist

Saving a terms link or terms text ticks **Terms & Conditions configured** on the [Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}).

## Related

- [Acceptance form fields]({{ "/docs/settings/acceptance-form-fields/" | relative_url }})
- [The confirmation page]({{ "/docs/settings/confirmation-page/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
