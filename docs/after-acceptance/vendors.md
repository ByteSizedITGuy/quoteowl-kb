---
title: Vendors
parent: After a quote is accepted
nav_order: 13
group: procurement
description: Keep a list of the vendors you buy from and attach them to products so procurement items show who to order from.
---

# Vendors

A vendor is a supplier you buy from. When a product is linked to a vendor, every procurement item created from that product shows the vendor's name, and the **By Vendor** view groups those items so you can place one order with the vendor for several clients.

Vendor names are for your team. A client never sees them.

## Before you start

You need the QuoteOwl **Admin** role.

## Add a vendor

1. Go to **Vendors**, under **Fulfilment** in the QuoteOwl menu.
2. Click **+ Add Vendor**.

   ![Vendors page, still empty, with the Vendors menu item, + Add Vendor button and search box numbered]({{ "/assets/images/screenshots/after-acceptance/vendors/01-vendors-page.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
   *Open Vendors, 1, and click + Add Vendor, 2. Search, 3, finds a vendor later.*
   {: .qo-shot }

3. Fill in **Name**. It is required, must be unique and can be up to 100 characters.
4. Optional: fill in **Website**, **Contact Email**, **Contact Phone** and **Notes**.
5. Click **Create Vendor**.

![Add Vendor page filled in for a sample company, with its five fields and the Create Vendor button numbered]({{ "/assets/images/screenshots/after-acceptance/vendors/02-add-vendor-form.png" | relative_url }}){: width="2720" height="1525" loading="lazy" }
*Only the name, 1, is required. Add the website, 2, email, 3, phone, 4, and notes, 5, then click Create Vendor, 6.*
{: .qo-shot }

To change a vendor, click its name or **Edit**, make the change and click **Save Changes**.

The list shows each vendor's contact details and how many products use it. The search box filters by name, contact email and website.

## Attach a vendor to a product

1. Go to **Products** and click the edit (pencil) button on the product's row.
2. In the **Edit Product** dialog, find **Procurement vendor**.
3. Tick **External vendor item**.
4. Pick the **Vendor**.
5. Optional: fill in **Vendor SKU** and **Lead Time (days)**. These are kept on the product for your reference.
6. Click **Save Vendor Info**.

![Edit Product window over the Products page, with the tick box, vendor fields and Save Vendor Info button numbered]({{ "/assets/images/screenshots/after-acceptance/vendors/03-procurement-vendor-on-a-product.png" | relative_url }}){: width="2720" height="2116" loading="lazy" }
*Tick External vendor item, 1, pick a vendor, 2, add its SKU, 3, and lead time, 4, then click Save Vendor Info, 5, not Save.*
{: .qo-shot }

{: .important }
This section has its own button. **Save Vendor Info** saves the vendor details. The dialog's main save button does not.

{: .warning }
Tick **External vendor item** as well as picking a vendor. A product with a vendor chosen but the box unticked produces procurement items with no vendor shown and nothing in the **By Vendor** view.

## How the vendor reaches an order

When a quote is accepted, QuoteOwl copies the product's vendor onto each new procurement item. On the order page the item shows the vendor's name beside its own.

- The copy is made once. Changing the product's vendor later does not change orders that already exist.
- You cannot change an item's vendor on the order page.
- A custom line, with no product, has no vendor.
- On an order you enter by hand, you pick a vendor for each item directly.

## Delete a vendor

1. In the **Vendors** list, click **Delete** on the vendor.
2. Confirm with **Delete vendor**.

{: .warning }
A vendor can be deleted even while products use it. Every product linked to it loses its vendor, its **External vendor item** tick, its vendor SKU and its lead time. There is no archive and no undo.

Procurement items that already exist keep the vendor's name.

## Related

- [The procurement list]({{ "/docs/after-acceptance/procurement-list/" | relative_url }})
- [A procurement order]({{ "/docs/after-acceptance/procurement-order/" | relative_url }})
- [Create a procurement order without a quote]({{ "/docs/after-acceptance/procurement-order-without-quote/" | relative_url }})
