---
title: Previewing what your client will see
parent: What your client sees
nav_order: 4
group: page
description: Check a quote the way your client will see it, before and after you send it, without affecting view tracking.
---

# Previewing what your client will see

Before a client opens a quote you can look at the same page yourself. QuoteOwl gives you three ways to do it, and each suits a different moment. This article explains which to use.

## Which one to use

| You want to | Use | Needs you signed in | Counts as a client view |
|---|---|---|---|
| Check a draft while you build it | **Preview** | Yes | No |
| Check exactly what a sent quote shows | **Preview** on the sent quote | Yes | No |
| Let a colleague or partner without a login read the quote | The review link | No | No |
| See the page exactly as the client does, Accept button included | The client link, while signed in | Yes | No |

## Preview

1. Open the quote in QuoteOwl.
2. Save any changes. A preview shows the saved quote.
3. Click **Preview**.

![Edit Quote page with the Preview button in the header marked]({{ "/assets/images/screenshots/client-experience/previewing/01-preview-button.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Preview is at the top of the quote and again in the bar at the foot.*
{: .qo-shot }

The client page opens with a banner under **Next Steps**: "Admin Preview Mode — acceptance controls are disabled". You can tick items, change quantities, pick options and pick terms to see how the totals respond, but you cannot confirm or accept.

![Preview of the client page at Next Steps with the Admin Preview Mode banner and the faded Accept This Proposal button numbered]({{ "/assets/images/screenshots/client-experience/previewing/02-preview-banner.png" | relative_url }}){: width="2720" height="1700" loading="lazy" }
*1 says you are in Preview. The accept button, 2, is switched off.*
{: .qo-shot }

What Preview shows depends on the quote:

- **A draft:** the quote as it stands now. Use this to check your work before you finalize.
- **A quote the client already holds** (sent, viewed or expired): the document as it was finalized, not any later change to your catalog or settings. On an expired quote the button reads **Preview what the client was sent**.
- **An accepted quote:** what the client accepted.

## The review link

The review link is a second link to a finalized quote. It shows the client page without recording a client view.

Use it to read a sent quote yourself without being signed in, or to send the quote to a colleague, a partner or a distributor for comment.

### Creating a review link

1. Open the sent quote in QuoteOwl and click **View Link / Send Email**. The same dialog opens straight after you finalize a quote.
2. In the **Review link** box, marked **Not tracked**, click **Create review link**.
3. Click **Copy**.

The dialog also shows how often the review link has been opened, for example "Opened 3 times (untracked)".

### What a review link does and does not do

- It needs no login.
- Opening it never marks the quote **Viewed**, never counts toward a view limit and never affects your follow-up reminders. Each open is listed in the quote's activity as "Review link opened — not tracked".
- The page carries a yellow banner at the top: "Review copy — this visit was not recorded as a customer view, and this proposal cannot be accepted from this link. Do not send this URL to the customer."
- The quote cannot be confirmed or accepted from it.
- If the quote has a password, the review link asks for it too.
- An archived quote does not open from the review link.
- A quote past its expiry date does not open from the review link. It shows the same expired notice the client sees.

{: .warning }
Do not send the review link to your client. They could read the quote without you knowing, and they could not accept it. The client link is the one marked **Tracked**.

### Expired and replaced quotes

The review link also withholds a quote you marked **Expired** and a version that has been replaced by a later sent version. It shows a notice with no prices. An accepted quote stays readable.

### Attached documents
{% include beta.html since="1.22.56" %}

Attached documents can be downloaded from the review link. In **Preview** they are listed without download links.

### Withdrawing a review link

In the same dialog:

- **Regenerate** replaces the link with a new one. Anyone holding the old link loses access.
- **Revoke** removes the link altogether.

Do one of these when someone outside your company no longer needs the quote.

## Opening the client link yourself

When you are signed in to WordPress with a QuoteOwl role and open the client link, you see the page exactly as the client does. The open is recorded in the quote's activity as a staff view. It does not mark the quote **Viewed** and does not count toward a view limit.

{: .warning }
The Accept button works on the client link. Do not accept a quote on a client's behalf from here. If the client accepted by phone, by email or in person, use **Mark as accepted…** on the quote in QuoteOwl instead.

If you open the client link when you are not signed in, for example in a private window or on your phone, it counts as a client view and marks the quote **Viewed**. Use the review link for that.

## A checking routine

1. **Preview** the draft. Read it top to bottom on a wide window, then narrow the window to phone width.
2. Tick and untick every optional item, switch every optional section, pick every option and every term. Watch the totals.
3. Switch to dark mode with the button on the page and look at your logo.
4. Finalize, then **Preview** once more to see the document as sent.

See also the [pre-send checklist]({{ "/docs/tips/pre-send-checklist/" | relative_url }}).

## Related

- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }})
- [Using the review link to check a quote]({{ "/docs/tips/review-link/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
