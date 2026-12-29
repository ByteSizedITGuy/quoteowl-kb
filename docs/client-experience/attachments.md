---
title: How clients download attachments
parent: What your client sees
nav_order: 12
group: figures
description: Understand how a client finds and downloads the files you attached to a quote.
beta: true
beta_since: "1.22.56"
---

# How clients download attachments

{% include beta.html since="1.22.56" %}

You can attach files to a quote, for example a specification sheet or a service agreement, and choose which of them the client may download. This article describes what the client sees.

## What the client sees

Files you marked as client-visible appear in a **Documents** section on the quote page, after your content and before **Next Steps**. Each file is one row showing:

- the file's name;
- its kind and size, for example "PDF · 240 KB";
- a **Download** link.

The kinds are shown as **PDF**, **Word document**, **Excel workbook**, **PNG image** and **JPEG image**.

A quote with no client-visible files has no **Documents** section at all.

## Downloading a file

1. The client scrolls to **Documents**.
2. The client clicks **Download** beside the file.
3. Their browser downloads the file.

![Client quote page with a Documents section holding one PDF and its Download link, numbered 1 to 3]({{ "/assets/images/screenshots/client-experience/attachments/01-documents-section.png" | relative_url }}){: width="2720" height="1465" loading="lazy" }
*The Documents section, 1, lists each file, 2, with its own Download link, 3, just above Next Steps.*
{: .qo-shot }

## What the client does not see

- Files you left as internal. Only files you ticked as client-visible are listed.
- Files in the email. Files are never attached to the quote email or to reminders; the client gets them from the quote page.

## When downloads stop working

A file can be downloaded only while the quote page itself opens. When the client link shows a notice instead of the quote, because the quote is expired, archived, replaced by a newer version or over its view limit, the files cannot be downloaded either. On a password-protected quote the client enters the password before they can download.

### View limits on an accepted quote
{% include beta.html since="1.22.58" %}

From version 1.22.58 a view limit no longer applies once the quote is accepted, so the client can keep downloading the files. A password still applies.

## On an accepted quote

The **Documents** section stays on the accepted quote, so the client can come back for the files. It is inside the **View Proposal Details** fold-out, with the rest of the quote.

## On the PDF

The PDF lists the documents by name, kind and size under **Documents**, with the line "Provided with this proposal. Download them from the online proposal." The files themselves are not inside the PDF.

## What you see

A client's download is recorded in the quote's activity. Repeated downloads of the same file in a short time are listed once. A download is not counted as a view of the quote.

## Limits

- File kinds: PDF, Word document, Excel workbook, PNG and JPEG.
- Up to 5 files per quote. By default 10 MB per file and 25 MB per quote; you can change the two size limits in your settings, up to 25 MB per file and 100 MB per quote.
- A file is checked when you upload it. A file QuoteOwl does not accept, for example an Office document that contains macros, is refused, and the message says why.
- A file becomes internal again when you clone the quote or change the quote's client. Tick it as client-visible again if the new client should have it. A revision keeps each file and its setting.
- In your own admin preview the documents are listed without download links.

## Related

- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }})
- [Printing and the PDF]({{ "/docs/client-experience/printing-and-pdf/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Attachments (building the quote)]({{ "/docs/quotes/attachments/" | relative_url }})
