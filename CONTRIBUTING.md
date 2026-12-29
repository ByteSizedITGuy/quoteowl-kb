# Writing for the QuoteOwl Help Center

**This repository and the site it publishes are public and indexed by search engines.** Read "What never goes in" before writing.

## Audience

An MSP owner, salesperson or office manager who uses QuoteOwl inside WordPress. They are not developers. One task or one topic per article.

## Where articles go

| Folder | Section title (use exactly as `parent`) |
|---|---|
| `docs/getting-started/` | Getting started |
| `docs/quotes/` | Building and sending quotes |
| `docs/client-experience/` | What your client sees |
| `docs/after-acceptance/` | After a quote is accepted |
| `docs/integrations/` | Integrations |
| `docs/settings/` | Settings and administration |
| `docs/troubleshooting/` | Troubleshooting and FAQ |
| `docs/tips/` | Tips and tricks |

File names are lowercase words joined by hyphens, e.g. `docs/quotes/optional-items.md`.

## Front matter

```yaml
---
title: Optional items
parent: Building and sending quotes
nav_order: 12
group: sections
description: One sentence that says what the reader will be able to do.
---
```

## Groups in the menu

Inside each section, articles are listed under named groups ("Start a quote", "Pricing and margin" and so on). The groups, their names and their order are in one file: `_data/nav_groups.yml`. The side menu, the section page and the breadcrumb all read it.

To place a new article:

1. Open `_data/nav_groups.yml` and find its section (the folder name, e.g. `quotes`).
2. Pick the group a reader would look in, and put its `key` in the article's front matter: `group: pricing`.
3. Set `nav_order` to place it inside the group. Numbers run through the whole section in menu order (1, 2, 3 ...), so give it the number of the article it should follow plus one, and add one to every later article in the section. Order articles by how often customers need them, most used first.

To add, rename or reorder a group, edit `_data/nav_groups.yml` only: change `title` to rename, move the entry to reorder, add an entry with a new `key` to add a group. Never change a `key` that articles use without changing those articles too. Group names are short, plain and describe a task or a topic, not a feature name alone.

An article with no `group`, or with a key that is not in its section's list, still appears, under "More articles" at the end of the section. That heading means something needs fixing.

The menu shows each article's full `title`; long titles wrap. There is no separate short menu label.

## Beta features

Stable and beta are separate release channels. Anything a stable-channel site does not have yet MUST be marked, so it can be found and updated when the feature reaches stable.

- A whole article about a beta feature: add to its front matter

  ```yaml
  beta: true
  beta_since: "1.22.55"
  ```

  and put `{% include beta.html since="1.22.55" %}` directly under the H1.
- A beta part of an otherwise stable article: put `{% include beta.html since="1.22.55" %}` directly under that part's heading.

`since` is the first beta version that contained the feature. When a version goes stable, search the repository for `beta.html` and `beta: true`, and remove the markers whose `since` is at or below that version.

Do not document features that are switched off, unreleased or only planned.

## Style

- Start with what the reader can do and when they would want to; then numbered steps.
- Use the exact names of menus, tabs, buttons and fields as they appear on screen, in **bold**.
- Say what the client sees whenever a setting changes the client's page.
- Plain words, short sentences, second person ("you"). No marketing language.
- Callouts (Just the Docs syntax): a line `{: .note }`, `{: .tip }`, `{: .warning }` or `{: .important }` directly above the paragraph.
- Link to other articles with `[text]({{ "/docs/quotes/optional-items/" | relative_url }})`.
- Screenshots: see the next section.

## Screenshots

- **Show where things are.** The whole QuoteOwl screen, with its menu and page title, and the option marked with an outline. Not a cut-out of one field: a reader must see where to go. A window that covers the screen is shown with the screen behind it.
- File: `assets/images/screenshots/<section>/<article>/<NN-what-it-shows>.png`, lowercase. Take it at 1360 px window width and twice the sharpness, so the file is 2720 px wide, at most 600 KB. One size only: the article shows it smaller, and a click opens it large. No metadata in the file.
- In the article, after the steps it belongs to, with empty lines around it:

  ```
  ![What the picture shows, for people who cannot see it]({{ "/assets/images/screenshots/settings/clients/01-find-a-client.png" | relative_url }}){: width="2720" height="1700" loading="lazy" }
  *One sentence that says what to do or notice.*
  {: .qo-shot }
  ```

  `width` and `height` are the file's own size: the page keeps the place free, so the text does not jump. `loading="lazy"` makes the browser fetch a picture only when the reader comes near it. Every picture has all three.
- A picture between two steps of a list is indented like the text of the step (three spaces after `1. `, two after `- `), or the numbering starts again at 1.

- Take pictures on a demo site with invented clients. Look at every picture at full size before it goes in: no real names, email or IP addresses, domains, Syncro subdomains, keys, quote links, file paths, server settings, or notices of other plugins. The rules under "What never goes in" count for pictures too.
- The steps must make sense without the picture. When a screen changes, retake the picture or take it out.

## What never goes in

- How the product is built: class, function, file, table, column, hook, option or route names; REST endpoints; libraries and their versions; algorithms, key handling, token formats, rate-limit numbers, storage locations; anything about how security checks work beyond what the user sees and does.
- Anything about the licensing or update server beyond what a customer does on their own site (enter a key, pick a channel, click Check for updates).
- Internal tracking numbers, bug histories, test or sandbox details, internal plans, partner or marketplace plans, pricing strategy.
- Real customer, client, reseller or staff names, email addresses, domains, license keys or tokens. Use invented examples ("Acme Dental", `client@example.com`).
- Promises about the future.

The one deliberate exception is the outgoing webhook article: the header names and the signature-checking steps a customer needs to receive webhooks are documented, because the feature cannot be used without them.

## Machine-readable copies for AI agents

The site also publishes itself for AI assistants. Everything is built from the articles at build time; the only thing a writer has to do is below.

| Address | What it is |
|---|---|
| `/llms.txt` | Every article, in menu order, with its description, linking to its Markdown copy ([llms.txt convention](https://llmstxt.org)). Start here. |
| `/llms-full.txt` | The full text of every article in one file (large). |
| `/docs/<section>/llms.txt` | The full text of one section. |
| `/index.json` | Every article as JSON: addresses, section, group, description, beta flags, H2 headings, word count. |
| `/docs/<section>/index.json` | The same for one section. |
| `<article address>index.md` | The article as clean Markdown, e.g. `/docs/quotes/discounts/index.md`. |
| `/for-ai-agents/` | The page for people (linked from the footer). |

**When you add, move or delete an article,** run this once and commit what it changes:

```
node scripts/ai-companions.mjs
```

It writes one small page per article under `agents/md/` (its Markdown copy) and two per section under `agents/sections/`, and deletes the ones whose article is gone. `node scripts/ai-companions.mjs --check` changes nothing and fails if any article has no Markdown copy, or a copy has no article. Never edit the files under `agents/md/` or `agents/sections/` by hand.

**At each release,** update `product_version_documented` and `product_version_stable` under `quoteowl:` in `_config.yml`.

What the Markdown copies do with article syntax, so write articles the usual way: internal links become absolute `https://docs.quoteowl.tech/...` links; a beta marker becomes a line `> **Beta (since 1.22.55):** ...`; a callout becomes `> **Note:** ...` (also Tip, Warning, Important) and covers the one paragraph directly under the `{: .note }` line; `{% raw %}` markers are removed so placeholders read literally; code blocks are copied unchanged. Only the forms this guide describes are converted, so another Liquid tag or a different link form in an article will show up in the Markdown copy as written.

How it works, for whoever maintains it: GitHub Pages builds pages in file-name order, and a page that reads another page's text gets its source only if it is built first. So the generated pages are named to come first: each Markdown copy keeps its article's file name with `.html` (`discounts.html` sorts before `discounts.md`), and the pages that read every article (`agents/00-*.txt`, `agents/00-index.json`, `agents/sections/00-*`) start with `00-`. Do not rename them. The order of articles comes from `_includes/ai_ordered_pages.html` (sections by `nav_order`; inside a section, the groups in `_data/nav_groups.yml`, then the `parent` tree); the conversion to Markdown is `_includes/ai_md_body.html`.
