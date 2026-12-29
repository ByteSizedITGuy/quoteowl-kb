---
title: Sending a bug report
parent: Settings and administration
nav_order: 19
group: site
description: Create a diagnostic file for QuoteOwl support, and know exactly what it does and does not contain.
---

# Sending a bug report

When something goes wrong, QuoteOwl can put the technical details support needs into one file. You download the file and email it yourself. Nothing is sent automatically, and you can read the file before you send it.

## Before you start

- You have the QuoteOwl **Admin** role. The **Help** button is shown to Admins.
- If you can, repeat the problem first, so the most recent activity in the report is the problem itself.

## Create the report

1. On any QuoteOwl screen, click **Help** at the top of the page, then **Submit a bug report**.

   ![QuoteOwl Dashboard with the Help menu open and Submit a bug report marked]({{ "/assets/images/screenshots/settings/bug-report/01-help-menu.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
   *Open Help, 1, at the top right of any QuoteOwl screen, then choose Submit a bug report, 2.*
   {: .qo-shot }

2. Under **What happened?**, describe the problem: what you clicked, what you expected, and what happened instead. A description is required.
3. Leave **Include error messages from Syncro** ticked unless you have a reason not to (see below).
4. Click **Generate report**.

![Submit a bug report window with the description box, Syncro tick box, contents link and Generate report button numbered]({{ "/assets/images/screenshots/settings/bug-report/02-report-window.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*Say what happened, 1, keep the Syncro error messages ticked, 2, see what is included, 3, then click Generate report, 4.*
{: .qo-shot }

Your browser downloads a .zip file. The window changes to **Bug report ready** and shows the file's name and a **report ID**.

![Bug report ready window with the file name, report ID and Download again button numbered]({{ "/assets/images/screenshots/settings/bug-report/03-report-ready.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
*Email the downloaded file, 1, to support with the report ID, 2. Click 3 if you need the file again.*
{: .qo-shot }

5. Email the file to QuoteOwl support and quote the report ID in your message.

If the download did not start or you lost the file, click **Download again** before closing the window.

## What is in the report

Open **What's in the report?** in the window to see this list in the product.

**Included**

- Software versions: QuoteOwl, WordPress, PHP, the database, your theme and your plugins.
- QuoteOwl settings that hold no free text, and the health of QuoteOwl's data.
- Counts of records, for example "12 quotes". Never the records themselves.
- Recent QuoteOwl log entries and failed pushes to Syncro, with quote numbers anonymised.

**Never included**

- Customer names, contacts or email addresses.
- Quote titles, items or prices.
- Quote links or order tracker links.
- API keys, the license key or passwords.

The file is plain text inside a zip. You can open it and read it before you send it.

## Error messages from Syncro

When a push to Syncro fails, Syncro's own error message is usually the most useful thing in the report. Those messages are written by Syncro, not by QuoteOwl, and can mention a customer's name.

- Leave **Include error messages from Syncro** ticked for the fastest diagnosis.
- Clear it if you must not share any customer name. Support may then need to ask you more questions.

## Tips for a useful report

- One problem per report.
- Say when it happened and on which quote, by quote number rather than by client name.
- Say whether it happens every time or only sometimes.
- Add your own screenshots to the email if they help. Check them for client details before you send them.

{: .warning }
Never email an API key, a license key, a password or a client's quote link to anyone, including support. Support does not need them.

## Related

- [Dashboard health indicators]({{ "/docs/settings/dashboard-health/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
