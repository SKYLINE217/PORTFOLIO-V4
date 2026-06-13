# Sumit Kumar Khadanga — Portfolio

> **Cybersecurity Engineer · Digital Forensics · Malware Analysis**  
> A dark-mode command-center portfolio built with the Mercury design system.

---

## Overview

This portfolio is a single-page, fully animated web application that showcases Sumit's work in cybersecurity, memory forensics, and secure software development. It follows the **Mercury design system** — a cinematic, dark-mode aesthetic inspired by command centers and twilight dashboards.

**Live at:** `https://sumit-khadanga.vercel.app` *(deploy target)*  
**Repository:** `https://github.com/SKYLINE217/portfolio`

---

## What's Inside

```
portfolio/
├── index.html              # Entry point — shell + meta tags
├── src/
│   ├── main.js             # App bootstrap, router init, scroll orchestration
│   ├── router/
│   │   └── index.js        # Vue Router config (hash-based, SPA)
│   ├── components/
│   │   ├── NavBar.vue       # Sticky translucent nav with ghost pill button
│   │   ├── HeroSection.vue  # Full-viewport hero with atmospheric background
│   │   ├── AboutSection.vue # Bio, skill tags, and summary
│   │   ├── ProjectCard.vue  # Reusable project entry with hover reveal
│   │   ├── ProjectsSection.vue
│   │   ├── ExperienceSection.vue
│   │   ├── CertSection.vue
│   │   ├── ContactSection.vue
│   │   └── FooterBar.vue
│   ├── composables/
│   │   ├── useScrollReveal.js   # Intersection Observer reveal animations
│   │   └── useTypewriter.js     # Typewriter effect for hero headline
│   ├── assets/
│   │   ├── fonts/               # arcadiaDisplay & arcadia woff2 files
│   │   ├── images/
│   │   │   └── hero-bg.jpg      # Atmospheric desk-in-landscape photograph
│   │   └── icons/               # SVG icons (GitHub, LinkedIn, email)
│   └── styles/
│       ├── tokens.css       # All CSS custom properties (colors, type, spacing)
│       ├── base.css         # Reset, root styles, scrollbar
│       └── animations.css   # Keyframes, transition classes
├── public/
│   └── favicon.ico
├── docs/
│   ├── README.md            # ← You are here
│   ├── SYSTEM_ARCH.md
│   ├── BACKEND.md
│   ├── SECURITY.md
│   └── TECH_STACK.md
├── package.json
├── vite.config.js
└── vercel.json
```

---

## Quick Start

### Prerequisites

- Node.js ≥ 18.x
- npm ≥ 9.x

### Install & Run

```bash
# Clone
git clone https://github.com/SKYLINE217/portfolio.git
cd portfolio

# Install dependencies
npm install

# Start dev server (hot-reload on http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

### Deploy to Vercel

```bash
npm install -g vercel
vercel --prod
```

The `vercel.json` at the project root handles SPA routing rewrites automatically.

---

## Design System — Mercury

This portfolio is the reference implementation of the **Mercury** design language. Every visual decision traces to a token.

| Layer | Token | Value |
|-------|-------|-------|
| Page background | `--color-midnight-slate` | `#1e1e2a` |
| Deep background | `--color-deep-space` | `#171721` |
| Interactive surface | `--color-graphite` | `#272735` |
| Primary text | `--color-starlight` | `#ededf3` |
| Secondary text | `--color-silver` | `#c3c3cc` |
| Borders & dividers | `--color-lead` | `#70707d` |
| Primary CTA only | `--color-mercury-blue` | `#5266eb` |

**Typography:** `arcadiaDisplay` (headlines, weight 360–530) + `arcadia` (body, UI, weight 360–480).

Full token reference → [`src/styles/tokens.css`](../src/styles/tokens.css)  
Full design rationale → [`DESIGN.md`](./DESIGN.md)

---

## Sections

| Section | Purpose |
|---------|---------|
| **Hero** | Full-viewport atmospheric image, typewriter headline, CTA to contact |
| **About** | Professional summary, skill chips grouped by domain |
| **Projects** | Interactive feature list — WinVolAuto, CTF Decoder, Fraud Detection, Blockchain Credentials |
| **Experience** | Timeline entry — Edureka cybersecurity internship |
| **Certifications** | Google Cloud, Edureka, Cisco Networking Academy |
| **Contact** | Email link + GitHub + LinkedIn |

---

## Animations

All animations are orchestrated, not scattered:

- **Page load:** Staggered fade-in of nav → hero text → hero CTA (200ms steps)
- **Scroll reveals:** Intersection Observer triggers a single `translate-Y + opacity` entrance per section
- **Hover:** Project rows "light up" — background shifts `--color-graphite`, accent border appears on left edge in `--color-mercury-blue`
- **Typewriter:** Hero sub-headline cycles through roles: `Cybersecurity Engineer` → `Memory Forensics` → `CTF Solver`
- **Reduced motion:** All keyframe animations are wrapped in `@media (prefers-reduced-motion: no-preference)`

---

## Environment Variables

No secrets are required for the static portfolio. If you extend it with a contact form API, set:

```env
# .env.local
VITE_CONTACT_API_URL=https://your-api-endpoint.com/contact
VITE_RECAPTCHA_SITE_KEY=your_site_key_here
```

---

## Contributing

This is a personal portfolio. Issues and PRs for bug fixes are welcome. For design changes, open a discussion first — every visual decision is intentional.

---

## License

MIT. Attribution appreciated but not required.

---

*Built by Sumit Kumar Khadanga · BT22GCS213 · NIIT University*
