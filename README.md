# RAIT ACM-W — Redesigned Website

A UX-focused redesign of the RAIT ACM-W student chapter website, built with
React, Vite, and Tailwind CSS. This preserves the chapter's identity, content,
and page structure while improving storytelling, visual hierarchy, event
presentation, and navigation — informed by patterns from other strong ACM
chapter websites (USICT, UCLA ACM, PICT, DBIT, ACM SRM).

## Tech Stack

- **React 19 + Vite** — fast dev/build tooling
- **Tailwind CSS 3** — utility-first styling with a custom ACM purple/lavender theme
- **Framer Motion** — scroll-triggered and hover animations
- **React Router v6** — client-side routing
- **Lucide React** — icon set

No backend — all content is static mock data in `src/data/`.

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`.

## Build

```bash
npm run build
npm run preview
```

## Folder Structure

```
raitw-acm/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Navbar.jsx        # Sticky nav, active indicator, mobile menu
│   │   ├── Hero.jsx          # Home hero (original concept preserved)
│   │   ├── ImpactStats.jsx   # Animated impact statistics
│   │   ├── DomainCard.jsx    # Interactive domain cards
│   │   ├── EventCard.jsx     # Event showcase cards
│   │   ├── TeamCard.jsx      # Team member cards w/ social links
│   │   ├── GalleryGrid.jsx   # Masonry gallery + lightbox
│   │   ├── Footer.jsx        # Redesigned multi-column footer
│   │   ├── Layout.jsx        # Navbar + Footer wrapper
│   │   ├── PageHeader.jsx    # Reusable internal page banner
│   │   └── ScrollToTop.jsx   # Scroll restoration on route change
│   ├── data/
│   │   ├── events.js
│   │   ├── domains.js
│   │   ├── team.js
│   │   ├── stats.js
│   │   └── gallery.js
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── About.jsx
│   │   ├── Domains.jsx
│   │   ├── Events.jsx
│   │   ├── Team.jsx
│   │   ├── Gallery.jsx
│   │   └── Contact.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── tailwind.config.js
├── vercel.json
└── package.json
```

## Deploying to Vercel

**Option A — Vercel CLI**

```bash
npm install -g vercel
vercel login
vercel
```

Follow the prompts (framework preset: **Vite**, build command: `npm run build`,
output directory: `dist`). Run `vercel --prod` to deploy to production.

**Option B — Git integration**

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects the Vite preset. Confirm:
   - Build command: `npm run build`
   - Output directory: `dist`
4. Click **Deploy**.

The included `vercel.json` adds an SPA rewrite rule so all routes
(`/about`, `/events`, etc.) resolve correctly on direct load/refresh.

## Replacing Mock Content

- Swap Unsplash/placeholder image URLs in `src/data/*.js` with real chapter photography.
- Update `src/data/team.js` with actual member names, roles, and headshots.
- Update contact details in `src/components/Footer.jsx` and `src/pages/Contact.jsx`.
- The contact form in `Contact.jsx` is a static UI demo (no backend) — wire it to
  a form service (e.g. Formspree, EmailJS) or a serverless function when ready.
