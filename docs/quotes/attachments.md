---
title: Attachments
parent: Building and sending quotes
nav_order: 25
group: content
description: Attach documents to a quote, keep them internal or let the client download them, and know the file types and size limits.
beta: true
beta_since: "1.22.56"
---

# Attachments

{% include beta.html since="1.22.56" %}

Attach supporting documents to a quote: a vendor's own quote, a specification sheet, a floor plan, your master services agreement. Every file is **internal only** unless you allow the client to download it.

## What you can attach

| | Limit |
|---|---|
| File types | PDF, Word (.docx), Excel (.xlsx), PNG and JPEG |
| Size of one file | 10 MB (default) |
| Files per quote | 5 |
| Total per quote | 25 MB (default) |

The two size limits are settings. An administrator can change them under **Settings → Quotes**; see [Settings and administration]({{ "/docs/settings/" | relative_url }}).

QuoteOwl checks the file and refuses types it does not accept. If a file is refused, the panel shows the reason.

## Attach a file

1. Open the quote and scroll to **Attachments**, below the main form. The quote must have been saved once.
2. Under **Add a file**, choose the file.
3. Tick **The client can download this file** if the client should get it. Leave it off for a file you are keeping for reference only.
4. Click **Upload**.

The file appears in the list with its name, type and size, and either **Client can download** or **Internal only**.

![The Attachments card in the builder with a file chosen, the client download box ticked and the Upload button numbered]({{ "/assets/images/screenshots/quotes/attachments/01-attach-a-file.png" | relative_url }}){: width="2720" height="1582" loading="lazy" }
*1 choose the file, 2 decide if the client gets it, 3 Upload.*
{: .qo-shot }

## Manage attached files

| Action | What it does |
|---|---|
| The **Client can download** checkbox | Switches a file between client-visible and internal. |
| **Download** | Downloads the file to your computer. |
| **Rename** | Changes the file name the client sees. Up to 150 characters. |
| **Remove** | Removes the file from this quote after you confirm. |

When five files are attached, remove one before adding another.

![The Attachments card with one client file and one internal file, and the controls of the first file numbered]({{ "/assets/images/screenshots/quotes/attachments/02-manage-attached-files.png" | relative_url }}){: width="2720" height="1803" loading="lazy" }
*1 switches a file between internal and client-visible, 2 downloads it, 3 renames it, 4 removes it.*
{: .qo-shot }

## Internal or client-visible

| | Internal only | Client can download |
|---|---|---|
| Your team sees it in the builder | Yes | Yes |
| Listed on the client's quote page | No | Yes |
| Named on the PDF | No | Yes |
| Sent by email | Never | Never |

{: .important }
Files are never attached to emails. The client downloads them from the quote page.

## What the client sees

Client-visible files are listed in a **Documents** section on the client's quote page, each as a download link. They are listed the same way on the review link, and their names are printed on the PDF.

![Client quote page with a Documents section holding one download link]({{ "/assets/images/screenshots/quotes/attachments/03-documents-on-client-page.png" | relative_url }}){: width="2720" height="1465" loading="lazy" }
*The client finds your files under Documents. 1 is the file name, 2 downloads it.*
{: .qo-shot }

A download by the client is recorded in the quote's activity, with the file name. See [Activity and view tracking]({{ "/docs/quotes/activity-and-view-tracking/" | relative_url }}).

The client can download a file only while they can open the quote. If the quote is archived, expired or replaced by a later version, its documents are unavailable too.

## After the quote is finalized

The list of files the client can download is part of the client's copy, so it is fixed when you finalize. The panel then reads "This quote has been sent, so its attachments cannot be changed. Revise the quote to change them." The same applies while a quote is awaiting approval: withdraw it to change its attachments.

{: .warning }
If a client-visible file has gone missing from your site when you finalize, QuoteOwl refuses to finalize rather than promise the client a document it cannot deliver. Remove the attachment or upload the file again.

## What happens to attachments when a quote is copied

| Action | Attachments |
|---|---|
| **Revise Quote** | The new version carries the same files with the same settings. |
| **Clone Quote** | The copy carries the files, but every one becomes **internal only**. Tick **Client can download** again where it applies. |
| Changing the quote's **client** | Every file becomes **internal only**, so one client's documents are never shown to another. The builder lists the files affected. |
| Starting from a template | The template's standard attachments are copied onto the new quote. |

If a copy would go over the limits, or a file's stored copy is missing, that file is left out and the builder tells you which ones were not copied.

## Standard attachments on a template

A template can carry standard files that are copied onto every new quote made from it, such as your terms of service. Open the template for editing, save it, and use its **Attachments** panel in the same way. Removing a file from a template does not remove it from quotes already made from it. See [Templates]({{ "/docs/quotes/templates/" | relative_url }}).

![The Edit Template page with the Attachments card outlined and one file in it]({{ "/assets/images/screenshots/quotes/attachments/04-template-attachments.png" | relative_url }}){: width="2720" height="2307" loading="lazy" }
*Files added here are copied onto each new quote made from the template.*
{: .qo-shot }

## Related

- [Send a quote]({{ "/docs/quotes/send-a-quote/" | relative_url }})
- [The quote PDF]({{ "/docs/quotes/quote-pdf/" | relative_url }})
- [Finalize a quote]({{ "/docs/quotes/finalize-a-quote/" | relative_url }})
