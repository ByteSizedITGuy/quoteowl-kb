---
title: A quote cannot be edited
parent: Troubleshooting and FAQ
nav_order: 7
group: quoting
description: Understand why a quote is greyed out or refuses your change, and how to revise, withdraw or copy it instead.
---

# A quote cannot be edited

## What you see

One of these:

- The quote builder is greyed out and a banner says "This quote has been finalized and sealed."
- A banner says "Awaiting approval — withdraw it to make changes."
- You change something and a red message appears, such as "This quote has been sent, so its line items can no longer be changed. Revise the quote instead."
- A date field refuses your change with "This quote has been sealed. Revise it to change the issue date."
- You see "You do not have permission to edit this quote."

## Why it happens

Once you finalize a quote, your client holds an exact copy of it. QuoteOwl freezes the quote so that what you see and what your client sees can never drift apart. To change it you make a new version.

| Status | Can you edit it? | What to do |
|---|---|---|
| **Draft** | Yes | Edit freely. |
| **Pending Approval** | No | Click **Withdraw**, edit, and finalize again. |
| **Sent** or **Viewed** | No | Click **Revise Quote**. |
| **Accepted** | No, and it cannot be revised | Use **Clone Quote** to start a new quote from it. |
| **Expired** | Lines can be edited, but it cannot be finalized again, and its dates and display settings stay fixed | Revise it from the Quotes list to make a new offer. |

## What to do

### The quote is Sent or Viewed: revise it

1. Open the quote and click **Revise Quote**. The button is in the action bar at the top and at the bottom of the builder. On the Quotes list you can use the row action **Revise quote — creates a new version** instead.

   ![Greyed-out sealed quote with its banner and the Revise Quote button marked]({{ "/assets/images/screenshots/troubleshooting/quote-cannot-be-edited/01-sealed-quote-revise.png" | relative_url }}){: width="2720" height="2068" loading="lazy" }
   *A sealed quote is locked, 1. Revise Quote, 2, makes a new version you can edit.*
   {: .qo-shot }

2. QuoteOwl creates a new draft, one version higher, and opens it. It copies the client, sections, lines, content blocks, ROI blocks and the quote's settings.
3. Make your changes.
4. Click **Finalize & Generate Link**, then send the new link to your client.

What happens to the earlier version:

- Revising does not change the earlier version. Until you finalize the new one, the client's old link still opens the old quote.
- Once the new version is finalized, the client's old link takes them to the new version.
- The new version has its own quote number. On the Quotes list the versions are grouped in one row with a **v1**, **v2** marker; click the caret to show the earlier versions.
- In the builder, open **Version History** to see every version, and choose two to **Compare**.

#### When a later version has been sent and then expired

Once a later version has been sent, earlier versions stay closed for good. If you later mark the newer version **Expired**, the earlier link does not reopen at its old prices. It shows the client a notice with no prices that the proposal "has been replaced by a later version and is no longer available". To make an offer again, revise the quote and send the new version.

### The quote is awaiting approval: withdraw it

1. Open the quote. The banner explains that it is waiting for one of your approvers.
2. Click **Withdraw**. The quote returns to **Draft** and leaves the approval queue.
3. Edit it and click **Finalize & Generate Link** again.

If an approver chooses **Revision Needed** instead, the quote also returns to **Draft** and you are told why.

### The quote is Accepted

An accepted quote is the record of what your client agreed to. It cannot be edited or revised. If the client wants something different:

- Click **Clone Quote** to create a new, independent draft called "Copy of" followed by the title. It starts at version 1 with its own link.
- Change it, finalize it and send it as a new quote.

![Accepted quote with the yellow sealed message and the Clone Quote button numbered]({{ "/assets/images/screenshots/troubleshooting/quote-cannot-be-edited/05-clone-accepted-quote.png" | relative_url }}){: width="2720" height="2059" loading="lazy" }
*An accepted quote is sealed, 1. Clone Quote, 2, gives you a copy that you can change.*
{: .qo-shot }

### The quote is Expired

Open the Quotes list and use **Revise quote — creates a new version** on the row. In the builder an expired quote shows the note "This quote has expired — revise it to issue a new offer". Its **Preview** button reads **Preview what the client was sent**.

### You only want to change the dates or the display settings

**Issue Date**, **Expires**, **Totals shown to the client**, **Discount savings shown to the client**, the Cost Summary and the card layout are fixed from the moment the quote is first finalized. They show "Fixed when the quote was sent. Revise the quote to change it." Revise the quote to change them.

### Things you can still change after sending

These do not change what the client was sent, so they stay open on a sent quote:

- **Follow-up Reminders** — switch reminders on or off for this quote and choose which ones go out.
- **Give the client an order tracker for this quote.**
- The **Auto-push** setting for Syncro.
- The **review link** — create, regenerate or revoke it from **View Link / Send Email**.
- On the Quotes list: **Archive quote**, **Restore** and **Expire**.
- **Mark as accepted…** and **Tag Outcome**.

#### Attachments on a sent quote

{% include beta.html since="1.22.56" %}

Attachments are part of what the client was sent. On a sent quote the **Attachments** panel shows "This quote has been sent, so its attachments cannot be changed. Revise the quote to change them." You can still download the files.

### "You do not have permission to edit this quote"

You can open this quote but your role does not let you change a colleague's quotes. See [Permission problems]({{ "/docs/troubleshooting/permission-problems/" | relative_url }}).

### Revise, clone or template?

| You want to | Use |
|---|---|
| Send the same client a corrected or updated offer that replaces the old one | **Revise Quote** |
| Start a separate quote from this one, for the same or another client | **Clone Quote** |
| Reuse the line items again and again | **Save as Template** |

#### Attachments on a clone

{% include beta.html since="1.22.56" %}

On the beta channel, a clone keeps the attached files but makes every one of them internal. Tick **Client can download** again on the files the new client should get.

## Related

- [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }})
- [Clone a quote]({{ "/docs/quotes/clone-a-quote/" | relative_url }})
- [Finalize asks for approval]({{ "/docs/troubleshooting/finalize-asks-for-approval/" | relative_url }})
- [The client says the link does not work]({{ "/docs/troubleshooting/client-link-does-not-work/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
