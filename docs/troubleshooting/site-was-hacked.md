---
title: If your WordPress site was hacked
parent: Troubleshooting and FAQ
nav_order: 20
group: site
description: A short checklist for QuoteOwl when somebody has broken into your WordPress site, in the order that limits the damage.
---

# If your WordPress site was hacked

Somebody who gets into your website may also reach what it is connected to. Work through this list from the top. The first two steps matter most, and you can do them without your website.

## 1. Cut the connections

Do this in Syncro and Zoho themselves. Disconnecting in QuoteOwl is not enough: a copied key keeps working until it is deleted where it was made.

1. **Syncro:** sign in and go to **Admin > API > API Tokens**. Delete the token QuoteOwl uses.
2. **Zoho Sign,** if you use it: in the Zoho API Console, revoke or delete the client you made for QuoteOwl.
3. **Everything else the site holds a key for:** your outgoing webhook secret, your mail plugin's password, and the keys of other plugins.

## 2. Look at Syncro

Check what was made or changed since the break-in may have started:

- invoices and estimates;
- tickets;
- customers, new ones and changed email addresses.

If your token could do more than QuoteOwl needs, such as run scripts, look at those areas too. Ask Syncro support for help if you see something you do not recognise.

## 3. Have the site cleaned

Ask your host or a security professional to clean the site or rebuild it. Removing only what you can see is rarely enough.

Then update WordPress, every plugin and every theme, and delete what you do not use.

Keep a copy of the site as it was, if you can. You may need it to find out what happened, or for your insurer.

## 4. Change passwords and security keys

1. Change the password of every WordPress user, your hosting account, your database and your file access.
2. Have the person who cleans the site replace the WordPress security keys. This signs everybody out.

{: .important }
Replacing the security keys is right after a break-in, but it affects QuoteOwl. Read the next part first.

### What new security keys do to QuoteOwl

- **Saved credentials must be entered again:** your license key, Syncro, Zoho Sign and the webhook secret.
- **Quotes already sent must be sent again.** Clients cannot accept them, and their links stop opening once you finalize a new quote. Click **Revise Quote**, finalize the new version and send its link.
- **Accepted quotes stay in QuoteOwl,** but the client's page stops opening. Before the change, write down what was accepted on every quote that is not billed yet, and bill it in Syncro by hand.
- **Order tracker links stop opening.** Sending the tracker again does not repair the link. [Contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

The steps are in [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }}).

![Sealed quote in the quote builder with the Revise Quote button marked]({{ "/assets/images/screenshots/troubleshooting/site-was-hacked/02-revise-quote.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Revise each open quote to send your client a link that works.*
{: .qo-shot }

## 5. Check who has access

1. In WordPress, open **Users** and remove every account you do not know, administrators first.
2. In QuoteOwl, open **Settings → Team**. Remove anyone you do not know, and check that each person has the right role.
3. Turn on two-factor login for everyone who can sign in to WordPress. WordPress needs a plugin for this; your security plugin may include it.

## 6. Connect again

Do this only when the site is clean.

1. Create a new Syncro token with only the permissions QuoteOwl needs, and an expiry date. See [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).
2. Enter it under **Settings → Integrations**, click **Validate**, then **Save**.
3. Connect Zoho Sign and your webhook again with new secrets.
4. Check your QuoteOwl settings, above all the payment link, the webhook address, the notification addresses and your branding.

## 7. Tell people

Your quotes hold client names, email addresses and prices. Depending on where you and your clients are, you may have to report the break-in. Ask your lawyer or insurer.

If you think the break-in came through QuoteOwl, or you need help with a step, [contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}). Do not send passwords or keys.

## Related

- [The "credentials can no longer be read" notice]({{ "/docs/troubleshooting/credentials-can-no-longer-be-read/" | relative_url }})
- [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }})
- [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }})
