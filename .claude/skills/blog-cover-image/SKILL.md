---
name: blog-cover-image
description: "Use when a blog post in alvsanand.com needs a cover image or social preview image (`image:` frontmatter). Creates a 1200x750 Electric Folio / Acid Lime cover or 1200x630 social card from the local template, matching the site theme, and validates the MkDocs build."
user-invocable: true
---

# Blog cover image

Create a cover image that belongs to the current site: **Electric Folio**, default
palette **Acid Lime**, day edition. Do not generate covers with a photo/image model,
do not use old Cobalt/cream/terracotta colours, and do not invent logos, people or
fake screenshots. The cover is an HTML/CSS card rendered in the local Chromium.

The existing covers are the reference and must be kept consistent:

- `docs/img/choosing-between-dbt-v1-and-dbt-v2-cover.jpg` (lime field, `v1 -> v2`)
- `docs/img/run-your-first-sympozium-agent-cover.jpg` (pine field, terminal)
- `docs/img/sympozium-coordination-cover.jpg` (lime field, node network)

## Theme to match

Acid Lime is the only allowed palette for blog covers.

| Role | Hex |
|---|---|
| Field (lime) | `#C6F432` |
| Ink on lime | `#0E2B1C` |
| Deep pine field | `#0E2B1C` |
| Lime ink on pine | `#C6F432` |
| Soft lime tint | `#DFF3B5` |
| Pale paper | `#EDF2EE` |
| Muted band | `#E6F3D2` |
| Light card | `#F8FBF5` |
| Light rule | `#C5D2C8` |
| Muted text | `#526259` |
| On-field dark | `#0E1507` |
| On-accent light | `#EAFBC9` |

Type is self-hosted in `docs/assets/fonts/`:

- Display: **Archivo 800** (uppercase, tight tracking `-0.05em`)
- Body: **Geist** 400/700
- Labels, metadata, terminal: **Geist Mono** 600

No external fonts, images, scripts or network requests in the cover HTML.

## Fixed cover anatomy

Render at **1200x750** (16:10, exactly the ratio used by blog cards).

- 60px padding, a 60px square grid at 10% opacity over the field, and a 1-2px border in the ink colour.
- Top bar: brand `alvsanand.com` with a 14x28px accent bar, and on the right
  `CATEGORY / CATEGORY / N min read` in Geist Mono uppercase.
- Bottom bar: 2px top rule, one short phrase left and one short phrase right in
  Geist Mono uppercase. Use real labels from the post; never invent a metric.
- Centre: **one bold motif**, not a wall of copy. Choose the motif from the post:
  - comparison/numeric: two large styled tokens with an arrow (`v1 -> v2`, `before -> after`)
  - CLI/agent/devops: terminal window in pine; prompt, one command, two short status lines
  - systems/agents/architecture: node network with 4-6 short labels and connectors
  - data/flow: large direction diagram or labelled blocks
- **Do not print the post title on the cover.** The blog card and the article page
  already display the title; repeating it duplicates it. The motif carries the cover.
- Text on the cover is short labels only. Anything factual must come from the post.
- Two approved modes:
  - **Lime field** (default): lime background, pine ink, pine grid.
  - **Pine field**: pine background, lime ink, lime grid. Use it for CLI, terminal,
    agent-run or infrastructure-operations posts; avoid two pine covers in a row.

Reject and redo a cover if it drifts off the palette, uses a serif font, adds a
logo/face/watermark, invents a number, clips text, or is unreadable at 240px wide.

## Workflow

1. Read the post and its frontmatter: slug/filename, title, categories and readtime.
2. Choose lime or pine mode, then pick one motif from the post's concrete detail.
3. Copy the template into the repository root as a temporary file so the local font
   paths resolve:

   ```bash
   cp .claude/skills/blog-cover-image/template.html .cover-render.html
   ```

4. Edit `.cover-render.html`: replace the `id` of the single `.cover` you want to
   render, its mode class (`cover` or `cover dark`), top meta, bottom bars and
   centre motif. Keep the template's layout, type, grid and palette unchanged.
5. Render with the same local Chromium used for site QA:

   ```bash
   uv run --with playwright python - <<'PY'
   from pathlib import Path
   from playwright.sync_api import sync_playwright
   root = Path("/home/ripenses/workspace/alvsanand")
   with sync_playwright() as p:
       browser = p.chromium.launch()
       page = browser.new_page(viewport={"width": 1300, "height": 900})
       page.goto((root / ".cover-render.html").as_uri(), wait_until="networkidle")
       page.evaluate("document.fonts.ready")
       page.wait_for_timeout(300)
       page.locator("#cover").screenshot(
           path=str(root / "docs/img/<slug>-cover.jpg"),
           type="jpeg",
           quality=88,
       )
       browser.close()
   PY
   rm .cover-render.html
   ```

6. Inspect the image at full size and at thumbnail size. Verify 1200x750, palette,
   no clipped text, no invented facts.
7. Save it as `docs/img/<slug>-cover.jpg` and add to the post frontmatter:

   ```yaml
   image: /img/<slug>-cover.jpg
   ```

   If a cover already exists and the user did not ask to replace it, do not
   overwrite it.
8. Run `uv run mkdocs build --strict` and report the path and validation result.

Never edit `docs/assets/img/og-default.jpg`; that is the site-wide social card.
Use `blog-cover-image` alongside the `write-blog-post` skill, after the text is
written.
