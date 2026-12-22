---
title: Beta features
nav_order: 90
description: Every help article that covers a feature in the QuoteOwl beta release channel, with the version it first appeared in.
permalink: /beta/
---

# Beta features
{: .no_toc }

QuoteOwl has two release channels: stable and beta. A feature usually appears on the beta channel first. Until it reaches the stable channel, its help article carries a **Beta** marker.

This page lists those articles. It is built from the articles themselves, so it is always current.

{%- assign beta_pages = site.html_pages | where: "beta", true | sort: "title" -%}
{%- assign beta_groups = beta_pages | group_by: "beta_since" | sort: "name" | reverse %}

## Articles about beta features

{% if beta_pages.size == 0 -%}
No article is marked as beta right now.
{%- else -%}
{{ beta_pages.size }} {% if beta_pages.size == 1 %}article is{% else %}articles are{% endif %} marked as beta.

<table class="qo-beta-index">
  <thead>
    <tr><th scope="col">Article</th><th scope="col">Section</th><th scope="col">In beta since</th></tr>
  </thead>
  <tbody>
  {%- for group in beta_groups -%}
    {%- for p in group.items %}
    <tr>
      <td><a href="{{ p.url | relative_url }}">{{ p.title }}</a></td>
      <td>{{ p.parent | default: "" }}</td>
      <td>{% if p.beta_since %}<span class="qo-beta-tag qo-beta-tag--small">Beta</span> {{ p.beta_since }}{% else %}Not stated{% endif %}</td>
    </tr>
    {%- endfor -%}
  {%- endfor %}
  </tbody>
</table>
{%- endif %}

## Stable articles with a beta part

Some articles describe a stable feature and have one part that is still in beta. That part has a Beta marker under its heading.

{% assign beta_part_count = 0 -%}
{%- capture beta_part_rows -%}
{%- for p in site.html_pages -%}
  {%- if p.beta == true or p.url == page.url or p.title == nil -%}{%- continue -%}{%- endif -%}
  {%- if p.content contains "beta.html" or p.content contains "qo-beta" -%}
    {%- assign beta_part_count = beta_part_count | plus: 1 -%}
    <li><a href="{{ p.url | relative_url }}">{{ p.title }}</a>{% if p.parent %} <span class="qo-muted">in {{ p.parent }}</span>{% endif %}</li>
  {%- endif -%}
{%- endfor -%}
{%- endcapture -%}
{%- if beta_part_count == 0 -%}
No stable article has a beta part right now.
{%- else -%}
<ul class="qo-beta-parts">
{{ beta_part_rows }}
</ul>
{%- endif %}

## For the QuoteOwl team

{: .note }
When a version reaches the stable channel, remove the markers whose version is at or below it. Whole beta articles are the ones listed in the table above (`beta: true` in the front matter). A beta part inside an otherwise stable article is found by searching the repository for `beta.html`; the list above is a convenience and the repository search is the check to rely on.
