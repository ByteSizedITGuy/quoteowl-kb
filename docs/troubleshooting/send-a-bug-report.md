---
title: How to send a bug report
parent: Troubleshooting and FAQ
nav_order: 24
group: help
description: Use the built-in report tool to create a diagnostic file for QuoteOwl support, and know what the file contains and what it leaves out.
---

# How to send a bug report

When something in QuoteOwl does not work and the articles here do not solve it, send support a bug report. QuoteOwl has a built-in tool that gathers the technical details support needs into one file. You download the file and email it yourself. Nothing is sent automatically.

Only QuoteOwl Admins can create a report.

## Create the report

1. On any QuoteOwl screen, click **Help** at the top right.
2. Choose **Submit a bug report**.

   ![QuoteOwl Dashboard with the Help menu open and Submit a bug report marked]({{ "/assets/images/screenshots/troubleshooting/send-a-bug-report/01-help-menu.png" | relative_url }}){: width="2720" height="1635" loading="lazy" }
   *Open Help, 1, at the top right of any QuoteOwl screen, then choose Submit a bug report, 2.*
   {: .qo-shot }

3. Under **What happened?**, describe the problem: what you clicked, what you expected, and what happened instead. This field is required.
4. Decide about **Include error messages from Syncro**. It is ticked to begin with. These messages are the most useful part of a report for a Syncro problem. They are written by Syncro, not by QuoteOwl, and can mention a customer name. Untick the box if you do not want them included.
5. Click **Generate report**.
6. Your browser downloads a zip file whose name starts with `quoteowl-bug-report-`. The screen shows a **report ID**.
7. Email the file to QuoteOwl support and include the report ID in your message. See [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }}).

If the download did not start, click **Download again**.

{: .tip }
The file is plain text inside a zip. You can open it and read every line before you send it.

## Write a description that gets a fast answer

Include:

- what you were trying to do, step by step;
- the exact words of any message you saw;
- which quote, order or screen it concerns, described in your own words (the report itself does not identify your quotes);
- when it happened, and whether it happens every time;
- whether anything changed recently, such as an update, a new plugin or a change of host.

## What the report contains

- **Software versions:** QuoteOwl, WordPress, PHP, the database, your theme and your active plugins, with a few basic facts about how your site is set up.
- **QuoteOwl settings that hold no free text,** for example which Syncro billing method you chose.
- **Update state:** whether QuoteOwl's own data updates have all been applied.
- **Counts of records,** such as "12 quotes". Not the records themselves.
- **Recent QuoteOwl log entries,** reduced to a fixed list of technical details.
- **Recent failed Syncro pushes,** each with an anonymous reference in place of the quote.
- **Error messages from Syncro,** unless you unticked the box. These can mention a customer name.
- **The description you typed.** Leave client names out of it if you prefer.

## What the report leaves out

- Your client records: the client list, contacts and addresses. Email addresses are removed wherever they appear.
- Quote titles, line items and prices.
- Client links, review links and order tracker links.
- Saved credentials: API keys, your license key and passwords.
- Log output from any other plugin.

Because the report holds no client records, support may ask you separately for details of the affected quote. Share those only as far as you are comfortable, and never send a client link by email unless you are asked to and agree.

## If the report cannot be created

| Message | What to do |
|---|---|
| "Describe what happened so support knows what to look for." | Fill in **What happened?**. |
| "Too many bug reports in a short time. Wait a few minutes and try again." | Wait a few minutes. |
| "The bug report could not be generated. Please email support describing the problem instead." | Email support with a description, the exact messages you saw, and your QuoteOwl, WordPress and PHP versions. |

If the QuoteOwl screens do not load at all, you cannot create a report. See [The QuoteOwl screen is blank or will not load]({{ "/docs/troubleshooting/admin-screen-blank-after-update/" | relative_url }}), and contact support by email.

## Related

- [Sending a bug report]({{ "/docs/settings/bug-report/" | relative_url }})
- [How to contact support]({{ "/docs/troubleshooting/contact-support/" | relative_url }})
- [Frequently asked questions]({{ "/docs/troubleshooting/faq/" | relative_url }})
