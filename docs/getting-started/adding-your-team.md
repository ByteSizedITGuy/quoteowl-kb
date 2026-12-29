---
title: Adding your team
parent: Getting started
nav_order: 11
group: setup
description: Give your colleagues a QuoteOwl role so they can see the plugin and build quotes.
---

# Adding your team

QuoteOwl has its own roles, separate from WordPress roles. A WordPress user with no QuoteOwl role does not see the QuoteOwl menu at all, even if they are a WordPress Administrator. This article gets your colleagues in; the full detail of what each role can do is in [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }}).

## Before you start

- You have the QuoteOwl **Admin** role.
- Each colleague already has a WordPress user account on this site. QuoteOwl does not create WordPress users. Create them under **Users → Add New User** in WordPress first; the lowest WordPress role (Subscriber) is enough.

## The three roles in one minute

| Role | For | In short |
|---|---|---|
| **Rep** | Salespeople | Builds and sends quotes. Sees only their own quotes and no cost or margin figures, unless you switch those on. |
| **Manager** | Sales managers | Everything a Rep can do, plus approving quotes that need approval, and managing bundles and content blocks. |
| **Admin** | Owners and whoever runs QuoteOwl | Everything, including Settings, integrations, procurement and the team itself. |

## Add someone

1. Go to **QuoteOwl → Settings → Team**.
2. Click **Add User**. The **Add Team Member** window opens.

   ![Team tab of Settings with the Team Management table and the Add User button marked]({{ "/assets/images/screenshots/getting-started/adding-your-team/01-team-tab.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
   *Open the Team tab, 1, and click Add User, 2.*
   {: .qo-shot }

3. Choose the **Role**.
4. Under **Search WordPress Users**, type at least three characters of their name or email address and click **Search**. Only users who do not have a QuoteOwl role yet are listed.
5. Click the person in the results (the row reads **Add as Rep**, **Add as Manager** or **Add as Admin**). You see **User added to team**.

![Add Team Member window over the Team tab with the role, search box and Search button numbered]({{ "/assets/images/screenshots/getting-started/adding-your-team/02-add-team-member-window.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*Choose a role, 1, type the person's name, 2, and click Search, 3. Then click the person's row.*
{: .qo-shot }

The person sees **QuoteOwl** in their WordPress menu the next time they load a page.

## Set what they can see

A new Rep or Manager starts with all three permissions switched off. In the team table, tick the ones they should have:

- **View Cost**: see cost, margin and profit figures.
- **View All Quotes**: see quotes created by other people, not only their own.
- **Edit All Quotes**: change quotes created by other people. This needs **View All Quotes** first.

Each tick is saved straight away. An Admin always has all three. A Manager can switch on only the permissions they have themselves.

{: .tip }
A typical setup: Reps with nothing ticked, Managers with **View Cost** and **View All Quotes**, and one or two Admins.

![Team table with the three permission columns and the remove button numbered]({{ "/assets/images/screenshots/getting-started/adding-your-team/03-permissions-and-remove.png" | relative_url }}){: width="2720" height="1546" loading="lazy" }
*Tick what each person can do: see cost, 1, see everyone's quotes, 2, and edit them, 3. The bin, 4, removes their role.*
{: .qo-shot }

## Remove someone

Click the bin button at the end of their row (**Remove role**), then **Confirm**. They lose access to QuoteOwl immediately. Their WordPress account and the quotes they created are not affected.

You cannot remove your own role or change your own row.

## What happens next

- Read [Team, roles and permissions]({{ "/docs/settings/team-and-roles/" | relative_url }}) for exactly what each role can and cannot do.
- Tell your salespeople where to start: [Your first quote, from start to accepted]({{ "/docs/getting-started/first-quote/" | relative_url }}).
