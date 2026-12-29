---
title: Tracker steps
parent: After a quote is accepted
nav_order: 16
group: tracker
description: Edit the progress steps on a client's order tracker and understand how each step is shown to the client.
---

# Tracker steps

The steps are the progress timeline the client sees under **Order Progress**. You tick them off as the order moves along. You can rename, add, remove and reorder them, and give each a target date.

## Before you start

- The order needs a tracker that is live or hidden. A superseded tracker cannot be edited.
- You need the QuoteOwl **Admin** role.

## The steps a tracker starts with

A tracker for an ordinary quote starts with five steps, all visible to the client:

1. **Order Approved**, already done and dated the day the quote was accepted
2. **Payment Received**
3. **In Progress**
4. **Shipping**
5. **Complete**

A tracker for a quote with a phased project starts with **Order Approved** and **Payment Received**, then **Shipping** only when the quote also has a one-time item outside the project, then one step for each phase the client accepted (named after the phase), then **Complete**. There is no **In Progress** step: the phases take its place. When the quote has more than one project, each phase step is named "{project} — {phase}".

## Edit the steps

1. Go to **Procurement** and open the order.
2. In the **Client Order Tracker** section, find **Tracker steps**.

Each row has:

| Control | What it does |
|---|---|
| **Done** | Marks the step done and dates it today, unless you set another date. Unticking clears the date. |
| Name | The step's name, up to 100 characters. Saved when you leave the box or press Enter. A step must have a name. |
| **Target** | The date you expect to finish the step. The client sees "Target: {date}" until the step is done. |
| **Done on** | Shown once the step is done. Change it if the work finished on another day. |
| **Client sees** | Whether the step appears on the client's page. |
| **↑** and **↓** | Move the step up or down. |
| **Delete** | Removes the step after you confirm. It disappears from the client's page the next time they open it. |

![Tracker steps editor on an order with the tick box, name, dates, Client sees box, arrows and Delete numbered 1 to 7]({{ "/assets/images/screenshots/after-acceptance/order-tracker-steps/01-tracker-steps-editor.png" | relative_url }}){: width="2720" height="1667" loading="lazy" }
*Tick a step, 1, rename it, 2, and set its dates, 3 and 4. Client sees, 5, shows it to the client, the arrows, 6, move it, and Delete, 7, removes it.*
{: .qo-shot }

To add a step, type its name in the box that reads "New step, e.g. On-site install" and click **Add step**. The new step goes to the end of the list.

Each change saves by itself. There is no Save button.

{: .note }
A tracker can have at most 50 steps. Dates must be between the years 2000 and 2100.

## What is ticked automatically

Only one step is ever ticked for you: **Payment Received**, when the order becomes fully paid. That happens when the linked Syncro invoices are paid or when you set the payment status to paid by hand. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

- Once **Payment Received** is done, the client's pay button goes away.
- The tick is never removed automatically.
- No other step is ticked for you. Changing an order's status or an item's status does not tick **In Progress**, **Shipping** or **Complete**. Tick those yourself.
- If you delete the payment step, payment ticks nothing. The editor warns you before you delete it.
- On a reseller order the payment step is not ticked when the reseller pays, and the end customer never sees it.

The editor shows a note under the payment step. Read it before you rename the step: the note says whether a renamed step is still ticked automatically on that tracker.

## How the client sees each step

| State | When | How it looks |
|---|---|---|
| Completed | The step is done. | A filled circle with a tick in your brand colour, and the date it was done. |
| In progress | The first open step after the last done step. | A ring in your brand colour and an **In progress** pill. |
| Waiting | An open step that comes before a step already done. Beta only, see **Waiting steps** below. | An amber ring with a clock and a **Waiting** pill. |
| Upcoming | Every later open step. | A grey dot. |

A step you did not mark **Client sees** is left out. With no visible steps the **Order Progress** card is not shown at all. With exactly one visible step the client sees a single badge in place of a timeline.

![Client order tracker with a completed, a waiting, an in progress and an upcoming step numbered on the Order Progress timeline]({{ "/assets/images/screenshots/after-acceptance/order-tracker-steps/02-steps-on-the-client-page.png" | relative_url }}){: width="2720" height="1566" loading="lazy" }
*The client sees four kinds of step: completed, 1, waiting, 2, in progress, 3, and upcoming, 4.*
{: .qo-shot }

### Waiting steps
{% include beta.html since="1.22.56" %}

The **Waiting** state appears when you finish steps out of order, for example you tick **Shipping** while **Payment Received** is still open. Under the timeline the client then reads "Still waiting on: Payment Received".

The payment step is a special case. While the client is shown no pay button, **Payment Received** is never shown as **Waiting** and is never listed under "Still waiting on". It shows as a plain upcoming step. This avoids chasing a client who has paid you another way.

Also in this version, a timeline of more than six steps is shown as a vertical list, and step names wrap so the timeline never scrolls sideways.

On the stable release an open step before a done step is shown as an ordinary open step.

## Related

- [The order tracker]({{ "/docs/after-acceptance/order-tracker/" | relative_url }})
- [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }})
- [Preview and send the order tracker]({{ "/docs/after-acceptance/order-tracker-send/" | relative_url }})
