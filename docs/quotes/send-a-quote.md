---
title: Send a quote
parent: Building and sending quotes
nav_order: 28
group: send
description: Email a finalized quote to the client or copy its link, check who it goes to, and use the review link when you want a look that is not tracked.
---

# Send a quote

Once a quote is finalized it has a **client link**: a private web address that opens the quote for the client without a login. You deliver that link by having QuoteOwl email it, or by copying it into your own message.

A quote must be [finalized]({{ "/docs/quotes/finalize-a-quote/" | relative_url }}) before it can be sent.

## Open the sending window

- Straight after finalizing, the **Quote Finalized** window is already open.
- Any time later, while the quote is **Sent** or **Viewed**, click **View Link / Send Email** in the action bar.

The window has three parts: the client link, the review link and the email button.

![Finalized quote with the View Link / Send Email button and the client's email address marked]({{ "/assets/images/screenshots/quotes/send-a-quote/01-view-link-send-email.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*1 opens the sending window, 2 is the address the email goes to.*
{: .qo-shot }

## Check who it goes to

In the builder, under the client, QuoteOwl shows the address the email will go to, for example:

> Will be sent to Dana Lee <client@example.com> — fixed when this quote was finalized. Changing the client record will not redirect it.

- **Before finalizing**, the address comes from the client record as it stands today. If it is wrong, fix the client record first.
- **After finalizing**, the address is fixed in the client's copy. To send to a different address, either copy the client link into your own email, or revise the quote after correcting the client record.
- **No email address on file for this client** means the email cannot be sent. Add an address to the client, or share the link yourself.

## Email the quote

1. Click **Send Email to Client**.

   ![Quote Finalized window over the quote with the client link, the review link area and Send Email to Client]({{ "/assets/images/screenshots/quotes/send-a-quote/02-sending-window.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
   *1 copies the client link so you can send it yourself, 2 makes a review link, 3 emails the client.*
   {: .qo-shot }

2. The window confirms "Quote sent to" with the address.

The button then reads **Resend Email**, and you can send again whenever you need to.

### What the client receives

- An email from your site with the subject "Proposal from (your company name)". If your branding has no company name, the subject is "New Proposal:" followed by the quote title.
- Your logo, your company name and your accent colour.
- A short message: "You have a new proposal to review. Click the button below to view the details and respond at your convenience."
- A **View Proposal** button, and the same link as text in case the button does not work.

**No pricing is included in the email**, and files are never attached. The client reads the quote on its page.

{: .tip }
Whether the email reaches the inbox depends on how your WordPress site sends mail. Send yourself a test from Settings before your first real quote. See [Settings and administration]({{ "/docs/settings/" | relative_url }}) and [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }}).

### When sending is refused

**Send Email to Client** is refused, with the reason, when the link would not open the quote for the client:

- the quote is **archived**: restore it first,
- the quote has **expired**: revise it and send the new version, or
- a **later version** of the quote has been sent: send that one.

## Share the link yourself

Under **Client link**, click **Copy** and paste the link into your own email, chat or ticket. On the **Quotes** list, the **Copy client link** icon on the row does the same.

The client link is marked **Tracked**: opening it marks the quote viewed and counts toward the view limit, if you set one.

{: .warning }
Anyone who has the client link can open the quote, and it can be forwarded. For a sensitive quote, add a password or a view limit. See [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }}).

## The review link: a look that is not tracked

Sometimes you want to open the finalized quote, or show it to a colleague or a partner, without it counting as the client reading it. That is what the **Review link** is for.

1. In the sending window, under **Review link**, click **Create review link**.
2. Click **Copy**.

![Quote Finalized window with a review link marked Not tracked and its Copy, Regenerate and Revoke controls]({{ "/assets/images/screenshots/quotes/send-a-quote/04-review-link.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*1 copies the review link, 2 replaces it with a new one, 3 turns it off. Opens of this link are not tracked.*
{: .qo-shot }

The review link is marked **Not tracked**:

- No login is needed to open it.
- Opening it never marks the quote **Viewed**, never counts toward the view limit and does not make the quote look like a hot lead.
- Opens are recorded in the quote's activity as "Review link opened — not tracked".
- The quote **cannot be accepted** from it. The page carries a banner saying it is a review copy.
- If the quote has a password, the review link asks for it too.
- If the quote is archived, has expired or has been replaced by a later sent version, the review link shows a notice and no prices.

![Quote page opened from a review link with a banner saying it is a review copy]({{ "/assets/images/screenshots/quotes/send-a-quote/05-review-copy-banner.png" | relative_url }}){: width="2720" height="1752" loading="lazy" }
*A review copy says so at the top, and it cannot be accepted.*
{: .qo-shot }

{: .important }
Do not send the review link to the customer. They would not be able to accept, and you would not see that they read it.

### Regenerate or revoke

- **Regenerate** replaces the review link with a new one. Anyone holding the old one loses access.
- **Revoke** switches the review link off. You can create a new one later.

Each version of a quote has its own review link.

## Your own views of the client link

If you open the client link while you are signed in to WordPress as a QuoteOwl user, the visit is recorded as a staff view ("Viewed by (your name) (staff)") and not as the client's. To be safe, use **Preview** or the review link for your own reading.

## After it is sent

- The status changes from **Sent** to **Viewed** the first time the client opens it.
- The quote's **Activity** lists each email and each view. See [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }}).
- Reminders can follow up for you. See [Follow-up reminders]({{ "/docs/quotes/follow-up-reminders/" | relative_url }}).
- If the client agrees by phone or email instead of on the page, use **Mark as accepted…**. See [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}).

## Related

- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
- [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
