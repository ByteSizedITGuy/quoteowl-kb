---
title: When to revise and when to clone
parent: Tips and tricks
nav_order: 11
group: sending
description: Choose between a new version of the same quote and a separate new quote, and know what each does to the client's link.
---

# When to revise and when to clone

A quote that has been sent cannot be edited, because the client already holds it. To change it you either revise it or clone it. They look similar and do very different things. This tip helps you choose.

## The short answer

| | **Revise Quote** | **Clone Quote** |
|---|---|---|
| Makes | A new version of the same quote | A separate, unrelated quote |
| Use when | The same client needs a changed offer | You want a similar quote for another client or another deal |
| The old client link | Leads to the new version once you send it | Unaffected |
| Shown in your quotes list | Grouped with the earlier versions | As its own quote |

![Sealed quote with the Revise Quote and Clone Quote buttons in the header numbered]({{ "/assets/images/screenshots/tips/revise-or-clone/01-revise-and-clone-buttons.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
*Clone Quote, 1, starts a separate offer. Revise Quote, 2, makes a new version of this one.*
{: .qo-shot }

## Revise: the same offer, changed

Use **Revise Quote** when the client comes back with "can you take out the firewall?" or "we need ten more seats", or when the quote has expired and you want to offer it again.

1. Open the sent quote and click **Revise Quote**.
2. Edit the new version. It is a draft.
3. Finalize it and send it.

What follows from a revision:

- **The client's old link takes them to the new version.** Once the new version is sent, opening the earlier link shows the new version. The client does not need to hunt for the right email.
- **The earlier version can no longer be accepted.** The client cannot accept an old price by mistake.
- **The new version keeps the quote's settings.** The quote's owner, its follow-up reminder switches and its order tracker setting carry over.
- **Your quotes list keeps the versions together.** Each quote shows its version, and earlier versions sit behind the newest one.

![Quotes list with one row expanded to show versions 1 and 2, and the revise icon marked on version 1]({{ "/assets/images/screenshots/tips/revise-or-clone/02-versions-in-quotes-list.png" | relative_url }}){: width="2720" height="1822" loading="lazy" }
*A revision stays with its quote: 1 opens the versions, 2 is the earlier one, 3 starts a new version from it. A clone gets a row of its own.*
{: .qo-shot }

{: .important }
Until you finalize and send the new version, the client's link still shows the old one. Do not tell the client "check the link again" before you have sent it.

### Earlier versions stay closed

Once a later version has been sent, earlier versions stay closed even if you then mark the later version **Expired**. The earlier link shows a notice that the proposal was replaced, with no prices.

## Clone: a new quote that starts from this one

Use **Clone Quote** when the work is similar but the deal is different: the same solution for another client, or a second, separate proposal for the same client.

What follows from a clone:

- **It is a draft with its own number and its own link.** Nothing ties it to the original, and the original's link keeps working as before.
- **Sections and items are copied.** Check prices against your catalog if time has passed. See [Keeping quote lines in step with your catalog]({{ "/docs/tips/keep-catalog-in-sync/" | relative_url }}).

{: .warning }
Do not use a clone to send a changed offer to the same client for the same deal. Both links would stay open, and the client could accept either one.

### Attached files on a revision and on a clone
{% include beta.html since="1.22.56" %}

Quote attachments arrive with version 1.22.56.

- **A revision keeps each file and its client-visible setting.**
- **On a clone, attached files become internal.** A clone may be going to a different client, so every file is set to internal. Tick the ones the new client should be able to download.

## Other ways to change a quote's fate

| You want to | Do this |
|---|---|
| Withdraw a quote entirely | Archive it. The client link then shows a "no longer available" page. |
| Stop a quote being accepted without replacing it | Mark it **Expired**. The client link shows the expired notice. |
| Reuse a quote's structure many times | **Save as Template**. See [Templates and bundles for speed]({{ "/docs/tips/templates-and-bundles/" | relative_url }}). |
| Change follow-up reminders on a sent quote | Change them on the quote. They are not part of what the client holds, so no revision is needed. |

## What needs a revision and what does not

Anything the client can see is fixed once the quote is sent: items, prices, sections, content, dates, the title, and display choices such as the savings layout. Changing any of them needs a revision.

Follow-up reminders and the order tracker setting can be changed on a sent quote without revising.

## Related

- [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }})
- [Backdating the issue date]({{ "/docs/tips/backdating-the-issue-date/" | relative_url }})
- [Follow-up reminder etiquette]({{ "/docs/tips/follow-up-reminders/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
- [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }})
