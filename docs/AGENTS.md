# Scrums.com docs — contributor and agent instructions

This folder is the Mintlify source for the Scrums.com documentation at https://www.scrums.com/docs.

## About this folder

- The site uses [Mintlify](https://mintlify.com/docs).
- Pages are `.mdx` files with YAML frontmatter, grouped by feature area.
- `docs.json` holds the navigation, theme and tabs.
- Images and logos go in `logo/` or a new asset folder. Every asset must be referenced by a page, `docs.json`, `style.css` or `footer-tagline.js`.
- Component reference: https://mintlify.com/docs/components

## Rules

1. **`docs.json` is the only navigation source.** Register every new page there. Do not auto-generate, reformat, reorder or "tidy" it. Change it only for intentional navigation work.
2. **Frontmatter.** Every page uses `title` and `description` frontmatter.
3. **Entity facts.** The machine-readable entity files are served from the website root: `https://www.scrums.com/entity.json` and `https://www.scrums.com/graph.json`. They are not in this repository. `company/entity-graph.mdx` explains them and links to them.
4. **Drafts.** Put unpublished pages under `drafts/` or name them `*.draft.mdx`. `.mintignore` keeps them out of the build.
5. **Test before you push.** When you add a page or change `docs.json`, run `mint dev` and `mint broken-links` in this folder. Do not push a change that breaks the Mintlify build.
6. **No secrets.** Example keys and tokens use obvious placeholders, for example `sk_live_xxxxxxxxxxxxxxxx`. This repository is public.
7. **No agent attribution.** Do not add AI co-author trailers or "Generated with" lines to commits or pull requests.

### FAQ rule

- `/faqs` (https://www.scrums.com/faqs) is the only FAQ URL on scrums.com.
- No FAQ page, FAQ section or `faqs.mdx` under `/docs`. Not under `/docs/resources`, and not anywhere else in the docs.
- A question gets a short answer on `/faqs`, with a link to the page that has the detail. If the answer needs more than ~3 sentences, it is a full docs page, not a FAQ.
- Docs pages link to `/faqs` (with an anchor). They do not copy the answers.
- Commercial pages may link to `/faqs`. They do not get new FAQ blocks. Exception: the existing `/pricing` FAQ owns pricing detail; it must not conflict with `/faqs`.
- One fact, one place: if a fact changes, change it in its source page, then check `/faqs`.

The `docs-faq-check` workflow fails if a file path under `docs/` or an entry in the `docs.json` navigation contains "faq", other than the external link to https://www.scrums.com/faqs. Run it locally with `node .github/scripts/docs-faq-check.mjs`.

## Style

- Use active voice and second person ("you").
- Keep sentences short. Give one idea in each sentence.
- Use sentence case for headings.
- Use bold for UI elements: click **Settings**.
- Use code format for file names, commands, paths and code references.

## Local preview

1. Install the Mintlify CLI: `npm i -g mint`.
2. Run `mint dev` in this folder.
3. Open `http://localhost:3000`.
