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

Tokens are made in Syncro under **Admin > API > API Tokens**. Make one for QuoteOwl alone and give it only the permissions below. The names are Syncro's own.

**Always needed. QuoteOwl tests these when you validate:**

| Permission in Syncro | Used for |
|---|---|
| **Customers - List/Search** | Bringing in your clients |
| **Customers - View Detail** | Reading a client's details. It also covers contacts |
| **Products - List/Search** | Bringing in your product catalog |

**Needed for the rest of QuoteOwl's work, not tested:**

| Permission in Syncro | Used for |
|---|---|
| **Customers - Create** | Adding a new client with **New client** |
| **Invoices - Create** | Billing an accepted quote |
| **Invoices - View Details** | Seeing whether an invoice is paid |

**Only if you use them, not tested:**

| Permission in Syncro | Give it when |
|---|---|
| **Estimates - Create, Edit and View Details** | Your settings create estimates, or you push a quote as an estimate by hand |
| **Tickets - Create** | Your settings create tickets, or you push a quote as a ticket by hand |

{: .important }
QuoteOwl cannot test the last two groups without using a real record in your Syncro account. A token that lacks one of them passes the test and then fails when that work is done, for example when a quote is pushed. Check them in Syncro yourself.

### What not to give the token

Leave every other permission off. QuoteOwl never needs:

- scripts, assets, policies, RMM alerts or remote access;
- credentials, documentation or Microsoft;
- payments, refunds or reports;
- management of API tokens;
- permission to delete anything.

A token with less access can do less harm if somebody gets hold of it.

### Give the token an expiry date

Set an expiry date on the token in Syncro, and put a reminder in your calendar a week or two before it. When a token expires, syncing and billing in Syncro stop until you enter a new one.

{: .note }
Syncro can also restrict API access to certain IP addresses. That setting applies to every integration in your Syncro account, not only to QuoteOwl. Before you use it, list everything that connects to your Syncro account, or something else may stop working. Follow Syncro's own instructions.

### If your QuoteOwl is older

Before stable version 1.22.55 and beta version 1.22.63, QuoteOwl would not save a token unless it could read five areas: Customers, Contacts, Products, Estimates and Invoices. Update QuoteOwl first, then narrow the token.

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
