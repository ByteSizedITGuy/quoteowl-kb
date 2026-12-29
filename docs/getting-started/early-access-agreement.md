---
title: The Early Access Agreement
parent: Getting started
nav_order: 5
group: install
beta: true
beta_since: "1.22.65"
description: Accept the QuoteOwl Early Access Agreement for your business, and know what waits until somebody does.
---

# The Early Access Agreement

{% include beta.html since="1.22.65" text="This applies to the beta release channel." %}

QuoteOwl is in early access: it is not finished, and you use it at your own risk. Before anybody on your site can make new quotes, a QuoteOwl administrator reads and accepts the Early Access Agreement for your business.

## Before you accept

The agreement asks you to confirm two things. Do them first:

1. **Make a full backup** of your WordPress files and database, keep a copy away from the site, and check that you can restore it. QuoteOwl does not back up your site.
2. **Limit the keys you connect.** Give the Syncro token only the permissions QuoteOwl needs. See [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).

## Accept the agreement

You need the QuoteOwl **Admin** role.

![Yellow notice saying new quotes are paused until you accept the early access agreement, with a Read and accept button]({{ "/assets/images/screenshots/getting-started/early-access-agreement/01-read-and-accept-notice.png" | relative_url }}){: width="860" height="200" loading="lazy" }
*Click Read and accept in the notice at the top of QuoteOwl.*
{: .qo-shot }

1. On a new site, the agreement opens before the first step of setup. On a site that already uses QuoteOwl, click **Read and accept** in the notice at the top of any QuoteOwl page.
2. Read the text. It is longer than the box it is shown in: scroll in the box, or open it in a new tab. You can print it.
3. Type **Your full name**. **Your title** is optional.
4. Tick both boxes.
5. Click **I agree**.

If you may not accept contracts for your business, ask somebody who may.

## What waits, and what does not

| Until somebody accepts | |
|---|---|
| **Waits** | Creating, cloning and revising quotes, and finishing setup on a new site |
| **Keeps working** | The quotes you have: editing, finalizing, sending and billing them. Your clients' links, acceptances and signatures. Order trackers, procurement, settings and updates |

If you are not an administrator, the notice tells you who can accept.

{: .important }
A revision is a new quote. If you are in the middle of a deal, have an administrator accept before you need to revise.

## What is recorded

QuoteOwl records your name and title, WordPress username and user number, the time, your IP address, your browser type, your site's address, the QuoteOwl version, the boxes you ticked, and the version of the text. The record is kept on your site and sent to ROI Technology LLC as proof of the agreement.

To see it, go to **QuoteOwl → Settings → General** and find **Early access agreement**. It shows who accepted, when, and the text that was accepted. **Waiting to be confirmed** means that the record has not reached us yet. Your acceptance still counts, and QuoteOwl sends it again by itself.

![General tab of Settings with the Early access agreement card showing who accepted and the date]({{ "/assets/images/screenshots/getting-started/early-access-agreement/03-acceptance-record.png" | relative_url }}){: width="2720" height="2369" loading="lazy" }
*On the General tab, 1, the Early access agreement card, 2, shows the version, who accepted it and when.*
{: .qo-shot }

## If you cannot accept

- **You see no button.** You do not have the QuoteOwl **Admin** role. Ask one of the people named in the notice.
- **Nobody has the Admin role any more.** A WordPress administrator sees **Claim Admin Role** and can take it.
- **You are asked to sign in again.** Sign in to WordPress in this browser with your username and password, then try once more. If your site signs you in another way and it still does not work, [contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

## Related

- [The setup wizard]({{ "/docs/getting-started/setup-wizard/" | relative_url }})
- [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }})
