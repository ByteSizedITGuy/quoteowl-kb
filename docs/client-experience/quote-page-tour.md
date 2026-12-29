---
title: A tour of the client quote page
parent: What your client sees
nav_order: 1
group: page
description: Know every part of the page your client opens, on a computer and on a phone, so you can describe it to them.
---

# A tour of the client quote page

The client quote page is a single web page that holds the whole quote: who it is from, what is offered, what it costs and how to accept. The page calls the quote a **proposal**. This tour walks through the page from top to bottom, then covers the side panel and the phone layout.

What appears depends on what you put in the quote. A part that has nothing to show is left out, so a simple quote gives a short page.

![Client quote page with the header, progress rail, item cards and side panel numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/quote-page-tour/01-client-page.png" | relative_url }}){: width="2720" height="2317" loading="lazy" }
*1 is the title and your company, 2 the client, dates and status, 3 the section list, 4 the items, 5 the side panel.*
{: .qo-shot }

## The header

The band across the top shows:

| Part | What the client sees |
|---|---|
| Your logo | Your logo from your branding settings. If you have no logo, a coloured tile with the first three letters of your company name. |
| Quote title | The title you gave the quote, as the main heading. |
| Your company name | Under the title. If you have a logo you can switch this line off in your branding settings. |
| The client's logo | On the right, when you uploaded a logo for this client. |
| The client's company name | On the right. |
| **Issued** | The quote's issue date. |
| **Valid until** | The expiry date, when the quote has one. |
| **Awaiting Review** | A status marker with a small pulsing dot, shown while the quote is open. |

On a quote sold through a reseller, the left side is labelled **Prepared by** and names you and the reseller, and the right side is labelled **Prepared for**.

When the quote has anything the client can change, a strip under the header says: "This proposal has configurable options. Choose your preferred services and quantities below — totals update automatically."

## The progress rail

On a computer a list of the page's parts runs down the left edge. The client clicks a name to jump to that part, and the rail highlights the part they are reading as they scroll.

The rail lists, in order:

- **Overview**
- **Cost Summary**, when the quote has one
- each of your sections, by its title
- **Investment**, the totals
- **Next Steps**, where the client accepts

On a phone or a narrow window the same list becomes a row of buttons that stays at the top of the screen.

## The main column

From top to bottom the client reads:

1. **The Cost Summary**, when you switched it on for the quote. See [How the Cost Summary looks to your client]({{ "/docs/client-experience/cost-summary/" | relative_url }}).
2. **"Attn:"** followed by the contact's name, when the client record has a contact.
3. **Overview content.** Any content blocks you placed in the Overview position, under an **Overview** label.
4. **Your sections.** Each section has an icon, its title and a count such as "4 items", then your description if you wrote one, then its items as cards. Special kinds of section look different:
   - a choose-one group or section: [Choose-one options]({{ "/docs/client-experience/choose-one-options/" | relative_url }})
   - an optional section: [How clients use optional sections]({{ "/docs/client-experience/optional-sections/" | relative_url }})
   - a term pricing section: [Term pricing choices]({{ "/docs/client-experience/term-pricing/" | relative_url }})
   - a project: [Content blocks, ROI figures and project timelines]({{ "/docs/client-experience/content-roi-and-projects/" | relative_url }})
5. **The totals.** See [Live totals, the financial breakdown and savings]({{ "/docs/client-experience/totals-and-savings/" | relative_url }}).
6. **ROI figures**, when you added any.
7. **More content blocks**, in the positions after the items and before the next steps. (Blocks in the position before the items come earlier, directly above your first section.)
8. **Documents**, when you attached files the client may download. See [How clients download attachments]({{ "/docs/client-experience/attachments/" | relative_url }}).
9. **Next Steps.** A summary of the totals, then the controls to accept. See [Confirming selections and the Accept button]({{ "/docs/client-experience/confirming-and-accepting/" | relative_url }}).
10. **Notes**, when you wrote quote notes.
11. **Terms & Conditions**, as a fold-out, when your terms are set to be shown on the page.
12. **The footer**: your company name, email address, phone number and address.

![Client quote page scrolled to Next Steps, with the agreement box and Accept This Proposal marked]({{ "/assets/images/screenshots/client-experience/quote-page-tour/04-next-steps.png" | relative_url }}){: width="2720" height="1700" loading="lazy" }
*The page ends with Next Steps, 1. The client ticks 2, then clicks 3.*
{: .qo-shot }

{: .note }
A quote with no sections is grouped for the client into **One-Time** and **Monthly Recurring** items.

### An item card

Each item is a card. A card shows:

- the item name;
- your description;
- the line total, with **/mo** after it for a monthly item;
- the quantity and unit price, for example "5 × $20.00/mo", when the quantity is more than one;
- a chip that says **Monthly** or **One-Time**.

A card can also carry these markers:

| Marker | Meaning |
|---|---|
| **Optional** | The client can leave the item out. |
| **Adjustable Qty** | The client can change the quantity. |
| A crossed-out price above the total | The price before the discount. |
| **10% off**, **$50.00 off** or **Volume discount** | The item's own discount. |
| **Billed by** and a vendor name | The vendor bills the client directly for this item. It is shown with a price but is not in your totals. |
| **Credit** | The item is a credit and reduces the total. |

![Client quote page with a quantity control, a ticked item, an item marked Optional and not included, the totals and the item count numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/quote-page-tour/03-item-card-markers.png" | relative_url }}){: width="2720" height="1690" loading="lazy" }
*1 changes a quantity, 2 is an optional item that is ticked, 3 is one that is not. The totals, 4, and the item count, 5, follow every change.*
{: .qo-shot }

The client can click an ordinary item card to open a small window with the item's **Quantity**, **Unit Price**, **Discount** and **Line Total**. It closes with the X, a click outside it or the Escape key.

![Item details window open over the client quote page, with quantity, unit price and line total marked]({{ "/assets/images/screenshots/client-experience/quote-page-tour/04-item-details-window.png" | relative_url }}){: width="2720" height="1949" loading="lazy" }
*Click a card to see its quantity, 1, unit price, 2, and line total, 3. The X, 4, closes the window.*
{: .qo-shot }

### Parts in the beta release channel
{% include beta.html since="1.22.56" %}

Two parts of the page described in this section's other articles arrive with version 1.22.56:

- the **Documents** section, for files you attach to a quote;
- an **Acknowledgement required** marker on an item whose statement the client must tick when they accept. See [The acceptance dialog]({{ "/docs/client-experience/acceptance-dialog/" | relative_url }}).

Versions 1.22.56 and 1.22.57 also change how selected options, optional sections and the Accept button look. Each of the articles on those parts says what differs.

## The side panel

On a computer a panel on the right stays in view while the client scrolls. It holds:

- **Proposal #** and the quote number;
- "Custom configuration active", when the quote has choices;
- **Monthly Recurring** and **One-Time** totals;
- **Project Total**, when the quote has a project priced separately;
- **Discount Savings**, when there are discounts the client is shown;
- the headline figure, labelled **First Month Total** when the quote has monthly charges and **Total** when it does not;
- **Estimated vendor cost**, when the quote has vendor-billed items;
- a **Financials breakdown** button;
- the agreement checkbox and the **Accept Proposal** button;
- your company name, email address and phone number;
- a count such as "6 of 8 items".

Every figure in the panel changes at once when the client changes a choice.

![Financials breakdown window open over the client quote page, with the monthly, one-time and first month totals marked]({{ "/assets/images/screenshots/client-experience/quote-page-tour/05-financials-breakdown.png" | relative_url }}){: width="2720" height="1949" loading="lazy" }
*Financials breakdown, 1, opens this window: the monthly total, 2, the one-time total, 3, and what is due in the first month, 4.*
{: .qo-shot }

## On a phone

On a phone or a narrow window the rail and the side panel are not shown. Instead:

- the row of section buttons stays at the top;
- item cards are full width;
- a bar stays at the bottom of the screen with the headline figure, a **View Summary** button and an **Accept Proposal** button.

![Client quote page at phone width with section buttons at the top and a bottom bar]({{ "/assets/images/screenshots/client-experience/quote-page-tour/06-on-a-phone.png" | relative_url }}){: width="2720" height="2250" loading="lazy" }
*On a phone, the section buttons, 1, sit at the top, and the total and Accept Proposal, 2, at the bottom.*
{: .qo-shot }

**View Summary** slides up a panel titled **Investment Summary** with the totals rows of the side panel: **One-Time**, **Monthly Recurring**, **Discount Savings**, the headline figure, **Estimated vendor cost** and the item count. It has no **Project Total** row and no **Financials breakdown** button. The client closes it with the X.

![Investment Summary panel open over the quote page on a phone]({{ "/assets/images/screenshots/client-experience/quote-page-tour/06-phone-investment-summary.png" | relative_url }}){: width="485" height="992" loading="lazy" }
*View Summary opens the totals.*
{: .qo-shot }

## Related

- [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }})
- [Light and dark mode]({{ "/docs/client-experience/light-and-dark-mode/" | relative_url }})
- [Accessibility and device support]({{ "/docs/client-experience/accessibility-and-devices/" | relative_url }})
- [Previewing what your client will see]({{ "/docs/client-experience/previewing/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
