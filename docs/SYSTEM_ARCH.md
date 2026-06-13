# System Architecture

> Portfolio · Mercury Design System · Sumit Kumar Khadanga

---

## Architecture Overview

The portfolio is a **static Single-Page Application (SPA)** with zero backend dependencies for its core functionality. It is deployed to Vercel's global edge network and served as pre-built static assets. An optional lightweight API layer exists solely for the contact form.

```
┌─────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                         │
│                                                                 │
│  ┌─────────────┐   ┌───────────────┐   ┌─────────────────────┐ │
│  │  Vue 3 SPA  │   │  Vue Router   │   │  Composables        │ │
│  │  (Vite)     │◄──│  (Hash-based) │   │  useScrollReveal    │ │
│  │             │   └───────────────┘   │  useTypewriter      │ │
│  └──────┬──────┘                       └─────────────────────┘ │
│         │                                                       │
│  ┌──────▼──────────────────────────────────────────────────┐   │
│  │              Component Layer                             │   │
│  │  NavBar · Hero · About · Projects · Exp · Certs · Foot │   │
│  └──────────────────────────────────────────────────────────┘   │
│                                                                 │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTPS
                         ▼
┌─────────────────────────────────────────────────────────────────┐
│                    Vercel Edge Network                          │
│                                                                 │
│   ┌─────────────────┐          ┌──────────────────────────┐    │
│   │  Static Assets  │          │  Serverless Function     │    │
│   │  (HTML/CSS/JS)  │          │  /api/contact            │    │
│   │  CDN-cached     │          │  (Node.js runtime)       │    │
│   └─────────────────┘          └────────────┬─────────────┘    │
│                                             │                  │
└─────────────────────────────────────────────┼──────────────────┘
                                              │ SMTP / API
                                              ▼
                                   ┌──────────────────┐
                                   │  Resend / Email  │
                                   │  Delivery API    │
                                   └──────────────────┘
```

---

## Component Architecture

The UI is built from **9 single-file Vue components**, each owning its own scoped styles. There is no shared state store (no Vuex/Pinia) — props and composables are sufficient for a static portfolio.

```
App.vue
├── NavBar.vue          # Sticky top bar, scroll-aware opacity
│
├── HeroSection.vue     # Full-viewport, background-image, typewriter
│   └── useTypewriter   # Composable: cycles headline strings
│
├── AboutSection.vue    # Bio + grouped skill chips
│
├── ProjectsSection.vue # Container with scroll-reveal trigger
│   └── ProjectCard.vue # [×4] Expandable feature-list row
│       └── useScrollReveal
│
├── ExperienceSection.vue  # Timeline: single internship entry
│
├── CertSection.vue        # 3-column cert grid
│
├── ContactSection.vue     # Email pill + social links
│
└── FooterBar.vue          # One-line footer, copyright
```

### Data Flow

```
Static JSON (projects.js, certs.js)
         │
         ▼
  ProjectsSection.vue ──── props ───► ProjectCard.vue
  CertSection.vue     ──── props ───► CertCard.vue (inline)
```

No API calls on page load. All content is co-located with the component or imported from `/src/data/`.

---

## Routing Architecture

Vue Router is configured in **hash mode** to ensure compatibility with Vercel's static deployment without needing rewrite rules for deep links.

```javascript
// src/router/index.js
const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', component: HomePage },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (to.hash) {
      return { el: to.hash, behavior: 'smooth' }
    }
    return savedPosition || { top: 0 }
  }
})
```

Navigation links (`#about`, `#projects`, `#contact`) use in-page anchor scrolling orchestrated by the router's `scrollBehavior`.

---

## Build Pipeline

```
Source (Vue SFC / CSS / JS)
         │
         ▼ Vite 5 (ESBuild + Rollup)
         │
         ├── Tree-shaking unused Vue imports
         ├── CSS custom properties inlined
         ├── Font subsetting (woff2 only)
         ├── Image optimisation (sharp plugin)
         │
         ▼
    dist/
    ├── index.html          # ~2 KB
    ├── assets/
    │   ├── main.[hash].js  # ~60 KB gzipped
    │   ├── main.[hash].css # ~8 KB gzipped
    │   └── hero-bg.[hash].jpg  # ~180 KB (WebP preferred)
    └── favicon.ico
```

### Bundle Targets

| Asset | Target Size (gzipped) | Strategy |
|-------|----------------------|----------|
| JS bundle | < 80 KB | No heavy dependencies; Vue 3 tree-shaken |
| CSS | < 12 KB | Token-based; no utility framework |
| Hero image | < 200 KB | Progressive JPEG / WebP |
| Fonts | < 40 KB total | woff2 only, 2 weights per family |

---

## Deployment Architecture

```
git push origin main
        │
        ▼
 Vercel CI/CD Pipeline
        │
        ├── npm ci
        ├── npm run build
        ├── Output: dist/
        │
        └── Deploy to Edge (≈ 30s)
               │
               ├── Global CDN (150+ PoPs)
               ├── Automatic HTTPS (TLS 1.3)
               ├── HTTP/2 push for critical assets
               └── Preview URL per branch/PR
```

`vercel.json` configuration:

```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ],
  "headers": [
    {
      "source": "/assets/(.*)",
      "headers": [
        { "key": "Cache-Control", "value": "public, max-age=31536000, immutable" }
      ]
    }
  ]
}
```

---

## Scroll Animation Architecture

Scroll-triggered reveals use the **Intersection Observer API** — no scroll event listeners, no `requestAnimationFrame` polling.

```
┌─────────────────────────────────────────────────┐
│  useScrollReveal composable                      │
│                                                 │
│  onMounted()                                    │
│      │                                          │
│      ▼                                          │
│  new IntersectionObserver(callback, {           │
│      threshold: 0.15,                           │
│      rootMargin: '0px 0px -60px 0px'           │
│  })                                             │
│      │                                          │
│      ▼ fires when element enters viewport       │
│  el.classList.add('is-revealed')               │
│      │                                          │
│      ▼ CSS transition takes over               │
│  opacity: 0 → 1  (600ms ease)                  │
│  transform: translateY(24px) → 0  (600ms ease) │
└─────────────────────────────────────────────────┘
```

Each section registers its own observer on mount and disconnects on unmount — no memory leaks.

---

## Performance Targets

| Metric | Target | Strategy |
|--------|--------|----------|
| LCP | < 1.8s | Hero image preloaded via `<link rel="preload">` |
| CLS | < 0.05 | Font `size-adjust` + `font-display: swap` |
| FID / INP | < 100ms | No heavy JS on main thread at load |
| Lighthouse | ≥ 95 all | Audited on every production build |

---

*Architecture maintained by Sumit Kumar Khadanga*
