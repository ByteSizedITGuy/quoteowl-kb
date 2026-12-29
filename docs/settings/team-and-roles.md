---
title: Team, roles and permissions
parent: Settings and administration
nav_order: 2
group: start
description: Understand what Admins, Managers and Reps can do, set per-user permissions for cost and other people's quotes, and manage your team list.
---

# Team, roles and permissions

QuoteOwl decides who can do what with its own three roles and three per-user permissions. They are separate from WordPress roles: being a WordPress Administrator does not, by itself, give anyone access to QuoteOwl.

Use this article when you add or remove a colleague, when someone cannot see something they expect to see, or when you want to limit who can see your costs.

## Before you start

- You have the QuoteOwl **Admin** role.
- The person already has a WordPress user account on this site.

## The three roles

| | **Rep** | **Manager** | **Admin** |
|---|---|---|---|
| Build, finalize and send quotes | Yes | Yes | Yes |
| Clients page and Products page (view) | Yes | Yes | Yes |
| Add a client (**New client**), and bring one customer or product in from Syncro while quoting | Yes | Yes | Yes |
| Create and edit templates | Yes | Yes | Yes |
| Use bundles and content blocks in a quote | Yes | Yes | Yes |
| Approve quotes that need approval (**Approvals**) | No | Yes | Yes |
| Create and edit bundles (**Bundles**) | No | Yes | Yes |
| Create and edit content blocks (**Content Blocks**) | No | Yes | Yes |
| Lock a content block, or edit a locked one | No | No | Yes |
| Dashboard sales figures | No | Yes | Yes |
| **Procurement** and **Vendors** | No | No | Yes |
| Edit products; run a Syncro sync | No | No | Yes |
| Upload client logos; reseller settings | No | No | Yes |
| **Settings**, integrations, **Syncro Push Log** | No | No | Yes |
| Bug report (**Help** menu) | No | No | Yes |
| The Getting Started checklist and banner | No | No | Yes |
| See cost and margin | Per user | Per user | Always |
| See other people's quotes | Per user | Per user | Always |
| Edit other people's quotes | Per user | Per user | Always |

A user sees only the sidebar items their role allows. Items they cannot use are not shown at all.

{: .note }
The **Dashboard** is shown to every role, but some of its panels read information only an Admin may see. A Manager or Rep sees **Health check failed** in place of the System Health row and an error in place of the procurement panel, and a Rep also sees an error in place of the sales figures. That is expected for those roles and does not mean something is broken.

### Pushing to Syncro
{% include beta.html since="1.22.58" %}

Anyone who can edit an accepted quote can push it to Syncro by hand. From version 1.22.58 only an Admin can push a quote that is already in Syncro, or may be. **Retry** is for Admins only. See [Push an accepted quote to Syncro]({{ "/docs/after-acceptance/push-to-syncro/" | relative_url }}).

## The three per-user permissions

These are the tick boxes in the team table. They apply to Reps and Managers. An Admin always has all three, and they cannot be switched off. A Manager can switch on only the permissions they have themselves.

![Team Management table with the role list, the three permission tick boxes and the remove button numbered]({{ "/assets/images/screenshots/settings/team-and-roles/01-team-table.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*1 sets a person's role. 2, 3 and 4 set what they can see and edit. 5 removes the role. Admins always have all three permissions.*
{: .qo-shot }

### View Cost

Without it, the person sees prices but not what things cost you. Cost, margin and profit are left out everywhere: on the Products page, in the quote builder, in templates and in the totals bar. The figures are withheld from that person entirely, not just hidden on the screen.

A person without **View Cost** can still build quotes normally. QuoteOwl fills in the cost of each catalog line from the catalog, so margins and approval checks still work behind the scenes.

### View All Quotes

Without it, the person sees only quotes they created. Other people's quotes do not appear in their lists, and opening one by its address shows "not found".

A Manager with this permission sees dashboard figures for every quote; without it, the figures cover their own quotes only.

### Edit All Quotes

Lets the person change quotes created by someone else. It needs **View All Quotes**: the box cannot be ticked without it, and clearing **View All Quotes** clears this one too.

A person with **View All Quotes** but not **Edit All Quotes** can open a colleague's quote and read it, but cannot save changes to it.

{: .note }
When a quote is revised, the new version still belongs to the person who created the original. A copy made with **Clone Quote** belongs to the person who cloned it.

## Add a team member

1. Go to **QuoteOwl → Settings → Team**.
2. Click **Add User**.

   ![Settings on the Team tab with the Add User button marked]({{ "/assets/images/screenshots/settings/team-and-roles/02-add-user-button.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
   *Open the Team tab, 1, and click Add User, 2.*
   {: .qo-shot }

3. In **Add Team Member**, choose the **Role**.
4. Type at least three characters of the person's name or email in **Search WordPress Users** and click **Search**. Users who already have a QuoteOwl role are not listed.
5. Click the person in the results. You see **User added to team**.

![Add Team Member window over the Team tab with the role, search box and Search button numbered]({{ "/assets/images/screenshots/settings/team-and-roles/03-add-team-member-window.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*Choose a role, 1, type the person's name, 2, and click Search, 3. Then click their name in the results.*
{: .qo-shot }

A new Rep or Manager starts with all three permissions off.

## Change a role or a permission

In the team table:

- choose a different role in the **Role** column;
- tick or clear **View Cost**, **View All Quotes** and **Edit All Quotes**.

Each change saves immediately and shows **Member updated**. It takes effect the next time the person loads a QuoteOwl page.

## Remove a team member

1. Click the bin button at the end of the person's row (**Remove role**).
2. Click **Confirm**. You see **Member removed**.

The person no longer sees QuoteOwl. Their WordPress account stays, and so do the quotes they created. An Admin, or anyone with **View All Quotes**, can still open those quotes.

Deleting a user in WordPress also removes their QuoteOwl role.

## Rules QuoteOwl enforces

- You cannot change or remove your own role. Ask another Admin.
- An Admin can manage everyone else on the team.
- Team changes are made by an Admin. The **Settings** menu item, where the team is managed, is shown only to Admins, and only an Admin can search for WordPress users to add.

## If nobody is an Admin

If the site has no QuoteOwl Admin at all, a WordPress Administrator with no QuoteOwl role sees a WordPress notice, **QuoteOwl: No administrator is assigned.**, with a **Claim Admin Role** button.

{: .tip }
Keep at least two Admins, so that one person leaving or losing their account does not lock you out of Settings.

## Good practice

- Give **Admin** to as few people as you can. An Admin can change integrations, see every cost and remove other users.
- Leave **View Cost** off for anyone who shares their screen with clients.
- Leave **Edit All Quotes** off unless the person really needs to change colleagues' quotes.
- Protect WordPress accounts that have a QuoteOwl role with strong passwords and two-step sign-in. A QuoteOwl role is only as safe as the WordPress account behind it.

## Related

- [Adding your team]({{ "/docs/getting-started/adding-your-team/" | relative_url }})
- [Pricing governance]({{ "/docs/settings/pricing-governance/" | relative_url }})
- [A tour of the Settings screen]({{ "/docs/settings/settings-tour/" | relative_url }})
