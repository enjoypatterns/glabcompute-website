# Running this site

Jekyll site for glabCompute. Static output, no database, no build step beyond Jekyll.

---

## TL;DR

```bash
./bin/serve
```

Then open <http://127.0.0.1:4000>. The page reloads when you save a file.

That script installs any missing gems and puts the right Ruby on `PATH` itself,
so it works in a fresh terminal with no setup. Stop it with `Ctrl-C`.

---

## What is already installed

| | |
|---|---|
| Ruby | 4.0.6, via Homebrew, at `/opt/homebrew/opt/ruby` |
| Jekyll | 4.4.1 |
| Plugins | `jekyll-feed`, `jekyll-sitemap`, `jekyll-seo-tag` |

macOS ships Ruby 2.6 at `/usr/bin/ruby`. It is too old for Jekyll and cannot be
made to work â Jekyll's dependency chain requires Ruby 3.0+. Homebrew's Ruby is
*keg-only*, meaning it is deliberately **not** on your `PATH`, so `ruby -v` in a
normal terminal still reports the old 2.6. That is expected and fine.

The `bin/` scripts handle this for you. If you want the new Ruby on your `PATH`
permanently instead, add this to `~/.zshrc` â optional, and it changes which
Ruby every project on your machine uses:

```bash
export PATH="/opt/homebrew/opt/ruby/bin:$PATH"
```

---

## Commands

| Command | What it does |
|---|---|
| `./bin/serve` | Dev server on :4000 with live reload |
| `./bin/serve --port 4001` | Same, different port â extra flags pass through to Jekyll |
| `./bin/build` | Production build into `_site/` |

Prefer running Jekyll directly? Put Ruby on `PATH` first (see above), then the
usual `bundle exec jekyll serve` works.

### Useful flags

```bash
./bin/serve --drafts        # include _drafts/
./bin/serve --incremental   # faster rebuilds, occasionally stale
./bin/build --baseurl "/glab-compute"   # preview a project-site build
```

If a change does not appear, delete `_site/` and `.jekyll-cache/` and rerun.
Both are gitignored and safe to remove.

---

## Where things live

```
_config.yml              Site settings: title, email, url, baseurl, collections
index.html               Home page â all sections in order
showcase/index.html      Showcase listing + filter buttons
blog/index.html          Blog listing
404.html                 Not-found page

_projects/*.md           One file per showcase entry
_posts/*.md              One file per blog post

_layouts/                default, post, project, page
_includes/               head, analytics, header, footer, project-card, post-card
assets/css/style.css     All styling â plain CSS, no Sass
assets/js/main.js        Nav, scroll reveals, showcase filter
assets/img/              logo.svg (for dark backgrounds), logo-color.svg, favicon.svg

bin/serve  bin/build     Wrappers that set PATH and install gems
.github/workflows/       GitHub Pages deploy
```

`_site/` is generated output. Never edit it â it is overwritten on every build.

---

## Adding a blog post

Create `_posts/YYYY-MM-DD-some-slug.md`. **The date in the filename is
required** and sets the URL.

```markdown
---
title: "Post title"
date: 2026-08-28 09:00:00 +0300
description: "One sentence. Used on the card and for social previews."
tags: [Process, Engineering]
---

Body in Markdown. `##` for section headings â `#` is reserved for the
page title, which is rendered from the front matter above.
```

Reading time, date formatting, prev/next links and the RSS entry are automatic.
It appears at `/blog/`, and the three most recent also appear on the home page.

**Drafts:** put the file in `_drafts/` with no date in the filename. It shows up
under `./bin/serve --drafts` and stays out of production builds.

---

## Adding showcase work

Create `_projects/some-slug.md`. The filename becomes the URL:
`/showcase/some-slug/`.

```markdown
---
title: Project name
client: Client name or sector
kind: Web application       # also generates the filter buttons on /showcase/
year: 2026
order: 1                    # ascending; controls position in the grid
featured: true              # show on the home page (it displays the first 3)
scope: Discovery, build, handover
duration: 4 months
summary: One sentence, shown on the card.
metric_value: "-64%"        # optional headline number
metric_label: What it measures
tags: [TypeScript, PostgreSQL, AWS]
---

## The problem
## What we built
## Result
```

`kind` drives the filter row â reuse an existing value to group with it, or
invent a new one and a button appears automatically with the right count.

Only `title`, `kind` and `summary` are strictly required; the card and page
omit anything you leave out.

**Gotcha:** a filename starting with `_` is ignored by Jekyll. Name it
`draft-project.md`, not `_draft-project.md`, or it will silently never build.

---

## Things you still need to change

1. **Google Analytics:** set `google_analytics` in `_config.yml` to your GA4
   measurement ID. The tag only appears in production builds.
2. **Custom domain:** with the GitHub Actions deploy, set `glabcompute.com` in
   Settings → Pages → Custom domain and point DNS at GitHub Pages. The
   `CNAME` file is kept for reference.

---

## Deploying

Covered in `README.md`. Short version: push to `main` and set
Settings â Pages â Source to **GitHub Actions**. The included workflow builds
with the same Jekyll version and injects `baseurl` automatically, so a project
site at `/glab-compute` works without editing `_config.yml`.

---

## Troubleshooting

**`ruby 2.6 is too old` from a bin script** â Homebrew's Ruby is missing or moved.
Reinstall with `brew install ruby`.

**`bundle: command not found`** â the scripts install Bundler on first run. If it
persists, run `/opt/homebrew/opt/ruby/bin/gem install bundler`.

**`Could not find gem ... in locally installed gems`** â run `./bin/build` once;
it runs `bundle install` when the lockfile and Gemfile disagree.

**Port 4000 already in use** â `./bin/serve --port 4001`, or kill the stray
process with `pkill -f "jekyll serve"`.

**A committed `Gemfile.lock` breaking CI** â it is gitignored on purpose. A lock
generated on Apple Silicon pins `arm64-darwin` gems that do not resolve on
GitHub's x86_64 Linux runners.
