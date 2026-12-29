---
title: How a client opens a quote
parent: What your client sees
nav_order: 2
group: page
description: Know what your client receives, what a password-protected quote asks for, and what they see when a link is expired, replaced or archived.
---

# How a client opens a quote

A client opens a quote from a link. They need no account, no password of their own and no software beyond a web browser. This article covers the email they receive, the password page, and every page a client can meet instead of the quote, so you can tell a client what happened when a link does not open.

## The email

When you use **Send Email to Client**, your client receives a branded email:

- your logo, or your company name when you have no logo, on a band in your brand colour;
- a greeting, by name when the client record has a contact ("Hi Pat,");
- the line "You have a new proposal to review";
- a **View Proposal** button;
- the same link as text, under the words "If the button above doesn't work, copy and paste this link into your browser";
- a footer line: "This email was sent because a proposal was prepared for you."

The email contains no prices and no attachment. The client clicks **View Proposal** and the quote page opens in their browser.

You can also copy the client link and send it yourself, in your own email or a chat message. The page the client reaches is the same.

{: .note }
A follow-up reminder email looks similar. Its button reads **Review Your Proposal** and opens the same page.

## What happens on the first open

The first time the client opens the link, the quote's status changes from **Sent** to **Viewed** and the open is recorded in the quote's activity.

{: .tip }
When you open a client link yourself while you are signed in to WordPress with a QuoteOwl role, the open is recorded as a staff view. It does not mark the quote **Viewed** and does not count toward a view limit. To check a quote without being signed in, use the review link. See [Previewing what your client will see]({{ "/docs/client-experience/previewing/" | relative_url }}).

## Password-protected quotes

If you set a password on the quote, the client sees a page headed **This proposal is password-protected** before anything else. It shows your logo and says "Enter the password provided by" followed by your company name.

1. The client types the password into the **Password** box.
2. The client clicks **View Proposal**.
3. The quote opens.

If the password is wrong the page says "Incorrect password. Please try again." After several wrong tries it says "Too many attempts. Please wait a moment and try again." and the client must wait before trying again.

When your contact email is set, the page ends with "Need help? Contact" and your email address.

{: .important }
QuoteOwl does not send the password to the client. Give it to them yourself, and not in the same message as the link.

![Page saying the proposal is password-protected, with a Password box and a View Proposal button]({{ "/assets/images/screenshots/client-experience/opening-a-quote/02-password-page.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
*The client types the password you gave them in 1, then clicks 2.*
{: .qo-shot }

## When the link does not show the quote

In each case below the client sees a short page instead of the quote. None of these pages shows prices, items or totals.

| What happened | What the client sees |
|---|---|
| The quote's expiry date has passed, or you marked it **Expired** | **Proposal Unavailable**. "This proposal has expired. Please contact your account manager at (your company) to request a revised quote." Your contact email is shown as a link. |
| You sent a newer version | The link opens the newer version automatically. |
| A newer version was sent and you then marked it **Expired** (see below) | **Proposal Unavailable**. "This proposal has been replaced by a later version and is no longer available. Please contact your account manager at (your company) for a current quote." |
| You archived the quote | **Proposal Unavailable**. "This proposal is no longer available. Please contact (your company) for assistance." |
| The quote reached its view limit | **Proposal Unavailable**. "This proposal is no longer available for viewing. Please contact (your company) if you need access." |
| The link was mistyped or cut short | The same page as an archived quote. |

![Proposal Unavailable page saying the proposal has expired and to contact the account manager]({{ "/assets/images/screenshots/client-experience/opening-a-quote/03-proposal-unavailable.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
*1 is what the client sees. The sentence below it, 2, says why the quote does not open.*
{: .qo-shot }

### Expired quotes

A quote stays open through the whole of its expiry day. From the next day the client sees the expired notice and no part of the quote. This is deliberate: an old price cannot be read back from an expired link.

An accepted quote is not affected by its expiry date. The client can keep opening it as the record of what they agreed.

To offer the same work again, revise the quote and send the new version.

### A newer version

When you revise a quote and send the new version, the old link takes the client straight to the new version. They do not need the new link.

### An earlier version stays closed

An earlier version stays closed for good once a later version has been sent. If you then mark the later version **Expired**, the earlier link shows the "replaced by a later version" notice with no prices, and it cannot be accepted.

### Archived quotes

Archiving a quote withdraws it. The client link shows the "no longer available" page, whatever the quote's status, including an accepted quote. Restore the quote if the client needs the link again.

### View limits

If you set a **View Limit** on the quote, the link stops opening once the client has opened it that many times. Your own opens while signed in do not count.

#### Once the quote is accepted
{% include beta.html since="1.22.58" %}

From version 1.22.58 the limit applies only until the quote is accepted. An accepted quote opens for the client however often they have used the link. On the stable release the limit keeps counting after acceptance and can close the accepted page.

## Answering a client who says "the link doesn't work"

1. Ask what the page says. The heading **Proposal Unavailable** with one of the sentences above tells you which case it is.
2. If it says expired, revise the quote and send the new version.
3. If it says no longer available, check whether the quote is archived or has reached its view limit.
4. If the client sees your website's "page not found" page or a page that looks broken, the cause is on your website, not the quote. See [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }}).

## Related

- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [Previewing what your client will see]({{ "/docs/client-experience/previewing/" | relative_url }})
- [How to read your quote]({{ "/docs/client-experience/how-to-read-your-quote/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }})
- [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }})
