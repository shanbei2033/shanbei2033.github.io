---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["styles.css","script.js"]
---

# Homepage redesign

Target: index.html. Mode: Persuade. Audience and factual identity are recorded in PRODUCT.md.

## Direction contract

THESIS: A personal calling card that lets visitors recognize SB33 and open the blog, GitHub, X, or email immediately. The owner explicitly selected the classic minimal convention over more experimental compositions.

OWN-WORLD: Plain #0B0E13 ground; #F2F4F7 primary text, #A2ACBA secondary text, #8CBFFF accent, and subtle full-width separators. System sans-serif and an account identifier in monospace. Flat surfaces, no decorative imagery, glass, gradients, or icon tiles.

STORY: Read SB33, recognize @shanbei2033, choose a clearly labeled destination, read a quote, and optionally inspect the genuine GitHub contribution history. The footer retains the site's uptime.

FIRST VIEWPORT: One centered column at most 720px wide. The 80px name (56px on mobile) and account sit above four compact icon-and-text links. A short quote follows, then a quiet contribution strip below a separator; the official domain and site uptime close the page. Small screens use two link columns and a separately scrollable contribution image. The authored moment is one short, already-visible entrance; hover and keyboard focus underline links.

FORM: seed: none (pinned). User selected “经典极简名片” and “由你细化”, then explicitly approved implementation of the detailed plan: “深色纯底、居中排版、清晰的个人身份与访问入口”.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Acceptance

Inspect 360, 390, 768, 1280 and 1440px widths. The profile must remain usable with no JS or failed configuration. Contribution failure/timeout produces a GitHub fallback, and the disabled flag suppresses its network request. Check keyboard focus, 200% zoom, reduced motion, static metadata, and the existing links. No raster artwork is needed. Build directly in code; the approved plan is the composition contract.
