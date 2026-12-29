---
title: Clients
parent: Settings and administration
nav_order: 13
group: data
description: Find a client, add a new one, upload their logo, see their quote history, archive a client and mark a client as a reseller.
---

# Clients

The **Clients** page lists the companies you quote for. Clients come from Syncro: QuoteOwl copies your Syncro customers in, and a client you add in QuoteOwl is created in Syncro first.

## Before you start

- Everyone with a QuoteOwl role can view the **Clients** page and add a client.
- Running a sync, uploading a client logo and changing reseller settings need the **Admin** role.
- Syncro must be connected to add or sync clients.

## Find a client

Go to **QuoteOwl → Clients**. Type in the search box to match the company name, the contact or the email address.

The table shows the **Company**, **Contact**, **Email**, **Phone** and the number of **Quotes** for each client. Click the arrow at the end of a row to open the client's details.

![Clients page with the search box and the arrow at the end of a row numbered]({{ "/assets/images/screenshots/settings/clients/01-find-a-client.png" | relative_url }}){: width="2720" height="1776" loading="lazy" }
*Open Clients, 1. Search by company, contact or email, 2, then click a row's arrow, 3, for details.*
{: .qo-shot }

## Add a client

1. Click **New client**.
2. Enter the **Company name** (required), and the **Contact name**, **Email**, **Phone** and **Address** if you have them.
3. Click **Search Syncro**. QuoteOwl looks in Syncro for customers with a similar name and lists them under **Existing Syncro customers**.
4. Then either:
   - click **Use this** beside the right match, to link the existing Syncro customer instead of making a second one. A close match is marked **Likely duplicate**; or
   - if nothing matches, click **Create in Syncro**. QuoteOwl creates the customer in Syncro and adds it here.

![New client window over the Clients page with the name, search button and a likely duplicate numbered]({{ "/assets/images/screenshots/settings/clients/02-new-client-window.png" | relative_url }}){: width="2720" height="1656" loading="lazy" }
*Type the company name, 1, and click Search Syncro, 2. Likely duplicate, 3, warns you when the client is already there.*
{: .qo-shot }

The **Create in Syncro** button stays locked until you have searched for the exact name you typed. If you change the name, search again. This is what prevents duplicate customers in Syncro.

{: .note }
If you see **Syncro isn't connected, so customers can't be created.**, connect Syncro first. See [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}).

If the customer already exists in Syncro, you often do not need this window at all: run a sync (**Sync customers from Syncro**, Admins), or search for them in the client box of the quote builder, which also looks in Syncro.

## Change a client's details

A client's name, contact, email, phone and address belong to Syncro. Change them in Syncro, then sync. The next sync also brings the change in by itself.

{: .important }
The quote email goes to the client's email address as it was when the quote was finalized. Correct a wrong address in Syncro and sync before you finalize. For a quote that is already finalized, revise it after fixing the address.

## Client details

Opening a row shows:

- **Client Details:** the address and the client's Syncro ID.
- **Client Logo:** see below.
- **Reseller** (Admins): see below.
- **Quote History:** every quote for this client, with its **Title**, **Status**, **MRR** (monthly total), **One-Time** total and **Date**. Click a title to open the quote. Click **+ New Quote** to start a quote for this client.

A quote appears in the history only if you are allowed to see it.

![Opened client row with the details, logo, reseller and quote history sections numbered]({{ "/assets/images/screenshots/settings/clients/03-client-details.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*An open client shows the address and Syncro ID, 1, the logo, 2, the reseller setting, 3, and past quotes, 4. Start a new one with 5.*
{: .qo-shot }

## Client logo

A client's logo makes the quote look prepared for them.

1. Open the client's row.
2. Under **Client Logo**, click **Upload Logo** and choose the file.

The file must be a PNG, JPEG or WebP image of 2 MB or less. To replace it click **Change Logo**; to take it away click the remove button and confirm **Remove logo?**

**What your client sees:** their logo appears on the right of the quote header, beside their name, and on the PDF. It is shown whole, never cropped. Without a logo, the header shows their name alone.

{: .note }
A quote takes the logo when it is finalized. Upload the logo before finalizing; a quote already sent does not pick up a logo added later.

## Resellers

Use this if another company sells your services to its own customers and you bill that company.

1. Open the reseller's row. Under **Reseller**, tick **This client is a reseller**.
2. Enter the **Reseller discount**, the percentage off list price at which this reseller buys.
   - Leave it empty for **no tier set**. Quotes for this reseller then carry no buy price until you enter one.
   - Enter **0** if the reseller pays list price. Empty and 0 are different answers.
3. Click **Save reseller settings**.

![Reseller section of an opened client row with the tick box, discount and save button numbered]({{ "/assets/images/screenshots/settings/clients/05-reseller-settings.png" | relative_url }}){: width="2720" height="2139" loading="lazy" }
*Tick the box, 1, enter their discount, 2, and save, 3.*
{: .qo-shot }

A client marked as a reseller can then be chosen as the reseller on a reseller quote (**Create Reseller Quote** on the **Quotes** page). The reseller's buy price is never shown to the end customer. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

The reseller settings are kept in QuoteOwl only. A sync from Syncro does not change them.

## Archive, restore or delete a client

{% include beta.html since="1.22.66" %}

Use this for clients you no longer quote for. It needs the **Admin** role. Nothing you do here changes the customer in Syncro.

The **Clients** page has two tabs, **Active** and **Archived**.

### Archive a client

1. On the **Active** tab, click the **Archive** button at the end of the client's row. You can also open the row and click **Archive client**.
2. Read the question. It tells you if the client still has open quotes.
3. Click **Archive client**.

The client moves to the **Archived** tab, and nobody can choose it for a new quote or order. A quote cannot be cloned for it or moved to it either. Existing quotes, client links, orders and billing keep working. An open quote can still be accepted, and you can still revise it.

A sync keeps the name, email, phone and address of an archived client up to date. The client stays archived.

**What your client sees:** nothing changes for them.

### Restore a client

On the **Archived** tab, click **Restore** at the end of the row. The client is back on the **Active** tab and can be chosen for new quotes and orders.

### Delete a client

You can delete an archived client only when it has no quotes, orders or order trackers, archived ones included. If it has some, QuoteOwl says what is still there, and the client can stay archived.

1. On the **Archived** tab, click **Delete** at the end of the row.
2. Read the question, then click **Delete client**.

This removes the client and its logo from QuoteOwl, and cannot be undone. A reseller also loses its reseller setting and discount.

{: .important }
If the customer is still in Syncro, a later sync brings the client back to the **Active** tab. To keep it away, delete the customer in Syncro first, or leave the client archived.

### The Not in Syncro label

A client marked **Not in Syncro** was missing from Syncro when QuoteOwl last read the full customer list. It is not offered for new quotes until a sync finds it in Syncro again. Its existing quotes stay.

## When a client is removed in Syncro

The **Dashboard** shows a notice when synced clients no longer exist in Syncro. Their quotes stay in QuoteOwl. See [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }}).

## Related

- [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }})
- [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
