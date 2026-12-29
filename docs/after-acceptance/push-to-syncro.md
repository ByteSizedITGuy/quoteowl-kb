---
title: Push an accepted quote to Syncro
parent: After a quote is accepted
nav_order: 4
group: billing
description: Bill an accepted quote in Syncro automatically or by hand, and choose between separate one-time and recurring invoices or a single invoice.
---

# Push an accepted quote to Syncro

"Pushing" a quote means creating the billing records for it in Syncro. QuoteOwl can do this by itself when a client accepts, or you can do it by hand from the quote.

## Before you start

- QuoteOwl must be connected to Syncro. See [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }}).
- The quote's client must be linked to a Syncro customer. A client that was synced or imported from Syncro already is.
- Changing the automatic push settings needs the QuoteOwl **Admin** role.

## Switch on automatic push

Automatic push is off until you switch it on.

1. Go to **Settings** and open the **Integrations** tab.
2. In **Syncro Automation**, tick **Automatically push to Syncro when a quote is accepted**.
3. Choose a **Push Strategy** (see below).
4. Click **Save Settings**.

![Settings page, Integrations tab, with the tick box, push strategy and Save Settings button of the Syncro Automation card numbered]({{ "/assets/images/screenshots/after-acceptance/push-to-syncro/01-syncro-automation-card.png" | relative_url }}){: width="2720" height="2155" loading="lazy" }
*On the Integrations tab, 1, tick 2, choose how invoices are made in 3, then click Save Settings, 4.*
{: .qo-shot }

From then on every accepted quote is billed in Syncro in the background, shortly after acceptance.

## Choose a push strategy

### Split billing (default, recommended)

One Syncro invoice for the one-time items and a second Syncro invoice for the recurring items. A side with nothing to bill creates nothing.

Under **Split billing**, choose how the invoices are created:

- **Create the invoices directly** (default). One invoice per side and no estimate.
- **Create an estimate first, then convert it.** Each side gets a Syncro estimate that is then converted to an invoice, so an estimate stays on record. If something fails part-way, the estimate is left in Syncro for you to finish or delete.

Both invoices are linked to the quote's procurement order, so QuoteOwl can track whether they are paid. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

{: .important }
Split billing creates invoices only. It does not create a Syncro ticket, and the **Create Estimate**, **Create Invoice** and **Create Ticket** boxes do not apply to it. Those boxes belong to the **Single invoice** strategy.

### Single invoice

One record holding all items, one-time and recurring together. Use it if your workflow depends on one Syncro invoice per quote.

With this strategy, tick what you want created for each accepted quote:

- **Create Invoice**: one invoice with every billable line.
- **Create Estimate**: one estimate with the same lines.
- **Create Ticket**: one ticket. Its subject comes from **Ticket Subject Template**, which starts as "Setup: {quote_title}" and can use `{quote_title}`, `{client_name}` and `{quote_id}`. The ticket holds a private note listing the accepted lines and totals.

If you tick none of them, nothing is pushed.

## Override automatic push for one quote

On a saved quote, the quote builder has an **Auto-push** dropdown:

| Choice | Effect |
|---|---|
| **Auto-push: Default** | Follow the setting. |
| **Auto-push: Skip** | Never push this quote automatically. |
| **Auto-push: Force** | Push this quote automatically even when automatic push is off. |

The override only affects the automatic push. You can still push by hand.

![Quote builder with the Auto-push menu near the top of the page outlined]({{ "/assets/images/screenshots/after-acceptance/push-to-syncro/02-auto-push-menu.png" | relative_url }}){: width="2720" height="2070" loading="lazy" }
*Choose Default, Skip or Force for this quote only.*
{: .qo-shot }

## Push by hand

Use this when automatic push is off, or to create an extra record such as a ticket.

1. Open the accepted quote in the quote builder.
2. In the action bar, click **Push to Syncro**.

   ![Accepted quote with the Push to Syncro button outlined at the top and in the bottom bar]({{ "/assets/images/screenshots/after-acceptance/push-to-syncro/03-push-to-syncro-button.png" | relative_url }}){: width="2720" height="2059" loading="lazy" }
   *Push to Syncro appears once a quote is accepted, at the top, 1, and in the bottom bar, 2.*
   {: .qo-shot }

3. Choose **Invoice**, **Estimate** or **Ticket**.
4. Click **Push to Syncro**.

On success the dialog shows the new record's ID and an **Open in Syncro** link. The dialog's **Push History** lists earlier pushes for the quote.

{: .note }
A push by hand always creates **one** record holding all billable lines, whatever your push strategy is.

### Push a quote that is already in Syncro
{% include beta.html since="1.22.58" %}

From version 1.22.58 QuoteOwl refuses to push the same quote twice. If it was already pushed, automatically or by hand, or an invoice is linked to its order, a new push is refused and the message names what is there: "This quote was already pushed to Syncro: invoice #… Pushing it again would create a duplicate." The same happens when an earlier push may have reached Syncro. An invoice or an estimate stops another of either. A ticket stops only another ticket.

- **One part is billed and the other is not.** The message says which part is missing. An Admin clicks **Retry** beside that part in **Push History**, and only that part is billed.
- **You want a second copy on purpose.** An Admin can push anyway: type `push again` in the box and click **Push anyway**. This creates a new record, and the client could be billed twice. Other users are told that only an Admin can do this.

### Invoices are linked to the order
{% include beta.html since="1.22.58" %}

From version 1.22.58 every invoice QuoteOwl creates is linked to the quote's procurement order, also with the single invoice strategy and when you push by hand. QuoteOwl then follows its payment. If you use a site-wide payment link, the client's order tracker may show a pay button as a result. See [The payment button on the tracker]({{ "/docs/after-acceptance/order-tracker-payment-button/" | relative_url }}).

An invoice that is already linked is not replaced.

### Pushing by hand in earlier versions

In version 1.22.57 and earlier, including the stable release:

- A second push is not refused. If the quote was already billed by the automatic push, an **Invoice** pushed by hand creates a second invoice and bills the client twice. Check the Syncro Push Log and the customer in Syncro first.
- From stable version 1.22.55, two pushes of the same quote cannot run at the same time. You see "QuoteOwl is already sending this quote to Syncro, so nothing was sent now." Reload the page and look at the result first. If a push stopped part-way, it can take up to 30 minutes before QuoteOwl accepts another one.
- If you push the same kind of record by hand twice, the dialog only warns "A {type} was already pushed on {date}. Pushing again will create a duplicate."
- An invoice pushed by hand is not linked to the procurement order. To track its payment, link it on the order. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

## Pushing twice automatically

The automatic push does not repeat itself. A side or record that QuoteOwl already created successfully is skipped.

{: .warning }
Before stable version 1.22.55 and beta version 1.22.58 a client could be billed twice when an automatic push failed, you pushed the quote by hand, and the automatic retry then ran as well. If that may have happened on your site, look for a second invoice in Syncro.

## Related

- [What is billed in Syncro]({{ "/docs/after-acceptance/what-is-billed-in-syncro/" | relative_url }})
- [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }})
- [The default Syncro item for custom lines]({{ "/docs/after-acceptance/default-syncro-item/" | relative_url }})
- [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }})
