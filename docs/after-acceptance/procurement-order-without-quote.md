---
title: Create a procurement order without a quote
parent: After a quote is accepted
nav_order: 10
group: procurement
description: Enter a procurement order by hand for work that never had a quote, such as an order placed over the phone.
---

# Create a procurement order without a quote

Use a hand-entered order to track purchasing for work that has no quote, for example an order a customer placed over the phone.

## Before you start

- You need the QuoteOwl **Admin** role.
- A hand-entered order is for your own tracking only. It is not pushed to Syncro, it cannot have a client order tracker, and no email is sent. Create the invoice in Syncro yourself and link it to the order afterwards.

## Steps

1. Go to **Procurement** and click **New order**.

   ![Procurement Orders page with the Procurement menu item and New order button numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-order-without-quote/01-new-order-button.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
   *Go to Procurement, 1, and click New order, 2.*
   {: .qo-shot }

2. In **Client**, find the client. This is the same picker the quote builder uses, so you can also import a customer from Syncro there.
3. Optional: type a **Reference**, for example "Verbal order — Pat, phone call 4 Nov".
4. For each item fill in:
   - **Name**
   - **Qty**, a whole number of at least 1
   - **Billing**: **One-time** or **Recurring**
   - **Vendor**: **None**, or one of your vendors
   - **Status**: the item's starting status
5. Click **Add item** for more items. An order can have up to 100.
6. Optional: type **Internal notes**. They are never shown to the client.
7. Click **Create order**.

![New procurement order window with the client, reference, first item, Add item, internal notes and Create order numbered]({{ "/assets/images/screenshots/after-acceptance/procurement-order-without-quote/02-new-order-form.png" | relative_url }}){: width="2720" height="2174" loading="lazy" }
*Pick the client, 1, add a reference, 2, fill in each item, 3, with Add item, 4, for more. Add notes, 5, then click Create order, 6.*
{: .qo-shot }

QuoteOwl opens the new order.

## What happens next

- In the list the order carries a **No quote** label and shows your reference. Without a reference it reads "Entered by hand".
- An item given a vendor is treated as an external vendor item, so it appears in the **By Vendor** view.
- To track payment, create the invoice in Syncro and link it on the order page. See [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}).

{: .note }
You cannot create an order for an archived client. Restore the client first.

![Procurement Orders list with the order name, No quote label and reference of a hand-entered order outlined]({{ "/assets/images/screenshots/after-acceptance/procurement-order-without-quote/03-no-quote-label.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
*An order entered by hand says No quote and shows your reference.*
{: .qo-shot }

## Related

- [A procurement order]({{ "/docs/after-acceptance/procurement-order/" | relative_url }})
- [Vendors]({{ "/docs/after-acceptance/vendors/" | relative_url }})
