---
title: What QuoteOwl does with Syncro
parent: Integrations
nav_order: 1
group: syncro
description: Understand what QuoteOwl reads from Syncro, what it creates there, and what access the Syncro API token needs.
---

# What QuoteOwl does with Syncro

QuoteOwl works alongside Syncro. Syncro stays the home of your customers and products. QuoteOwl pulls them in so you can quote, and after a client accepts it creates the billing records in Syncro.

## What comes in from Syncro

| What | When | Used for |
|---|---|---|
| Products | Every 4 hours, on **Sync now**, and one at a time while quoting | Your product catalog: name, description, category, cost, price and SKU |
| Customers | Every 4 hours, on **Sync now**, and one at a time while quoting | Your client list: company, contact name, email, phone and address |
| Invoices | When you open a procurement order and every night | Whether an order's invoices are paid |

## What goes out to Syncro

| What | When |
|---|---|
| Invoices | After a quote is accepted, when automatic push is on, or when you push by hand |
| Estimates | Only if you choose **Create an estimate first, then convert it** for split billing, tick **Create Estimate** with the single invoice strategy, or push one by hand |
| Tickets | Only with the single invoice strategy and **Create Ticket** ticked, or when you push one by hand |
| Customers | Only when you click **Create in Syncro** in the **New client** dialog |

QuoteOwl never changes or deletes an existing customer or product in Syncro, and it never creates products there.

## What access the Syncro API token needs

Create an API token in Syncro with access to:

**Read**

- Customers
- Contacts
- Products
- Estimates
- Invoices

QuoteOwl tests these five when you connect, and it will not save the token unless all five pass.

**Create and edit**

- Create customers, if your team will use **New client** in QuoteOwl.
- Create invoices.
- Create estimates, add and edit their line items, and convert estimates to invoices, if you use estimates.
- Create tickets, if you want tickets.

{: .important }
The connection test checks reading only. A token that can read but cannot create passes the test and then fails when a quote is pushed. Give the token the create access for everything you plan to use.

## Where each piece is documented

| Task | Article |
|---|---|
| Enter the token and connect | [Connect QuoteOwl to Syncro]({{ "/docs/integrations/syncro-connect/" | relative_url }}) |
| Pull in products and customers | [Sync products and customers from Syncro]({{ "/docs/integrations/syncro-sync/" | relative_url }}) |
| Bring in one record while quoting | [Import a customer or product while quoting]({{ "/docs/integrations/syncro-import-while-quoting/" | relative_url }}) |
| Add a brand-new customer | [Create a customer in Syncro from QuoteOwl]({{ "/docs/integrations/syncro-create-customer/" | relative_url }}) |
| Bill accepted quotes | [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}) |
| Track payment | [Payment status]({{ "/docs/after-acceptance/payment-status/" | relative_url }}) |
| Fix a paused connection | [Syncro connection health]({{ "/docs/integrations/syncro-connection-health/" | relative_url }}) |

## Who can do what

- Connecting Syncro, running a full sync and every setting on the **Integrations** tab need the QuoteOwl **Admin** role.
- Anyone who can create quotes, including reps, can import a single customer or product while quoting and can create a new customer.
