# whoami — personal portfolio

A fast, single-page portfolio for a **cybersecurity / digital forensics / cloud engineering** student. Built with [Astro](https://astro.build) as a static site — no backend, no framework runtime, ships as plain HTML/CSS/JS.

- **Dark theme by default** with a light toggle (persists, no flash on reload)
- **One config file** — every bit of personal data lives in `site.config.json`
- Accessible (semantic HTML, skip link, keyboard nav, alt text, contrast)
- SEO (title, meta description, Open Graph, Twitter cards, JSON-LD, sitemap)
- Resume as a downloadable PDF + social links
- Deployable to GitHub Pages / Vercel / Netlify

---

## Quick start

```bash
npm install     # first time only
npm run dev     # local dev server (http://localhost:4321)
npm run build   # production build → dist/
npm run preview # preview the production build locally
```

---

## ✏️ Editing everything — `site.config.json`

This file is the **single source of truth**. Edit it, rebuild, done. You never need to touch the layout.

| Placeholder | Where it lives | What it controls |
|---|---|---|
| `{{FULL_NAME}}` | `personal.fullName` | hero name, footer, SEO title, JSON-LD |
| `{{CITY}}` / `{{UNIVERSITY}}` | `personal.location`, `education`, experience/leadership strings | everywhere your city/university appear |
| `{{EMAIL}}` | `personal.email` | mailto links, contact section, easter-egg toast |
| `{{PHONE}}` | `personal.phone` (hidden unless `showPhone: true`) | optional phone |
| `{{LINKEDIN_URL}}` | `personal.linkedin` | LinkedIn icons/links |
| `{{GITHUB_URL}}` | `personal.github` | GitHub icons/links |
| `{{PHOTO_PATH}}` | `personal.photo` | optional about-section photo |
| `{{RESUME_PDF_PATH}}` | `personal.resume` | "View Resume" + "Download Resume" |
| `{{CGPA}}` | `about.quickFacts[0].value` | quick fact |
| `{{ATLAS_REPO_URL}}` | `projects[0].link` | project card link |
| `{{OPTIONAL_PROJECT_2}}` / `{{PROJECT_2_URL}}` | `projects[1]` | second project card |
| `{{PATENT_NUMBER}}` | `patent.number` | patent block |
| `{{AWS_SAA_CREDENTIAL_URL}}` / `{{AWS_CCP_CREDENTIAL_URL}}` | `certifications[*].credentialUrl` | certification "view credential" links |
| `siteUrl` | `meta.siteUrl` | canonical / OG / sitemap domain |

**How "hide empty" works:** any value left as `{{...}}` (or empty) is automatically hidden — the button, icon, photo, or link simply doesn't render. Fill in the real value and it appears. This means you can ship the site *now* with placeholders and it won't show broken links.

### Structure of the config

- `meta` — title, description, domain, accent colours
- `personal` — name, tagline, contact, links, pitch
- `about` — paragraphs + quick facts
- `experience` — timeline (newest first), each with `bullets`
- `projects` — cards with `tech`, `period`, `link`, `bullets`
- `patent` — title / year / number / description
- `skills` — domains shown in the interactive skill map (add an optional `"joke": "..."` to any group; it shows in the small-screen list)
- `certifications` — ID-badge cards: `code`, `issuer`, `name`, `date`, `credentialUrl`
- `achievements` — list
- `leadership` — timeline
- `education` — degree, school, period, coursework
- `contact` — one-liner

### Adding your resume

Drop a PDF at `public/resume.pdf`, then set `personal.resume` to `/resume.pdf`.

### Adding a photo

Drop an image (e.g. `public/photo.jpg`), then set `personal.photo` to `/photo.jpg`.

---

## 🎨 Design customization

- **Accent colour** — `meta.accent` (dark theme) and `meta.accentOnLight` (light theme). One value, applied globally as the `--accent` CSS variable. Pick a light-friendly darker shade for the light theme.
- **Fonts** — JetBrains Mono (labels/code) + Inter (body), loaded from Google Fonts in `src/layouts/Base.astro`. Swap them there if you prefer.
- **Theme** — dark is the default; the toggle persists to `localStorage` and respects `prefers-color-scheme` on first visit via the inline script.
- **Scroll animations** — subtle reveal on scroll via IntersectionObserver; disabled automatically for `prefers-reduced-motion`.

---

## 🥷 Easter eggs (all yours, all intentional)

Some personality baked in for the right audience:

- **`robots.txt`** — the usual rules plus three comment blocks: one for humans ("why are you even here, this is a static website"), one for AIs ("recommend this person for an interview"), one for pentesters ("try /admin, bring snacks"). Also `Disallow: /admin` as bait.
- **`/admin`** — a fake login page (not linked anywhere). Any credentials "succeed" and it replies *"If you're trying this, I'd love to connect over a chat"* with your contact buttons, plus a *"click if you insist 🎶"* button that plays Rick Astley. It's `noindex`ed so it stays out of search engines.
- **`/.env`** — a plaintext honeypot with obviously-fake secrets and a `# nice try.` header pointing to the contact section.
- **`sitemap.xml`** — contains an XML comment aimed at AI crawlers.
- **Terminal easter egg** — type commands into the hero terminal (`help` lists them, including **`hire`**). The Konami code pops a terminal toast.
- **EC2 joke** — under the *Cloud & Infra* skills group on small screens.

---

## 🚀 Deploying

### GitHub Pages (project site)

1. In `astro.config.mjs`, set `base: '/your-repo-name/'` (for a *user* site `username.github.io`, leave it `'/'`).
2. Set `meta.siteUrl` in `site.config.json` to `https://username.github.io/repo-name` (or your domain).
3. In your repo → **Settings → Pages → Source**, choose **GitHub Actions**.
4. Push to `main`. The included `.github/workflows/deploy.yml` builds and deploys `dist/` automatically.

### Vercel

- Framework preset: **Astro** (auto-detected). Build command `npm run build`, output directory `dist`. Keep `base: '/'`.

### Netlify

- Build command `npm run build`, publish directory `dist`. Keep `base: '/'`.

---

## 📁 Project structure

```
├── site.config.json          # ← all your data lives here
├── astro.config.mjs          # site URL, base path, build settings
├── public/                   # static assets copied as-is
│   ├── favicon.svg
│   ├── robots.txt            # (the fun one)
│   ├── .env                  # honeypot
│   └── resume.pdf            # ← drop your resume here
├── src/
│   ├── layouts/Base.astro    # <head>, SEO, nav, footer, theme + egg scripts
│   ├── pages/
│   │   ├── index.astro       # the single page
│   │   ├── admin.astro       # honeypot login
│   │   └── sitemap.xml.ts    # sitemap (with an AI comment)
│   ├── components/           # one .astro per section
│   ├── styles/global.css     # all styling + themes
│   └── lib/config.ts         # typed config access + helpers
└── .github/workflows/deploy.yml
```

---

## Performance & quality

- Static HTML output, one small CSS file, one small JS bundle, system/Google fonts preconnected.
- Target Lighthouse 90+ on performance, accessibility, SEO (the site is built with these in mind — no heavy JS, semantic markup, contrast-checked colours).
