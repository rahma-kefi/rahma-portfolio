# Changelog

## [1.0.0] – 2026-10-09

### Added
- **`Experience` section** — vertical timeline with two internships: SIMAC Tunisie (Jul–Aug 2026) and Excellia Solutions (Aug 2025), each with role, company, dates, impact bullets, and tech tags
- **`About` section** — short first-person bio derived from CV summary; separate from the hero
- **`Skills` section** — 9 grouped cards (Languages, Backend, Frontend, AI/LLM, Databases, Security, Cloud, Tools, Embedded); no fake percentage bars
- **`Education` section** — three entries (Engineering Degree, Preparatory Cycle, Baccalaureate) plus spoken-language block (Arabic, French, English, Spanish)
- **AIOps Copilot project card** — added in-progress badge; Delivery Management System card added
- **`script.js`** — mobile nav toggle (with Escape-key close), IntersectionObserver scroll-reveal, `prefers-reduced-motion` fallback, active nav-link highlighting on scroll
- **`favicon.svg`** — "RK" monogram in white on teal rounded square
- **`robots.txt`** — allows all crawlers
- **`data/cv.json`** — structured CV data as single source of truth

### Changed
- **`index.html`** — full rewrite preserving all existing content:
  - Hero section (`#hero`): updated eyebrow/subtitle/bio; 4 CTAs (View Projects, Get in Touch, GitHub icon, Download CV icon); LinkedIn icon present but marked TODO
  - Nav: 7 links (About, Experience, Projects, Skills, Education, Contact, ↓ CV)
  - All dev/teaching HTML comments removed (they were internal notes, not content)
  - `#about` was the hero — split into `#hero` + `#about`
  - Projects reordered: TenderAI → AIOps Copilot → BursaTn → Internship Platform → Delivery App
  - BursaTn card: added detail about 6-VM setup and 2-second failover
  - Contact section: social links now styled as pill buttons with icons; Download CV button added
  - SEO: `<title>`, `<meta name="description">`, `<meta name="author">`, Open Graph tags
- **`style.css`** — full rewrite preserving teal colour palette:
  - CSS custom properties (`--primary`, `--text`, `--border`, `--surface`, `--bg`, etc.)
  - **Dark mode** via `@media (prefers-color-scheme: dark)`
  - Timeline styles for Experience
  - Skills grid (auto-fill columns, no max constraint)
  - Education cards with year column
  - Mobile hamburger nav (hidden at ≤768 px, `is-open` toggle)
  - Card hover: `translateY(-2px)` + teal border + subtle shadow
  - `h2::after` teal underline accent on all section headings
  - Responsive breakpoints: 768 px (nav), 640 px (sections padding, single-column grids, edu card)

### Removed
- All `<!--...-->` HTML teaching comments (internal scaffolding, not user-visible content)
- Placeholder `your.email@example.com` string (replaced with `TODO@example.com` awaiting real value)
- Placeholder `your-profile` LinkedIn URL (replaced with `#` + TODO comment)

---

## TODO — Complete Before Going Live

| # | Item | Where |
|---|------|--------|
| 1 | **Replace email placeholder** with your real email | `index.html` (2 occurrences: mailto link + text), `data/cv.json` |
| 2 | **Replace LinkedIn URL** (`href="#"`) with your real LinkedIn profile URL | `index.html` (2 occurrences: hero icon + contact section), `data/cv.json` |
| 3 | **Add `cv.pdf`** — copy `Rahma_Kefi_CV_EN.pdf` → `cv.pdf` in the project root. This wires the Download CV button. | Project root |
| 4 | **Update Open Graph `og:url`** with your live site URL | `index.html` `<head>` |
| 5 | **Add `og:image`** — a 1200×630 px screenshot or banner for social sharing | `index.html` `<head>` + add the file to the root |
| 6 | No certifications found in CV — if you earn any, add them under the Education section | `index.html`, `data/cv.json` |
| 7 | TenderAI GitHub link — confirm `github.com/rahma-kefi/TenderAI` is public before going live | `index.html` projects section |

---

## Deploy Instructions

### GitHub Pages (free, simplest)
1. Push the project folder to a GitHub repository (e.g. `rahma-kefi.github.io` for a user page, or any repo for a project page).
2. Go to **Settings → Pages → Source → Deploy from a branch** → select `main` / `root`.
3. Your site will be live at `https://rahma-kefi.github.io/` (user page) or `https://rahma-kefi.github.io/<repo-name>/`.
4. Update the `og:url` meta tag with the live URL.

### Netlify (drag-and-drop, 2 minutes)
1. Go to [netlify.com](https://netlify.com) → **Add new site → Deploy manually**.
2. Drag the entire project folder (excluding `node_modules`, `.git`) onto the Netlify drop zone.
3. Done — Netlify assigns a `*.netlify.app` URL immediately.
4. Optionally connect your custom domain in **Domain settings**.

### Vercel (CLI)
```bash
npm i -g vercel
cd rahma-portfolio
vercel --prod
```
Vercel will detect a static site and deploy it. No config file needed.

> **Note:** This is a pure HTML/CSS/JS site with no build step. Any static host works as-is.
