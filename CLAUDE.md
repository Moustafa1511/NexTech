# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

NexTech Academy is a bilingual (English / Egyptian Arabic, RTL) static marketing site for an AI and coding academy in Mansoura, Egypt. It is part of the wider **AJYAL (أجيال)** community brand. Plain HTML, CSS and vanilla JS: there is no build step, package.json, linter, formatter or test suite. `AGENTS.md` and `README.md` hold further conventions and page-by-page purposes.

## Commands

```bash
npx serve .                       # or: python3 -m http.server 8080
```

Always preview over HTTP, not `file://` (Social Studio PNG export needs it). Verification is manual: check each changed page at desktop and mobile widths, toggle Arabic and check RTL, and exercise the affected interaction (mobile menu, form validation, PNG export in `studio.html`). Pushing to `main` deploys the whole repository root to GitHub Pages (`.github/workflows/static.yml`), so every file in the repo is publicly served.

## Architecture

**Every page is a root `*.html` file** with the same script tail, loaded in this order (order matters):

```html
<script src="js/config.js"></script>   <!-- window.NEXTECH settings -->
<script src="js/layout.js"></script>   <!-- injects header + footer, nav state, robots meta -->
<script src="js/i18n.js"></script>     <!-- Arabic layer, runs last so it translates the injected markup -->
<script src="js/<page>.js"></script>   <!-- optional page script -->
```

- **`js/config.js`** is the single place for business settings: `preLaunch`, `formEndpoint`, `contactEmail`, `phone`, `whatsapp`, `social`. `layout.js`, `form.js` and `join.js` read it. `preLaunch: true` makes `layout.js` inject `noindex, nofollow` on any page without its own robots meta.
- **`js/layout.js`** builds the shared header/footer. The nav is one array; the active link comes from `<body data-page="...">`. A new page needs a `data-page` value, plus an entry in the nav array if it is public. Admin/team pages are linked only from `admin.html`.
- **i18n model (`js/i18n.js`)**: English is the source text in the HTML. Arabic lives only in the `AR` dictionary in `i18n.js`, keyed by dotted names. Elements opt in with `data-i18n="key"` (replaces `innerHTML`, so Arabic values can contain markup such as `<em>`). Attributes use `data-i18n-attr="alt:key;placeholder:key2"`. The page title uses `<body data-title-key="title.xxx">`. Scripts that produce text at runtime call `window.nxT(key, englishDefault)` and re-render on the `nextech:lang` document event. Language is chosen from `?lang=ar|en`, then `localStorage['nextech.lang']`, then `navigator.language`. The English text in the markup is stored in `data-en` so toggling back restores it.
- **Page scripts** are small and page-specific: `form.js` (application form on `join.html`: validation, honeypot field `website`, POSTs JSON to `formEndpoint`, or falls back to a prefilled `mailto:`), `join.js` (reveals contact links only when the configured destination is valid), `studio.js` (canvas-drawn brand posts exported with `toBlob`), `launch.js` (checklist state in `localStorage`), `business.js` (cohort calculator), `hero.js` (pointer parallax on the home hero).
- **`enroll.html`** is a legacy redirect to `join.html#apply`. Keep it.
- **Styling**: all tokens and components are in `css/styles.css` (CSS custom properties in `:root`). RTL relies on logical properties (`inset-inline-start`, `margin-inline`) and `html[lang="ar"]` overrides, so use logical properties for new rules. Fonts are self-hosted from `assets/fonts` and declared in `css/fonts.css`. Latin uses Plus Jakarta Sans and Arabic uses Cairo.

## Content and brand rules

These come from `docs/Brand-Design.md` and `README.md`. Read them before changing copy.

- The tagline **"The Next Generation of Intelligence."** (with the final period) is never translated or altered.
- Wordmark is "Nex**Tech**" + "ACADEMY" (never "AI Academy"). Use AJYAL naming for community content (the repo was renamed from AGYAL) and NexTech for the technology programs (NexTech Juniors, NexTech Innovators).
- Public Arabic is accessible Egyptian Arabic, and never uses "مراهقين".
- Keep course facts consistent across `index.html`, `programs.html`, `join.html`, `parents.html`, `js/i18n.js` and the meta descriptions: ages 12–15, 1,200 EGP, two 90-minute sessions a week for four weeks (eight sessions, 12 hours). The application form asks families not to include the child's full name.
- `business.html`, `launch.html`, `brand.html`, `studio.html` and `admin.html` are internal. They are `noindex` but not access-controlled, so they are publicly reachable once deployed.
- `docs/` and `NexTech Plans/` are reference material (brand brief, Arabic launch strategy, original PDFs), not site code.

## Commits

Short, action-led subjects such as `Add …`, `Update …`, `Rename …`. Pull requests should list the pages changed and the manual checks performed, and include screenshots for visible layout changes.
