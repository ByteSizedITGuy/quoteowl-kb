---
title: Using this help center with an AI assistant
nav_exclude: true
description: Point an AI assistant at one address and it can find and read the QuoteOwl help articles it needs, as plain Markdown.
permalink: /for-ai-agents/
---

# Using this help center with an AI assistant
{: .no_toc }

You can ask an AI assistant (such as Claude or ChatGPT) questions about QuoteOwl and let it read this help center to answer. Give it one address and it can find the right articles itself, without reading every page.

## The address to give your assistant

**{{ site.url }}{{ site.baseurl }}/llms.txt**

That page lists every article with a one-line description, grouped like the menu on the left, and explains the rest of this list to the assistant.

## What else is available

| What | Address |
|---|---|
| List of every article, for AI assistants | [{{ site.url }}{{ site.baseurl }}/llms.txt]({{ "/llms.txt" | relative_url }}) |
| Any article as plain Markdown | The article's address followed by `index.md`, for example [{{ site.url }}{{ site.baseurl }}/docs/quotes/discounts/index.md]({{ "/docs/quotes/discounts/index.md" | relative_url }}) |
| One whole section as one file | `{{ site.url }}{{ site.baseurl }}/docs/` followed by the section and `/llms.txt`, for example [{{ site.url }}{{ site.baseurl }}/docs/troubleshooting/llms.txt]({{ "/docs/troubleshooting/llms.txt" | relative_url }}) |
| The whole help center as one file | [{{ site.url }}{{ site.baseurl }}/llms-full.txt]({{ "/llms-full.txt" | relative_url }}). It is large, so assistants should use it only when they need everything. |
| An index of every article for programs | [{{ site.url }}{{ site.baseurl }}/index.json]({{ "/index.json" | relative_url }}), and one per section, for example [{{ site.url }}{{ site.baseurl }}/docs/quotes/index.json]({{ "/docs/quotes/index.json" | relative_url }}) |

Every help article also has **View as Markdown** and **Copy page link for AI** at the bottom, for when you want the assistant to read one particular article.

## An example question

Paste something like this into your assistant:

> Using the QuoteOwl help center at {{ site.url }}{{ site.baseurl }}/llms.txt, explain why my client cannot click Accept on a quote, and what I can check. Read only the articles you need, and tell me which ones you used.

The assistant needs to be able to read web pages for this to work.

## Beta features

QuoteOwl has a stable and a beta release channel. These articles describe QuoteOwl as of its latest beta release{% if site.quoteowl.product_version_documented %} ({{ site.quoteowl.product_version_documented }}){% endif %}. Anything that is only on the beta channel is marked, and the Markdown copies keep the marker as a line that starts with **Beta (since** and the version. If your site is on the stable channel{% if site.quoteowl.product_version_stable %} ({{ site.quoteowl.product_version_stable }}){% endif %}, tell your assistant so, and it can leave out the parts that are not on your site yet. The [Beta features]({{ "/beta/" | relative_url }}) page lists them.

{: .note }
An assistant can still get things wrong. Check its answer against the article it names before you change a setting or tell a client something.
