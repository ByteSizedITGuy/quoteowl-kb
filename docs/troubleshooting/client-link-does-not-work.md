---
title: The client says the link does not work
parent: Troubleshooting and FAQ
nav_order: 4
group: client
description: Match what your client sees when they open a quote link to its cause, and get them a working link.
---

# The client says the link does not work

## What you see

Your client opens the quote link and gets something other than the quote: a "Proposal Unavailable" page, a password prompt, or your website's own "Page Not Found".

![Client page that says Proposal Unavailable]({{ "/assets/images/screenshots/troubleshooting/client-link-does-not-work/01-proposal-unavailable.png" | relative_url }}){: width="2720" height="1287" loading="lazy" }
*This is what a client sees when the quote is archived or the link is incomplete.*
{: .qo-shot }

## Start here

Ask the client what the page says, then find the quote on your **Quotes** list (check the **Archived** tab too) and look at its status. The table points you to the right section.

| The client sees | Look for | Section |
|---|---|---|
| "This proposal has expired." | Status **Expired**, or an **Expires** date in the past | [Expired](#the-quote-has-expired) |
| "This proposal has been replaced by a later version and is no longer available." (beta channel only) | A newer version of the same quote that has been set to **Expired** | [Replaced](#a-newer-version-replaced-it) |
| "This proposal is no longer available. Please contact … for assistance." | The quote is on the **Archived** tab, or the link was copied incompletely | [Archived or incomplete link](#the-quote-is-archived-or-the-link-is-incomplete) |
| "This proposal is no longer available for viewing." | A **View Limit** on the quote that has been used up | [View limit](#the-view-limit-is-used-up) |
| "This proposal is password-protected" | A password on the quote | [Password](#the-client-cannot-get-past-the-password) |
| Your website's own "Page Not Found", in your site's design | Nothing wrong with the quote | [Site setup](#your-website-shows-its-own-page-not-found) |
| A different quote than they expected | A newer version | [Replaced](#a-newer-version-replaced-it) |

Each of QuoteOwl's own pages shows your company name and contact email so the client can reach you.

## The quote has expired

**Why:** the quote's **Expires** date has passed, or someone used **Expire** on the Quotes list. A quote is valid through the end of its expiry day. After that the client sees a notice with no prices and cannot accept. An accepted quote is not affected: its page stays as the record of the deal.

**What to do:**

1. On the Quotes list, use **Revise quote — creates a new version** on the row. (For a quote that is still **Sent** or **Viewed**, **Revise Quote** in the builder does the same.)
2. Check the prices, and check the **Expires** date on the new draft.
3. Click **Finalize & Generate Link** and send the new link.

The expiry date of a finalized quote cannot be changed, and an **Expired** status cannot be undone. Revising is the way forward.

If the date has passed but the client has told you they want to go ahead at the quoted prices, a Manager or Admin can record that with **Mark as accepted…** and tick **Accept this expired quote (manager override)**. This is not possible once the quote's status has been set to **Expired**.

To give future quotes more time, change **Valid for (days)** under **Settings → Quotes → Quote Validity**. Set it to 0 if your quotes never expire. The change applies to new quotes only.

## A newer version replaced it

**Why:** you revised the quote and sent the new version. From then on the old link takes the client straight to the newest version, so a client who opens an old email sees the current offer. This is intended.

**What to do:** nothing, if the newest version is the one you want them to see. Tell the client the quote was updated.

If the newer version's **Expires** date has passed, the old link still leads to it, and the client sees the expiry notice.

### When someone used Expire on the newer version

Once a later version has been sent, earlier versions stay closed. If someone has since used **Expire** on the later version, the earlier link shows "This proposal has been replaced by a later version and is no longer available." with no prices. Revise the latest version and send the new one.

## The quote is archived, or the link is incomplete

**Why:** an archived quote is withdrawn, and its link shows the "no longer available" page. This applies to accepted quotes too. The same page appears when a link has been cut short or altered, for example by an email program that wrapped it.

**What to do:**

1. On the Quotes list, open the **Archived** tab.
2. If the quote is there, click **Restore**. The same link works again.
3. If it is not archived, open the quote, click **View Link / Send Email**, click **Copy** under **Client link**, and send the client a fresh copy of the full link.

## The view limit is used up

**Why:** the quote has a **View Limit** and the client link has been opened that many times. On the Quotes list, the eye badge shows how many views are used.

**What to do:**

- Open the quote's **Activity** panel. If some of the views were not the client's, click **Untrack** on them. An untracked view no longer counts.
- Otherwise click **Revise Quote**. On the new draft, open the **Security** card and raise the **View Limit** or tick **Unlimited**. Finalize and send the new link.

The view limit cannot be changed on a quote that is already finalized. To stop this happening, set **Default View Limit** under **Settings → Quotes → Security Defaults** to **Unlimited** or a higher number.

{: .tip }
Your own checks do not use up views. Opening the client link while you are signed in to QuoteOwl is recorded as a staff view, and **Preview** and the review link are never counted.

### The quote is already accepted
{% include beta.html since="1.22.58" %}

From version 1.22.58 a view limit does not apply to an accepted quote, so it cannot be the reason the link does not open. The eye badge may show more views than the limit, such as **7/5**; that is only a count. On the stable release a used-up limit also closes an accepted quote.

## The client cannot get past the password

**Why:** the quote has **Password protect this quote** ticked. The client sees "Enter the password provided by" followed by your company name. A wrong password shows "Incorrect password. Please try again." After several wrong attempts the page pauses for a while and shows "Too many attempts. Please wait a moment and try again."

**What to do:**

- Send the client the password again. Check for extra spaces and for capital letters.
- If they were locked out, ask them to wait a little and try again.
- If nobody remembers the password: it cannot be read back or changed on a finalized quote. Click **Revise Quote**, set a new password in the **Security** card of the draft (or untick the box), finalize, and send the new link.

## Your website shows its own "Page Not Found"

**Why:** the request never reached QuoteOwl. This is a website setup problem, not a problem with the quote, and it usually affects every quote link at once.

**What to do,** in this order:

1. In WordPress, go to **Settings → Permalinks** and click **Save Changes** without changing anything. This refreshes the site's link rules and is the most common fix.
2. On the same screen, make sure the permalink structure is not **Plain**. Post name is recommended.
3. If you use a caching plugin, a content delivery network or server-level caching, clear the cache. Then exclude QuoteOwl's client pages from caching: every address on your site that begins with `/quote/` or `/order-tracker/`. A cache may be serving a stored "not found" page.
4. Make sure your site has a working SSL certificate. Client pages open only over https.
5. Ask your host to confirm that WordPress's standard rewrite rules are in place on the web server.

## The page opens but looks broken

Some optimisation plugins and services rewrite every page on a site, including the client's quote page. If the page has broken styling or content that is not yours:

1. Exclude addresses beginning with `/quote/` from the optimisation plugin.
2. If you use a content delivery network, switch off its script-rewriting, minifying and email-hiding features for those addresses.
3. To confirm the cause, switch the optimisation plugin off briefly and reload the page.

## Check a link yourself without affecting tracking

- **Preview** in the builder shows the client's page for a draft or a sent quote.
- In **View Link / Send Email**, click **Create review link**. The review link opens the finalized quote without marking it viewed. It shows the same notices as the client link for an archived or expired quote, and it asks for the password too.

## Related

- [Expiry]({{ "/docs/quotes/expiry/" | relative_url }})
- [Password protection and view limits]({{ "/docs/quotes/password-and-view-limits/" | relative_url }})
- [Caching, CDN and security plugins]({{ "/docs/getting-started/caching-and-security-plugins/" | relative_url }})
- [The client cannot click Accept]({{ "/docs/troubleshooting/client-cannot-accept/" | relative_url }})
- [The client did not receive the quote email]({{ "/docs/troubleshooting/client-did-not-receive-quote-email/" | relative_url }})
- [A quote cannot be edited]({{ "/docs/troubleshooting/quote-cannot-be-edited/" | relative_url }})
- [What your client sees]({{ "/docs/client-experience/" | relative_url }})
