# SB33 · Simpages

A minimal dark personal homepage with links to the blog, GitHub, X and email, a real GitHub contribution chart, a random quote and site uptime. Static HTML, CSS and JavaScript; no build step or runtime dependencies.

Live: [milky.isroot.in](https://milky.isroot.in/). [中文](README.md)

## Preview

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open [http://127.0.0.1:4173](http://127.0.0.1:4173). Opening `index.html` directly uses the built-in defaults; loading `config.json` requires HTTP.

## Configure

Edit `config.json`. `heading.mainTitle` controls the heading; `heading.subTitle` and `bio` form the biography. `name` and `displayName` identify the owner. `pageTitle`, `seo` and `url` control metadata. `socials` defines link order, labels, icons, URLs and `enabled` flags. Use `github.username` for the chart and `github.showContributions: false` to hide it without making an image request.

Supported icons: `blog`, `github`, `x`, `email`, `telegram`, `youtube`, `instagram`, `linkedin`, `discord`, `website`. Unknown icons use the website icon. HTTP, HTTPS and mailto links are accepted. Telegram starts disabled; supply your own URL before enabling it.

The dark theme accepts three- or six-digit hex values in `primaryColor`, `backgroundColor`, `textColor`, `secondaryColor` and `borderColor`. There is no theme switch.

The HTML includes a complete static profile and metadata for JavaScript-free visits. When changing identity or links, update the static content in `index.html` and `DEFAULT_CONFIG` in `script.js` as well; tests check consistency. Domain changes also require updating `CNAME`, `robots.txt` and `sitemap.xml`.

The biography is empty by default. `hitokoto.enabled` controls the quote and its request; `hitokoto.customQuotes` accepts `content` and `author` entries, merged with `quotes.json`. One quote is selected per visit, with a readable fallback for a failed, timed-out or empty collection. `site.startDate` controls the live uptime; an empty string hides it. The original `2026-02-08` start date retains its UTC-midnight interpretation; explicit timezone offsets are also supported. Legacy wallpaper and `cardBackground` settings are no longer used. The legacy `title` field still works when `heading.mainTitle` is absent.

## Loading and accessibility

The profile is visible immediately. Configuration failures and requests lasting more than four seconds fall back to built-in defaults. The independent `ghchart.rshah.org` image falls back to a GitHub link after an error or eight-second timeout. That link is also present without JavaScript.

Small screens use two link columns and an independently scrollable chart, initially showing recent activity. Keyboard focus, 44px touch targets and reduced motion are supported. There are no full-page loading overlays, wallpaper requests, particles or looping animations. Quotes appear without a typing effect, and the counter does not announce every second to screen readers. With JavaScript disabled, a default quote and the site's start date remain visible.

## Verify

```sh
node --check script.js
node --test tests/site.test.cjs
```

Tests cover static/default configuration parity, canonical URLs, structured data, configuration failure, disabled and invalid links, chart states, quote opt-out and recovery, and uptime date boundaries.

## Deploy

Use GitHub Pages **Deploy from a branch**, the `main` branch and repository root. Keep the current `CNAME` (`milky.isroot.in`). No new deployment workflow is required.

Commit `PRODUCT.md`, `DESIGN.md`, `.impeccable/design.json` and `.impeccable/surfaces/`. Local screenshots and verification artifacts belong in the ignored `.impeccable/review/` directory.

## License

[MIT](LICENSE) · Copyright (c) 2026 shanbei2033
