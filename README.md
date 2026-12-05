# NexTech Academy: static website

NexTech Academy teaches AI and programming in Mansoura, Egypt. It is part of **AJYAL (أجيال)**, a broader community for learning, life skills, religious lessons, workshops and local initiatives. NexTech Juniors introduces younger learners to coding through stories and blocks. NexTech Teens uses practical projects to develop programming and responsible AI use. The site serves families exploring a course and schools making enquiries.

## The first course

The preview lists an in-person beginner course for ages **12–15** at **1,200 EGP**. Students bring a laptop and attend two 90-minute sessions per week for four weeks (eight sessions, 12 hours). They practise checking AI answers, learn events and conditions, build an interactive project, then test it with a peer and explain how it works. A project the learner can demonstrate gives families a concrete way to judge progress.

Parents, guardians and authorised school representatives apply through [Join Us](join.html#apply). Applying is free. The academy says it will follow up when dates and venue are confirmed. The form requests adult contact details and asks families to leave out the child's full name and other private information.

## Project references

- [Brand and design brief](docs/Brand-Design.md) covers brand relationships, audience, voice, identity and creative direction.
- [Arabic launch strategy](docs/NexTech_Academy_Full_Launch_Strategy_2026-2027.md) records the pilot assumptions, budget, acquisition plan, readiness decisions and measures of success.
- [Programs](programs.html), [Join Us](join.html) and [site configuration](js/config.js) give the current course description, fee and enquiry settings. The site uses plain HTML, CSS and JavaScript with no build step.

## Run locally
```bash
cd NexTech
npx serve .                      # or: python3 -m http.server 8080
# open the URL it prints (e.g. http://localhost:3000)
```
Open it through a server (not `file://`) so the Social Studio can export PNGs.

## Pages
| Page | Audience | Purpose |
|---|---|---|
| `index.html` | Public | Hero (official artwork), promise, programs, parent strip |
| `programs.html` | Public | Four-week course plan for ages 12–15 and future program concepts |
| `community.html` | Public | AJYAL community, including NexTech Juniors and NexTech Teens |
| `parents.html` | Public | Safeguarding, practical course outcomes, FAQ |
| `join.html` | Public | 1,200 EGP fee, application form for ages 12–15 and school enquiries, and contact channels |
| `enroll.html` | Redirect | Legacy application link that opens the form on Join Us |
| `admin.html` | Team | Directory for Brand Kit, Social Studio, Business Model and Launch Plan |
| `brand.html` | Team | Logos (SVG + PNG), colour tokens, type, visual rules, cover kit, asset specs |
| `studio.html` | Team | Post/cover/thumbnail maker at exact platform sizes (PNG), caption blueprint |
| `business.html` | Team | Business model: decisions, model canvas, funnel, timeline check, channels, cohort calculator, competitors, pillars, asset audit |
| `launch.html` | Team | Launch-gate checklist, roadmap, three launch phases, KPIs, risks |

English ⇄ Arabic (RTL) toggle in the header, or add `?lang=ar` to a URL. Translations live in `js/i18n.js`. Public Arabic copy is written in Egyptian Arabic and never uses "مراهقين" (brief rule).

## Before going live: edit `js/config.js`
1. Replace the placeholder mailbox (`hello@example.com`). The configured endpoint is empty, so submitting currently opens a draft that the visitor must send. Phone, WhatsApp, Facebook and Instagram are configured in `js/config.js`.
2. `formEndpoint`: a Formspree / Getform / similar URL so the waitlist submits in-page. Empty = opens the visitor's email app.
3. `phone` / `whatsapp` / `social`: review the public contact details. Use an Egyptian mobile number or an international number with `+` for `phone`, digits with country code for `whatsapp`, and HTTPS URLs for `social.facebook` and `social.instagram`. Empty channels display “Coming soon” on Join Us.
4. `preLaunch`: **keep `true` until the name is legally cleared** (brand manual p.24). It shows a preview banner and adds `noindex`. Set `false` at launch. Team pages are always `noindex`.

## Deploy
Any static host: GitHub Pages, Netlify, Cloudflare Pages, Vercel. Upload the folder as is. Team pages are *hidden, not secured*; put them behind host-level access control before deploying publicly, because `business.html` contains internal strategy.

## Brand assets
- `assets/img/hero-primary.jpg`: official hero from the PDF, "PRIMARY BRAND — HERO" label and baked-in white corners removed.
- `assets/brand/`: logo lockups as SVG (brand font embedded) and PNG. Working files; replace with the final masters after name clearance.
- `assets/social/`: master covers (YouTube 2560×1440 with art inside the 1546×423 safe area, Facebook 1640×624, website 1920×640). File names follow `NexTech_platform_asset_topic_YYYYMMDD_v01.ext`.
- `assets/fonts/`: Plus Jakarta Sans and Cairo, self-hosted (no Google Fonts request; better privacy and offline use).
- The tagline is deliberately never translated or altered.

## Data honesty
The business page separates confirmed facts (with sources) from recommendations and assumptions. The cohort calculator starts blank. The advertised course fee is 1,200 EGP. Conversion, costs and profitability still require actual cohort data. The launch checklist saves progress in the current browser only. Competitor notes and school dates were checked on public pages on 17 Nov 2026 and must be re-verified before use.

## Still needed (not in this build)
Privacy Policy and Parental Consent pages (legal review), confirmed course schedule and venue, analytics (child-safe consent approach), final logo masters.
