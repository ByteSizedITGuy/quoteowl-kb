---
title: "Permission problems: I cannot see cost, a colleague's quote, or a menu"
parent: Troubleshooting and FAQ
nav_order: 10
group: quoting
description: Find out which QuoteOwl role or permission controls what you can see, and how an Admin changes it.
---

# Permission problems: I cannot see cost, a colleague's quote, or a menu

## What you see

- There is no **QuoteOwl** menu in WordPress.
- Menu items a colleague has are missing for you.
- You see no cost or margin on products or quotes.
- You cannot find a colleague's quote, or opening its link says "Quote not found."
- Saving a quote says "You do not have permission to edit this quote."
- Parts of the Dashboard say they failed to load.

## How permissions work

QuoteOwl has its own three roles, separate from WordPress roles. Each user also has three permissions on top of the role.

| Role | Can do |
|---|---|
| **Admin** | Everything: settings, team, all quotes, cost, approvals, procurement, integrations. |
| **Manager** | Create quotes, approve quotes, see the Dashboard figures, manage bundles and content blocks. No settings and no procurement. |
| **Rep** | Create and manage their own quotes, and use clients, products and templates. |

| Permission | What it adds |
|---|---|
| **View Cost** | Shows cost and margin figures. |
| **View All Quotes** | Shows every user's quotes, not only your own. |
| **Edit All Quotes** | Lets you change other users' quotes. It needs **View All Quotes**. |

An Admin always has all three. A newly added Manager or Rep starts with all three off.

## What to do

All changes are made by a QuoteOwl Admin under **Settings → Team**.

![Team tab in Settings with the Add User button, the three permission columns and the remove button numbered]({{ "/assets/images/screenshots/troubleshooting/permission-problems/01-team-tab.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*On the Team tab, 1, 2 adds a person, 3, 4 and 5 set what each person can see and edit, and 6 removes their role.*
{: .qo-shot }

### There is no QuoteOwl menu

Your WordPress user has no QuoteOwl role. Being a WordPress Administrator does not give you one.

1. A QuoteOwl Admin opens **Settings → Team** and clicks **Add User**.
2. They choose the **Role**, search for you by name or email, and click your name.

**If nobody is a QuoteOwl Admin yet,** any WordPress Administrator sees the notice "QuoteOwl: No administrator is assigned." with a **Claim Admin Role** button. Click it to become the QuoteOwl Admin. The person who first activates the plugin normally becomes Admin automatically.

### A menu item is missing

| Menu item | Who sees it |
|---|---|
| **Dashboard**, **FAQ & Setup** | Everyone with a role |
| **Quotes**, **Clients**, **Products**, **Templates** | Admin, Manager, Rep |
| **Approvals**, **Bundles**, **Content Blocks** | Admin, Manager |
| **Procurement**, **Vendors**, **Syncro Push Log**, **Settings** | Admin |

The **Help** button for bug reports is also for Admins only. To get an item you do not see, ask an Admin to change your role.

### "Only an Admin can push it anyway."
{% include beta.html since="1.22.58" %}

You tried to push a quote to Syncro that is already there, or may be. Another push could bill the client twice, so from version 1.22.58 only an Admin can do it. If part of the quote is missing in Syncro, ask an Admin to use **Retry** on that part. See [Push status, failures and Retry]({{ "/docs/after-acceptance/syncro-push-status-and-retry/" | relative_url }}).

### "I cannot see cost"

Without **View Cost**, cost and margin are left out completely. Nothing is greyed out or shown as zero:

- The **Products** list has no **Cost** and **Margin** columns, and the product editor has no **Cost** field.
- Quote lines show no cost or margin.
- The bar at the bottom of the quote builder shows **Total**, **MRR** and **NRR**, but no **Margin**, **Cost** or profit.
- When a quote needs approval, the dialog says "The margin is below your margin floor." without the percentages.
- The **Export JSON** file leaves out costs and margins.

**To fix:** an Admin ticks **View Cost** for you under **Settings → Team**.

{: .note }
You can price quotes correctly without seeing cost. When you add a catalog product to a quote, QuoteOwl records its cost for you behind the scenes, so margins and approval rules still work for the people who can see them.

On a reseller quote, the reseller's price on each line is a selling price, not your cost. It is shown to everyone who can open the quote.

### "I cannot see a colleague's quote"

Without **View All Quotes**, your Quotes list contains only quotes you created. If you open a link to someone else's quote, QuoteOwl answers "Quote not found."

**To fix:** an Admin ticks **View All Quotes** for you. The Quotes list then gains a **Created By** column.

The Dashboard figures follow the same rule: without **View All Quotes** they count only your own quotes. See [Dashboard figures: what each number means]({{ "/docs/troubleshooting/dashboard-figures/" | relative_url }}).

### "I can open a colleague's quote but not change it"

You have **View All Quotes** but not **Edit All Quotes**. Saving shows "You do not have permission to edit this quote." Archiving shows "You do not have permission to archive these quotes."

**To fix:** an Admin ticks **Edit All Quotes** for you. The box cannot be ticked until **View All Quotes** is ticked.

If the message is instead that the quote "has been finalized and sealed", permissions are not the cause. See [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }}).

### Parts of the Dashboard fail to load

The **System Health** row, the sync box, the procurement box and the first-quote timer are for Admins. A Manager or Rep can see "Health check failed" or a similar message in their place. The six figure tiles are for Admins and Managers. This is a permissions effect, not a fault. See [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }}).

### "I cannot finalize a quote that needs approval"

Only the person who created the quote, or someone who can approve quotes (Admin or Manager), can submit it for approval. See [Finalize asks for approval or is refused]({{ "/docs/troubleshooting/finalize-asks-for-approval/" | relative_url }}).

### "I cannot upload a client's logo" or "I cannot run a sync"

Uploading a client logo and running a full sync with Syncro are Admin actions. A Rep who is missing a single customer or product can still import it from Syncro while building a quote. See [Products or customers are missing or out of date after a sync]({{ "/docs/troubleshooting/products-or-customers-missing-after-sync/" | relative_url }}).

### Syncro refuses something

This is a permission in Syncro, not in QuoteOwl. If a message says "The token is wrong or expired, or it does not have the permission for this", an Admin must check the token in Syncro under **Admin > API > API Tokens**. The permissions QuoteOwl needs are listed in [What QuoteOwl does with Syncro]({{ "/docs/integrations/syncro-overview/" | relative_url }}).

## For Admins: changing someone's access

1. Go to **Settings → Team**.
2. To add someone, click **Add User**, choose the role, search (at least three letters) and click the person.
3. To change a permission, tick or untick **View Cost**, **View All Quotes** or **Edit All Quotes** on their row.
4. To take away access, click **Remove role** on their row and confirm.

You cannot change or remove your own role. Messages you may meet: "You cannot modify a user at or above your role level." and "User already has a QuoteOwl role."

## Related

- [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }})
- [The Dashboard: widgets and health indicators]({{ "/docs/troubleshooting/dashboard/" | relative_url }})
- [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }})
- [Settings and administration]({{ "/docs/settings/" | relative_url }})
