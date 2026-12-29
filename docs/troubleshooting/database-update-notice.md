---
title: A database update notice appears
parent: Troubleshooting and FAQ
nav_order: 18
group: site
description: Understand the "QuoteOwl could not finish a database update" notice and what to do about it.
---

# A database update notice appears

## What you see

After installing or updating QuoteOwl, a red notice appears at the top of your WordPress admin screens:

> QuoteOwl could not finish a database update.

Under it, the notice names the update step that failed, or says that QuoteOwl could not read its list of applied database updates. It may show a line beginning "Database error:". It ends by telling you that QuoteOwl tries again automatically and shows the time of the last attempt.

Only QuoteOwl Admins see this notice.

## Why it happens

New versions of QuoteOwl sometimes need to add to its own database tables. QuoteOwl does this by itself, right after an update. Normally you never notice.

The notice means one of those steps did not complete. The cause QuoteOwl itself points to is on the hosting side: the WordPress database user is not allowed to create or change tables. A temporary database problem at the moment of the update can have the same effect, which is why QuoteOwl tries again.

Two things to know:

- **Your existing quotes and data were not changed.** The notice says so.
- **Only the feature that needs the step is affected.** The notice says "The feature it belongs to stays unavailable until this step succeeds." The rest of QuoteOwl keeps working.

## What to do

1. **Wait and reload.** QuoteOwl tries again by itself when you open a WordPress admin page, a few minutes after the last attempt. There is no button to press. Open any admin page after a few minutes; if the step now succeeds, the notice disappears.
2. **Note what the notice says.** Copy the name of the step and the "Database error:" line if there is one.
3. **If the notice stays, contact your host.** Ask them to confirm that the WordPress database user may create and alter tables, and that the database server is healthy. Give them the error line.
4. **If your host finds nothing, contact QuoteOwl support** with the error line. [Send a bug report]({{ "/docs/troubleshooting/send-a-bug-report/" | relative_url }}) at the same time; the report includes the state of your database updates.

You can close the notice with its **×**, but it returns on the next page until the update succeeds. That is intended, so the problem is not forgotten.

{: .warning }
Do not try to fix this by editing the database yourself. QuoteOwl repeats the step on its own once the cause is removed.

## A feature you expected is missing after an update

If a feature described for your version is not there and you see no notice:

1. Open a WordPress admin page and look again for the notice. It is shown to QuoteOwl Admins only, so ask an Admin to look.
2. Check that the update actually installed: the WordPress **Plugins** screen shows the QuoteOwl version.

   ![WordPress Plugins page with the version number on the QuoteOwl row outlined]({{ "/assets/images/screenshots/troubleshooting/database-update-notice/01-version-on-plugins-screen.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
   *The QuoteOwl row on the Plugins page shows the version you are running.*
   {: .qo-shot }

3. Check that the feature is on your release channel. Beta features are marked in these articles. See [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }}).

## Related

- [Update problems]({{ "/docs/troubleshooting/update-problems/" | relative_url }})
- [The QuoteOwl screen is blank or will not load]({{ "/docs/troubleshooting/admin-screen-blank-after-update/" | relative_url }})
- [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }})
