---
title: The client note on the tracker
parent: After a quote is accepted
nav_order: 18
group: tracker
description: Write, change or clear the note your client reads on their order tracker.
---

# The client note on the tracker

The client note is a message from you that appears on the client's order tracker under a **Notes** heading. Use it for news that the steps and item statuses cannot say, for example "The switch is backordered until March; everything else ships this week."

{: .warning }
Anything you write in this note is published to the client. It is not the internal note. Use **Internal Notes**, further down the order page, for anything the client must not read.

## Before you start

- The order needs a tracker that is live or hidden.
- You need the QuoteOwl **Admin** role.

## Write or change the note

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, find **Note shown to the customer**. It carries a **Client-visible** badge.
3. Type the note.
4. Click **Save note**.

![Client Order Tracker section with the note heading, the note editor and the Save note button numbered]({{ "/assets/images/screenshots/after-acceptance/order-tracker-client-note/01-write-the-note.png" | relative_url }}){: width="2720" height="1776" loading="lazy" }
*Under Note shown to the customer, 1, type the note, 2, then click Save note, 3. It does not save by itself.*
{: .qo-shot }

The note does not save by itself. Until you click **Save note** the page reads "Unsaved changes — the customer still sees the saved version."

You can use headings, bold, italic, bulleted and numbered lists, block quotes and links. Links must start with `https://`. Images and other formatting are removed.

{: .note }
A note can be up to about 20,000 characters.

## Clear the note

Click **Clear note** and confirm. The **Notes** card disappears from the client's page the next time they open it, and the text is not kept. Saving an empty note does the same.

The line under the editor tells you the current state:

- "The customer currently sees a Notes card on their tracker page."
- "No note has been written. The customer sees no Notes card."
- "The note was cleared. The customer sees no Notes card."

## What the client sees

- **On the tracker page:** the full note in a **Notes** card, below the items.
- **In the tracker email:** a short plain-text excerpt under "A note from us", followed by a **Read the full update** link to the tracker. A note of 200 characters or fewer appears whole. A longer note is cut at a word and ends with "…". The tracker page always holds the current version, so an old email never contradicts it for long.

With no note there is no **Notes** card and no section in the email.

![Client order tracker with the Notes card below the items table outlined]({{ "/assets/images/screenshots/after-acceptance/order-tracker-client-note/02-note-on-the-tracker.png" | relative_url }}){: width="2720" height="1872" loading="lazy" }
*The client reads the full note below the items.*
{: .qo-shot }

## Related

- [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }})
- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
