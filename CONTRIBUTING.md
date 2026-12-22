# Adding an article

1. Create a Markdown file in the right section folder, for example `docs/quotes/sending-a-quote.md`.
2. Start it with front matter:

   ```yaml
   ---
   title: Sending a quote
   parent: Building and sending quotes
   nav_order: 1
   ---
   ```

   `parent` must match the section's title exactly.
3. Write for an MSP owner or salesperson: one task per article, numbered steps, the exact names of buttons and menus.
4. Put images in `assets/images/` and use demo data only in screenshots.
5. Describe only what is in the current stable release, or label the article "Beta".

To add a section, create `docs/<name>/index.md` with `has_children: true` and a `nav_order`.

To preview locally (needs Ruby): `bundle install`, then `bundle exec jekyll serve`.
