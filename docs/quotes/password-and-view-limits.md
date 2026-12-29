---
title: Password protection and view limits
parent: Building and sending quotes
nav_order: 29
group: send
description: Protect a quote with a password, or limit how many times its link can be opened.
---

# Password protection and view limits

The client link opens a quote without a login, which is convenient but means anyone holding the link can read it. For a sensitive quote you can add a password, a limit on the number of views, or both.

Both are set in the **Security** part of **Quote Settings & Enhancements**, while the quote is a **Draft**. After the quote is finalized they are fixed; revise the quote to change them.

## Password protect a quote

1. In **Security**, tick **Password protect this quote**.
2. Type a password of at least 4 characters, or click **Generate Random** to have one made for you.
3. Save the quote.

   ![Security section of a draft quote with a view limit of 5 and password protection ticked]({{ "/assets/images/screenshots/quotes/password-and-view-limits/01-security-panel.png" | relative_url }}){: width="2720" height="2005" loading="lazy" }
   *1 sets the view limit, 2 removes it, 3 turns the password on, 4 is where you type one, 5 makes one for you, 6 saves.*
   {: .qo-shot }

4. Give the password to the client separately from the link: by phone or text message, not in the same email.

To change the password on a draft, type a new one. Leaving the box blank keeps the current password.

![Page titled This proposal is password-protected with an empty password box]({{ "/assets/images/screenshots/quotes/password-and-view-limits/02-client-password-prompt.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
*The client must enter the password before anything is shown.*
{: .qo-shot }

### What the client sees

Opening the link shows a page headed "This proposal is password-protected" that asks for the password provided by your company. After the correct password, the quote opens. A wrong password shows "Incorrect password. Please try again." After several wrong attempts the page asks them to wait a moment before trying again.

The password also applies to the review link.

{: .note }
QuoteOwl does not show you the password again after you save it. Note it down when you set it. On the **Quotes** list, a padlock beside the title marks a password-protected quote.

## Limit the number of views

1. In **Security**, find **View Limit**.
2. Untick **Unlimited** and type a number from 1 to 9999.
3. Save the quote.

Each time the client link is opened counts as one view. When the limit is reached, the link stops showing the quote.

![Quotes list with a padlock and a 0/5 views badge under the title of one quote]({{ "/assets/images/screenshots/quotes/password-and-view-limits/03-list-padlock-and-views.png" | relative_url }}){: width="2720" height="1799" loading="lazy" }
*1 means the quote has a password, 2 shows views used out of the limit.*
{: .qo-shot }

### What the client sees

Past the limit, the link shows a page headed "Proposal Unavailable": "This proposal is no longer available for viewing. Please contact (your company) if you need access."

### What does not count

- Your own **Preview**.
- Opening the client link while you are signed in to WordPress as a QuoteOwl user.
- Opens of the **review link**.
- Views you have untracked in the quote's activity. See [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }}).

On the **Quotes** list, an eye badge such as **3/5** shows views used against the limit.

{: .warning }
A client who opens the quote on their phone, then their laptop, then shows a colleague has used three views. Set the limit with room to spare, or a genuine buyer will be locked out. If that happens, revise the quote with a higher limit and send the new version.

### After the quote is accepted
{% include beta.html since="1.22.58" %}

From version 1.22.58 the view limit applies only until the quote is accepted. After that the client can open the accepted page, and download its files, as often as they like: it is their record of what was agreed. A password still applies after acceptance.

Opens are still counted, so the eye badge on an accepted quote can show more views than the limit, such as **7/5**. That is normal, and the client is not locked out.

In earlier versions, including the stable release, the limit keeps counting after acceptance. A client who uses it up can no longer open the quote they accepted. Allow for that when you choose a number.

## If a client is asked to reload the page

On a quote with a password or a view limit, the client may see a message asking them to reload the page when they confirm, accept or sign. This happens when the page has been open for more than seven days, when you changed the password meanwhile, or when it was open while you updated QuoteOwl. They reload the page, enter the password if there is one, and carry on.

If the quote has a view limit, the reload counts as one view.

## The default view limit

An administrator can set a **Default View Limit** for new quotes under **Settings**. A quote starts with that limit and you can change it on the draft. See [Settings and administration]({{ "/docs/settings/" | relative_url }}).

## Revisions keep the protection

When you revise a quote, the new version starts with the same password and view limit, and you can change them on the draft.

## Other ways a link stops working

- The quote **expires**. See [Expiry]({{ "/docs/quotes/expiry/" | relative_url }}).
- You **archive** the quote. See [Archive and restore quotes]({{ "/docs/quotes/archive-and-restore/" | relative_url }}).
- You send a **later version**. See [Revise a quote]({{ "/docs/quotes/revise-a-quote/" | relative_url }}).

## Related

- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }})
