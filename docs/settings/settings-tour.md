---
title: A tour of the Settings screen
parent: Settings and administration
nav_order: 1
group: start
description: Find any QuoteOwl setting, tab by tab and card by card.
---

# A tour of the Settings screen

Everything you configure for the whole site is on one screen: **QuoteOwl → Settings**. This article lists what is on each tab, in the order you see it, and points to the article that explains each part.

## Before you start

The **Settings** menu item is shown to users with the QuoteOwl **Admin** role.

## How the screen works

- The tabs across the top are **General**, **Integrations**, **Quotes**, **Team** and **System**.
- Each tab is a stack of cards. Every card has its own save button and saves only itself. There is no "save all".
- A setting described as a default for new quotes does not change quotes that already exist.

{: .tip }
Before a round of changes, take a [settings snapshot]({{ "/docs/settings/settings-snapshots/" | relative_url }}) on the **System** tab. You can restore it if you change your mind.

![QuoteOwl Settings on the General tab with the Settings menu item, the five tabs and one card's Save button numbered]({{ "/assets/images/screenshots/settings/settings-tour/01-general-tab.png" | relative_url }}){: width="2720" height="2369" loading="lazy" }
*Open Settings, 1. It has five tabs, 2. Each card saves with its own button, such as 3.*
{: .qo-shot }

## General

| Card | What it is for | Read more |
|---|---|---|
| **License** | Your license key and its status. | [Entering your license key]({{ "/docs/getting-started/license-key/" | relative_url }}) |
| **MSP Branding** | Company name, logos, accent colour and contact details. | [Branding]({{ "/docs/getting-started/branding/" | relative_url }}) |
| **Client page theme** | Whether clients first see your pages in light or dark. | [Client page theme]({{ "/docs/settings/client-page-theme/" | relative_url }}) |
| **Getting Started** | Shows or hides the Getting Started banner. | [The Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}) |

## Integrations

These connect QuoteOwl to other systems. They are explained in detail under [Integrations]({{ "/docs/integrations/" | relative_url }}).

| Card | What it is for |
|---|---|
| **Syncro Connection** | Your Syncro subdomain and API key. See [Connecting Syncro and the first sync]({{ "/docs/getting-started/connecting-syncro/" | relative_url }}). |
| **Customer & Product Sync** | When customers and products were last pulled from Syncro, and a button to sync now. |
| **Syncro Automation** | What QuoteOwl sends to Syncro automatically when a quote is accepted. |
| **Default Syncro Item** | The Syncro product that hand-typed quote lines are billed against. |
| **Circuit Breaker Status** | Whether calls to Syncro are paused after repeated failures. See [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }}). |
| **Re-check paid invoices** | Re-reads the payment status of invoices QuoteOwl marked as paid. |
| **Nightly Invoice Poll** | How far back the nightly check of invoice payments looks. |
| **Danger zone: Revert catalog pricing to Syncro** | Replaces every product's cost and price with Syncro's figures. See [Repairing catalog pricing]({{ "/docs/settings/repairing-catalog-pricing/" | relative_url }}). |
| **ZohoSign E-Signature** | Collect e-signatures on accepted quotes. |
| **Webhooks** | Notify another system when a quote is accepted. |
| **Default client payment link (optional)** | A payment link and button text put on each new order tracker. |

![Settings on the Integrations tab with the Syncro Connection and Customer & Product Sync cards numbered]({{ "/assets/images/screenshots/settings/settings-tour/02-integrations-tab.png" | relative_url }}){: width="2720" height="2067" loading="lazy" }
*The Integrations tab, 1, starts with the Syncro connection, 2. Next is Customer & Product Sync, 3, then the other cards.*
{: .qo-shot }

## Quotes

Defaults and rules for quotes and for what the client sees.

| Card | What it is for | Read more |
|---|---|---|
| **Confirmation Page** | The page a client sees straight after accepting. | [The confirmation page]({{ "/docs/settings/confirmation-page/" | relative_url }}) |
| **Quote Validity** | How many days a new quote stays open. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Totals Shown to the Client** | One combined total, or split into due at signing and monthly. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Discount Savings Shown to the Client** | One savings line or two. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Item Cards on the Client Page** | Two cards per row or one. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Cost Summary categories** | The categories a quote's cost is broken down into. | [Cost Summary categories and defaults]({{ "/docs/settings/cost-summary-settings/" | relative_url }}) |
| **Cost Summary defaults for new quotes** | Whether amounts and percentages show beside each category. | [Cost Summary categories and defaults]({{ "/docs/settings/cost-summary-settings/" | relative_url }}) |
| **Note Under Totals** | A default note shown under the totals. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Acceptance Notifications** | Who else is emailed when a quote is accepted. | [Notifications and the test email]({{ "/docs/settings/notifications/" | relative_url }}) |
| **Test email** | Sends you a test message. | [Notifications and the test email]({{ "/docs/settings/notifications/" | relative_url }}) |
| **Terms & Conditions** | The terms a client agrees to when accepting. | [Terms and conditions]({{ "/docs/settings/terms-and-conditions/" | relative_url }}) |
| **Acceptance Form Fields** | Extra fields the client fills in when accepting. | [Acceptance form fields]({{ "/docs/settings/acceptance-form-fields/" | relative_url }}) |
| **Follow-Up Nudges** | Automatic reminder emails. | [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}) |
| **Follow-Up History** | Every reminder attempted, and a button to run reminders now. | [Follow-up reminder settings]({{ "/docs/settings/follow-up-reminders/" | relative_url }}) |
| **Security Defaults** | The default limit on how many times a quote can be opened. | [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}) |
| **Pricing Governance** | Margin floors, discount limits and the approval threshold. | [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }}) |

![Settings on the Quotes tab with its first three cards numbered]({{ "/assets/images/screenshots/settings/settings-tour/03-quotes-tab.png" | relative_url }}){: width="2720" height="2735" loading="lazy" }
*The Quotes tab, 1, starts with the Confirmation Page, 2, Quote Validity, 3, and Totals Shown to the Client, 4. Scroll down for the rest.*
{: .qo-shot }

### Quote Attachments

{% include beta.html since="1.22.56" %}

On the beta channel the **Quotes** tab also has a **Quote Attachments** card, below **Item Cards on the Client Page**. It sets how large the files attached to a quote may be. See [Quote defaults]({{ "/docs/settings/quote-defaults/" | relative_url }}).

## Team

| Card | What it is for | Read more |
|---|---|---|
| **Team Management** | Who has a QuoteOwl role, and what each person may see and edit. | [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }}) |

![Settings on the Team tab with the Team Management table of sample users marked]({{ "/assets/images/screenshots/settings/settings-tour/04-team-tab.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*The Team tab, 1, lists who can use QuoteOwl, 2, with their role and permissions.*
{: .qo-shot }

## System

| Card | What it is for | Read more |
|---|---|---|
| **Updates** | Your release channel and the **Check Now** button. | [Updating QuoteOwl and release channels]({{ "/docs/getting-started/updating-quoteowl/" | relative_url }}) |
| **Settings Snapshots** | Save and restore your configuration. | [Settings snapshots]({{ "/docs/settings/settings-snapshots/" | relative_url }}) |

![Settings Snapshots card on the System tab with the take, restore and delete buttons numbered]({{ "/assets/images/screenshots/settings/settings-tour/05-system-tab.png" | relative_url }}){: width="2720" height="1619" loading="lazy" }
*The System tab, 1, has updates and settings snapshots. 2 takes a snapshot, 3 brings one back and 4 deletes it.*
{: .qo-shot }

## Settings that are not on this screen

Some things are managed on their own pages in the QuoteOwl sidebar:

| Page | What you manage there | Read more |
|---|---|---|
| **Products** | Cost, price, billing type and other details of catalog items. | [Products and the catalog]({{ "/docs/settings/products-and-catalog/" | relative_url }}) |
| **Clients** | Client logos, quote history and reseller settings. | [Clients]({{ "/docs/settings/clients/" | relative_url }}) |
| **Templates**, **Bundles** | Reusable quotes and groups of products. | [Templates and bundles]({{ "/docs/settings/templates-and-bundles/" | relative_url }}) |
| **Content Blocks** | Reusable written content. | [The content block library]({{ "/docs/settings/content-block-library/" | relative_url }}) |
| **Vendors**, **Procurement** | Suppliers and orders after acceptance. | [After a quote is accepted]({{ "/docs/after-acceptance/" | relative_url }}) |
| **Syncro Push Log** | What was sent to Syncro, and what failed. | [Integrations]({{ "/docs/integrations/" | relative_url }}) |
| **FAQ & Setup** | The Getting Started checklist and the in-product FAQ. | [The Getting Started checklist]({{ "/docs/getting-started/getting-started-checklist/" | relative_url }}) |

Some settings belong to one quote and are set in the quote builder, not here: its expiry date, viewer password, view limit, follow-up reminders, order tracker switch and display choices. See [Building and sending quotes]({{ "/docs/quotes/" | relative_url }}).

![QuoteOwl Dashboard with Quotes, Clients, Products, Procurement and Syncro Push Log numbered in the left menu]({{ "/assets/images/screenshots/settings/settings-tour/06-sidebar-pages.png" | relative_url }}){: width="2720" height="2417" loading="lazy" }
*These pages have their own place in the left menu instead of a tab in Settings, such as Clients, 2, Products, 3, Procurement, 4, and Syncro Push Log, 5. 1 is Quotes.*
{: .qo-shot }
