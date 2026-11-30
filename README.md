# glabCompute

Jekyll site for glabCompute. Black background, logo yellow (`#E9B42A`), Manrope.

## Run locally

```bash
./bin/serve      # http://127.0.0.1:4000, live reload
./bin/build      # production build into _site/
```

The scripts install missing gems and select the right Ruby themselves. Ruby
4.0.6 is already installed via Homebrew; macOS system Ruby (2.6) is too old for
Jekyll.

Full instructions, content authoring and troubleshooting: **[RUNNING.md](RUNNING.md)**.

## Deploy to GitHub Pages

Two options; pick one.

**GitHub Actions (recommended, this repo is set up for it).**
Settings → Pages → Source: **GitHub Actions**. Push to `main` and
`.github/workflows/pages.yml` builds and deploys. `baseurl` is injected
automatically, so project sites at `/<repo>` work without editing `_config.yml`.

**Deploy from a branch.**
Settings → Pages → Source: **Deploy from a branch** → `main` / `(root)`.
Then set `baseurl: "/<repo-name>"` in `_config.yml` (unless you use a custom
domain or a `<user>.github.io` repo), and swap the Gemfile to
`gem "github-pages", group: :jekyll_plugins`.

Set `url:` in `_config.yml` either way — `jekyll-seo-tag` and `jekyll-feed`
need it for absolute URLs.

## Adding a blog post

Create `_posts/YYYY-MM-DD-slug.md`:

```yaml
---
title: "Post title"
date: 2026-08-28 09:00:00 +0300
description: "One line, used for the card and social preview."
tags: [Process, Engineering]
---
```

Markdown body below. Layout, reading time and prev/next are automatic.

## Adding showcase work

Create `_projects/slug.md`:

```yaml
---
title: Project name
client: Client or sector
kind: Web application      # also drives the filter buttons on /showcase/
year: 2026
order: 1                   # sort order, ascending
featured: true             # shows on the home page (max 3)
scope: Discovery, build, handover
duration: 4 months
summary: One sentence, shown on the card.
metric_value: "-64%"       # optional headline number
metric_label: What it measures
tags: [TypeScript, PostgreSQL]
---
```

Each showcase entry is one Markdown file in `_projects/`.

## Contact

The contact section is a plain `mailto:` link to `email:` in `_config.yml`.
There is no form and no backend.

## Analytics

Set `google_analytics:` in `_config.yml` to a GA4 measurement ID
(`G-XXXXXXXXXX`). The tag is only included when `JEKYLL_ENV=production`, so
local `./bin/serve` visits are not tracked.
