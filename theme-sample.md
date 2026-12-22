---
title: Theme sample (temporary)
parent: Getting started
nav_order: 1
description: A temporary page used to check the look of the help center. It will be removed.
beta: true
beta_since: "1.22.54"
sitemap: false
search_exclude: true
---

# Theme sample (temporary)

{% include beta.html since="1.22.54" %}

You can use an optional item when you want the client to choose whether to add something to the quote. This paragraph is here to show the reading width of an article, the size of the text and the colour of a [link to another article]({{ "/docs/quotes/" | relative_url }}).

## Steps

1. Open **Quotes** and click **New Quote**.
2. Pick the client, then click **Add items**.
3. Tick **Optional** on the line.
   - The client sees a tick box next to the item.
   - The total changes when they tick it.
4. Click **Finalize**.

{: .note }
The client sees the item with a tick box. The total only includes it when they tick it.

{: .tip }
Give optional items a short description so the client knows why they might want them.

{: .warning }
Changing a sent quote makes a new version. The old link shows the new version.

{: .important }
Check the total before you send the quote.

## A table

| Setting | What it does | What the client sees |
|---|---|---|
| **Optional** | Lets the client leave the item out. | A tick box next to the item. |
| **Quantity editable** | Lets the client change the quantity. | Plus and minus buttons. |
| **Discount** | Takes an amount off the line. | The old price struck through. |

### A part that is in beta

{% include beta.html since="1.22.56" %}

Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to search. Inline code looks like `client@example.com`.

```
X-Example-Header: value
second line of a code block
```

> A plain quotation looks like this.
