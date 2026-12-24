<h1 align="center">saberPress</h1>

<p align="center">
  A cheat sheet built in bullet points.
</p>

<p align="center">
  Live site:
  <a href="https://saberliou.github.io/saberPress/">GitHub Pages</a> ·
  <a href="https://saberliou.gitlab.io/saberPress/">GitLab Pages</a> ·
  <a href="https://saberliou.bitbucket.io/saberPress/">Bitbucket Cloud</a> ·
  <a href="https://saberpress.saberliou.workers.dev/">Cloudflare Workers</a>
</p>

<p align="center">
  <a href="#development">Development</a> ·
  <a href="#structure">Structure</a> ·
  <a href="#deployment">Deployment</a>
</p>

<p align="center">
  <a href="https://github.com/saberLiou/saberPress/actions/workflows/deploy.yml"><img src="https://img.shields.io/github/actions/workflow/status/saberLiou/saberPress/deploy.yml?branch=main&label=Actions&logo=github" alt="GitHub Actions" /></a>
  <a href="https://gitlab.com/saberliou/saberPress/-/pipelines"><img src="https://img.shields.io/gitlab/pipeline-status/saberliou%2FsaberPress?branch=main&label=CI/CD&logo=gitlab" alt="GitLab CI/CD" /></a>
  <a href="https://bitbucket.org/saberLiou/saberpress/pipelines"><img src="https://img.shields.io/bitbucket/pipelines/saberLiou/saberpress/main?label=Pipelines&logo=bitbucket" alt="Bitbucket Pipelines" /></a>
  <a href="https://github.com/saberLiou/saberPress/commits/main"><img src="https://img.shields.io/github/check-runs/saberLiou/saberPress/main?nameFilter=Workers%20Builds%3A%20saberpress&label=Workers%20Builds&logo=cloudflare" alt="Cloudflare Workers Builds" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-main.svg" alt="License: MIT" /></a>
</p>

<p align="center">
  <a href="https://nodejs.org"><img src="https://img.shields.io/badge/Node.js-24.22.3-5FA04E?logo=nodedotjs" alt="Node.js 24.22.3" /></a>
  <a href="https://vitepress.dev"><img src="https://img.shields.io/badge/VitePress-1.6.4-5C73E7?logo=vitepress" alt="VitePress 1.6.4" /></a>
  <a href="https://prettier.io"><img src="https://img.shields.io/badge/Prettier-3.10.1-F7B93E?logo=prettier" alt="Prettier 3.10.1" /></a>
  <a href="https://developers.cloudflare.com/workers/wrangler"><img src="https://img.shields.io/badge/Wrangler-4.177.0-F38020?logo=cloudflareworkers" alt="Wrangler 4.177.0" /></a>
</p>

## Development

Requires [nvm](https://github.com/nvm-sh/nvm); the Node.js version is pinned in `.nvmrc`. `npm install` fails on Node.js or npm older than `engines` in `package.json`, and on dependency install scripts not reviewed in `allowScripts`. To review the latter:

```sh
npm install --ignore-scripts      # Install without running scripts, as `ls` and `deny` only see installed packages
npm install-scripts ls            # List the unreviewed install scripts
npm install-scripts deny <pkg>    # Or `approve <pkg>`, only if the script is really needed
npm ci                            # Reinstall with the reviewed policy
```

Commands:

```sh
nvm use               # Switch to the Node.js version in .nvmrc (run `nvm install` first if missing)
npm install
npm run docs:dev      # Start the dev server with hot reload
npm run docs:build    # Build to docs/.vitepress/dist/
npm run docs:preview  # Serve the built site locally to check the production build
npm run format        # Format with Prettier (`npm run format:check` to check only)
npm run ai:link       # Link the agent skills in .ai/skills/ for Claude Code, Codex and others
```

### LLM-friendly docs

[vitepress-plugin-llms](https://github.com/okineadev/vitepress-plugin-llms) (registered in `vite.plugins` of `docs/.vitepress/config.mts`) generates the following into `docs/.vitepress/dist/` on `npm run docs:build`, following the [llms.txt](https://llmstxt.org/) convention:

| Output                 | Content                                                        | URL                                                                              |
| ---------------------- | -------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| `llms.txt`             | Table of contents linking to each topic's Markdown, by sidebar | https://saberliou.github.io/saberPress/llms.txt                                  |
| `llms-full.txt`        | All topics concatenated into one Markdown file                 | https://saberliou.github.io/saberPress/llms-full.txt                             |
| `<section>/<topic>.md` | Markdown version of each topic page, next to its `.html`       | e.g. https://saberliou.github.io/saberPress/general/software-development-tips.md |

Section `index.md` pages are left out by `ignoreFiles: ['*/index.md']`, as they only list links already in `llms.txt`, and the `sidebar` option drops their sidebar links to avoid warnings; pages excluded by `srcExclude` are left out as well. Add `description` in a topic's frontmatter to describe its link in `llms.txt`.

## Structure

```sh
.
├─ .ai/
│  └─ skills/               # Agent skills, one folder per skill (see Agent skills)
├─ .agents/skills/          # Links for Codex and others, generated by `npm run ai:link` (git-ignored)
├─ .claude/skills/          # Links for Claude Code, generated by `npm run ai:link` (git-ignored)
├─ scripts/
│  └─ ai-link.mjs           # Run by `npm run ai:link`
└─ docs/
   ├─ .vitepress/
   │  └─ config.mts         # Site config: title, base path, sidebar, social links
   ├─ index.md              # Home page, with a link to each section
   ├─ <section>/            # One folder per section (e.g. general/)
   │  ├─ index.md           #   List of the section's topics
   │  └─ <topic>.md         #   One page per topic
   └─ public/               # Static assets served as-is, grouped by section (public/<section>/)
```

- **New topic:** create `docs/<section>/<topic>.md`, list it in that section's `index.md`, and add it to the section's `items` in `sidebar` (`docs/.vitepress/config.mts`). Only the section's last topic has `next: false` in its frontmatter, so the "Next" link stays within the section: when appending a topic, move it from the previous last topic to the new one.
- **New section:** create `docs/<section>/index.md`, add a sidebar group with `base: '/<section>'`, and add a link to it, ending with `/`, in `actions` on the home page (`docs/index.md`).

The `add-section-or-topic` agent skill walks through both, with examples.

### Agent skills

Skills for AI agents (Claude Code, Codex and others) live in `.ai/skills/<skill>/SKILL.md`. `npm run ai:link` symlinks each one into the folder every agent reads, and removes links to skills deleted from `.ai/skills/`; the links are git-ignored, so run it after cloning and after adding or renaming a skill:

| Agent            | Link                     |
| ---------------- | ------------------------ |
| Claude Code      | `.claude/skills/<skill>` |
| Codex and others | `.agents/skills/<skill>` |

| Skill                  | Use                                                                   |
| ---------------------- | --------------------------------------------------------------------- |
| `add-section-or-topic` | Add a section or topic, with its sidebar, index and home page entries |

## Deployment

Pushes to the default branch (`main`) build and deploy the site to GitHub Pages, GitLab Pages, Bitbucket Cloud and Cloudflare Workers respectively; the first three can also be triggered manually (Actions tab on GitHub, "Run pipeline" on GitLab and Bitbucket):

```text
 push main → npm ci → format:check → vitepress build → docs/.vitepress/dist → Pages
```

| Host               | Pipeline                                           | URL                                        |
| ------------------ | -------------------------------------------------- | ------------------------------------------ |
| GitHub Pages       | GitHub Actions (`.github/workflows/deploy.yml`)    | https://saberliou.github.io/saberPress/    |
| GitLab Pages       | GitLab CI/CD (`.gitlab-ci.yml`, `build` → `pages`) | https://saberliou.gitlab.io/saberPress/    |
| Bitbucket Cloud    | Bitbucket Pipelines (`bitbucket-pipelines.yml`)    | https://saberliou.bitbucket.io/saberPress/ |
| Cloudflare Workers | Workers Builds (`wrangler.jsonc`)                  | https://saberpress.saberliou.workers.dev/  |

`base` in `docs/.vitepress/config.mts` is `/` on Cloudflare Workers, which serves the site from the domain root, and `/saberPress/` on the other hosts, which serve it under that sub-path.

## License

[MIT](LICENSE) © saberLiou
