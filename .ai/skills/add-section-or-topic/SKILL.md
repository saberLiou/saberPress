---
name: add-section-or-topic
description: Use when adding a new section (e.g. docs/general/) or a new topic page (e.g. docs/general/software-development-tips.md) to the saberPress VitePress site, or when asked to create, register or wire up a docs page in the sidebar, section index or home page.
---

# Add a Section or Topic

A **section** is a folder `docs/<section>/`; a **topic** is a page `docs/<section>/<topic>.md`. Each one must be registered in several files, or it is missing from the sidebar, the section list, the home page or the prev/next links.

The examples below use the existing section `general` (title `General`) and its topic `software-development-tips` (title `Software Development Tips`); substitute the new slugs and titles.

## Naming

| Thing         | Form                                         | Example                             |
| ------------- | -------------------------------------------- | ----------------------------------- |
| Folder / file | kebab-case slug                              | `general/software-development-tips` |
| Display title | Title Case, same text in `#`, sidebar, index | `Software Development Tips`         |
| Images        | `docs/public/<section>/<name>.png`           | `/general/expression-statement.png` |

Ask the user for the section and the topic title if they are not given. Append a new topic at the end of its section unless the user names a position.

## New topic

1. **Create `docs/<section>/<topic>.md`**, e.g. `docs/general/software-development-tips.md`:

   ```md
   ---
   description: Tips on packages, versioning, licenses and naming (shown in llms.txt; optional)
   next: false
   ---

   # Software Development Tips

   ## Semantic Versioning 語意化版本

   - Bullet points, the site's style.
   ```

   `next: false` goes only on the **last** topic of the section, so the "Next" link does not jump into another section. Headings use `##` and `###` (the outline shows levels 2–3).

2. **Move `next: false`:** when appending, delete `next: false` from the topic that was previously last in the section (remove the whole frontmatter block if it becomes empty). When inserting in the middle, leave it alone and omit `next: false` on the new page.

3. **List it in `docs/<section>/index.md`**, at the same position as in the sidebar, e.g. in `docs/general/index.md`:

   ```md
   - [Software Development Tips](software-development-tips)
   ```

4. **Add it to the section's `items` in `sidebar`** (`docs/.vitepress/config.mts`). Links are relative to the group's `base` (`/general`):

   ```ts
   { text: 'Software Development Tips', link: '/software-development-tips' },
   ```

5. **Images:** put them in `docs/public/<section>/` and reference them without the `/saberPress` prefix (VitePress adds `base`), e.g. for `docs/public/general/expression-statement.png`:

   ```md
   ![Expression v.s. Statement](/general/expression-statement.png)
   ```

## New section

A section is normally created together with its first topic: do these steps, then the "New topic" steps.

1. **Create `docs/<section>/index.md`**, e.g. `docs/general/index.md`:

   ```md
   ---
   prev: false
   next: false
   ---

   # Topics

   - [Software Development Tips](software-development-tips)
   ```

2. **Add a sidebar group** at the end of `sidebar` in `docs/.vitepress/config.mts`. The first item always links to the section index:

   ```ts
   {
     text: 'General',
     items: [
       { text: 'Topics', link: '/' },
       { text: 'Software Development Tips', link: '/software-development-tips' },
     ],
     collapsed: true,
     base: '/general',
   },
   ```

   Only `General` uses `collapsed: false` (expanded on first visit); new sections use `collapsed: true`.

3. **Add a home page button** at the end of `hero.actions` in `docs/index.md`:

   ```yaml
   - theme: alt
     text: General
     link: /general/
   ```

## Files you do NOT touch

- `srcExclude` and the `llmstxt({ ignoreFiles })` option: new pages are picked up automatically; section `index.md` files are already excluded from `llms.txt` by `*/index.md`.
- `README.md` "Structure": only if the folder conventions themselves change.

## Verify

```sh
npm run format        # Prettier rewrites the new/changed files
npm run docs:build    # Fails on dead links, e.g. a slug typo in index.md
```

Then check the result: the page appears in `docs/.vitepress/dist/<section>/<topic>.html` (e.g. `dist/general/software-development-tips.html`), and `docs/.vitepress/dist/llms.txt` lists it under its section.

## Commit

Follow the history's style, e.g.:

```text
feat: add General > Software Development Tips.
```

## Common mistakes

| Mistake                                               | Effect                                        |
| ----------------------------------------------------- | --------------------------------------------- |
| Forgot to move `next: false` off the old last topic   | "Next" stops one page early                   |
| Sidebar `link` with the section prefix (`/general/x`) | Resolves to `/general/general/x`, a dead link |
| Index link with `.md` or a leading `/`                | Inconsistent with the other entries           |
| Title differs between `#`, sidebar and index          | Navigation labels do not match the page       |
| Skipped `docs:build`                                  | Dead links only show up in CI                 |
