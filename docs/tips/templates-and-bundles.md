---
title: Templates and bundles for speed
parent: Tips and tricks
nav_order: 5
group: speed
description: Use templates for quotes you send often and bundles for products you always sell together.
---

# Templates and bundles for speed

Most quotes are variations on a few you have sent before. Templates and bundles save you from rebuilding them. This tip explains which to use and when.

## The difference

| | Template | Bundle |
|---|---|---|
| What it is | A reusable starting point for a whole quote | A named set of catalog products |
| When you use it | When you start a new quote | While adding products to any quote |
| Best for | "Our standard managed services proposal" | "New-user kit: laptop, dock, licence, setup" |

## Templates

### Save a good quote as a template

1. Open a quote you would be happy to send again.
2. Click **Save as Template**.
3. Give it a name and a description that says when to use it, for example "Endpoint protection + backup + helpdesk".
4. Remove any lines that were specific to that client, then click **Save Template**.

![Save as Template window over the quote builder with its fields and Save Template button numbered]({{ "/assets/images/screenshots/tips/templates-and-bundles/01-save-as-template.png" | relative_url }}){: width="2720" height="2079" loading="lazy" }
*Name the template, 1, say when to use it, 2, remove lines that fit only one client, 3, then click 4.*
{: .qo-shot }

The client's own details are not saved in the template.

### Start a quote from a template

When you create a quote, the **New Quote** screen offers "Start from scratch or choose a template." Pick the template, or **Start Blank**.

![New Quote page with a saved template beside the Start Blank card]({{ "/assets/images/screenshots/tips/templates-and-bundles/02-start-from-template.png" | relative_url }}){: width="2720" height="1500" loading="lazy" }
*Pick a template, 2, instead of Start Blank, 1.*
{: .qo-shot }

### Tips for templates

- **Name them for the situation, not the client.** "Small office, under 10 users" is easier to choose from than "Acme quote copy".
- **A template keeps the prices it was saved with.** When your pricing changes, check the prices on a quote started from an older template, and save a fresh template so the next quote starts right.
- **Keep a small set.** Three or four templates you trust beat twenty you have to read before choosing.
- **Review the quote after starting from a template.** A template gives you lines. Check the sections, the client-specific quantities and the content blocks before sending.

### Standard attachments on a template
{% include beta.html since="1.22.56" %}

You can attach files to a template, for example your standard service agreement. A quote started from the template gets those files, each with the client-visible setting it has on the template. Check the list before you send.

## Bundles

### Add a bundle to a quote

1. In the quote builder, click **+ Add Product**.
2. Open the **Bundles** tab.
3. Expand the bundle and click **Add Bundle**.

![Add Products window on the Bundles tab with one bundle and the Add Bundle button marked]({{ "/assets/images/screenshots/tips/templates-and-bundles/03-add-a-bundle.png" | relative_url }}){: width="2720" height="2208" loading="lazy" }
*Open the Bundles tab, 1, check what is inside, 2, then click Add Bundle, 3.*
{: .qo-shot }

Every product in the bundle is added as its own line, priced from your catalog. Products you have made inactive are skipped, and the builder tells you which.

### Tips for bundles

- **A bundle is a shortcut, not a lock.** After adding one, you can change quantities, remove a line or discount a line like any other. A line's options include **Detach from bundle**.
- **Use bundles inside options.** Building good, better, best is faster when each level starts from a bundle.
- **Use the multi-select picker for one-offs.** On the **Products** tab you can click several products and add them all at once, without making a bundle first.

## Which to reach for

- The same whole proposal again and again: a template.
- The same handful of products inside many different proposals: a bundle.
- A quote nearly identical to one you sent last week: clone that quote. See [When to revise and when to clone]({{ "/docs/tips/revise-or-clone/" | relative_url }}).

## Related

- [Keeping quote lines in step with your catalog]({{ "/docs/tips/keep-catalog-in-sync/" | relative_url }})
- [Content blocks and placeholders for consistency]({{ "/docs/tips/content-blocks-and-placeholders/" | relative_url }})
- [Building and sending quotes]({{ "/docs/quotes/" | relative_url }})
- [Templates]({{ "/docs/quotes/templates/" | relative_url }})
- [Bundles]({{ "/docs/quotes/bundles/" | relative_url }})
