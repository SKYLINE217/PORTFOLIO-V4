# Tech Stack

> Portfolio · Full Technology Reference · Sumit Kumar Khadanga

---

## Stack at a Glance

```
Frontend Framework   Vue 3 (Composition API)
Build Tool           Vite 5
Styling              Vanilla CSS — Mercury Design System tokens
Animations           CSS keyframes + Intersection Observer API
Routing              Vue Router 4 (hash mode)
Deployment           Vercel (Edge CDN + Serverless Functions)
Contact API          Vercel Serverless Function + Resend
Runtime (API)        Node.js 20.x
Version Control      Git + GitHub
CI/CD                Vercel GitHub Integration (auto-deploy on push)
```

---

## Frontend

### Vue 3 — Composition API

**Why Vue 3?**  
Vue 3's Composition API (`<script setup>`) gives a clean, function-based mental model that maps well to the composable-heavy architecture used here (`useScrollReveal`, `useTypewriter`, `useContactForm`). Vue's scoped styles eliminate CSS leakage without a utility framework. The bundle is smaller than React + ecosystem equivalents for this use case.

```vue
<!-- Example: ProjectCard.vue structure -->
<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal'

const props = defineProps({
  title: String,
  stack: Array,
  description: String,
  link: String,
})

const cardRef = ref(null)
useScrollReveal(cardRef)
</script>

<template>
  <article ref="cardRef" class="project-card reveal-target">
    <!-- ... -->
  </article>
</template>

<style scoped>
.project-card {
  border-bottom: 1px solid var(--color-lead);
  padding-block: var(--spacing-24);
  /* Mercury: elevation via color, not shadow */
  transition: background-color 180ms ease;
}
.project-card:hover {
  background-color: var(--color-graphite);
  border-left: 2px solid var(--color-mercury-blue);
  padding-left: calc(var(--spacing-24) - 2px);
}
</style>
```

**Version:** Vue 3.4.x  
**SFC Compiler:** `@vitejs/plugin-vue`

---

### Vite 5

The build tool. Chosen for:
- Native ES modules in dev (no bundle step = instant HMR)
- Rollup-based production output with excellent tree-shaking
- First-class Vue SFC support via official plugin
- Sub-second cold starts

**Key plugins used:**

| Plugin | Purpose |
|--------|---------|
| `@vitejs/plugin-vue` | Vue 3 SFC transform |
| `vite-plugin-webfont-dl` | Download + self-host Google Fonts fallbacks |
| `vite-imagetools` | WebP conversion, responsive srcset generation |

**`vite.config.js` essentials:**

```javascript
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) }
  },
  build: {
    target: 'es2020',
    cssCodeSplit: false,       // Single CSS file for simpler caching
    rollupOptions: {
      output: {
        manualChunks: undefined  // No chunking — single JS file for a portfolio
      }
    }
  }
})
```

---

### CSS — Mercury Design System

No utility framework. No CSS-in-JS. Pure CSS custom properties following the Mercury token system.

**Why no Tailwind?**  
Tailwind's utility classes would produce a design that looks like Tailwind. The Mercury system demands precise, named tokens — the palette is `--color-midnight-slate`, not `bg-gray-900`. The custom property approach is more legible and produces smaller output for this design.

**CSS architecture:**

```
src/styles/
├── tokens.css       # All --color-*, --text-*, --spacing-* custom properties
├── base.css         # html, body, *, box-sizing reset, scrollbar styling
└── animations.css   # @keyframes fadeUp, slideIn, typewriterBlink
```

**Font loading strategy:**

```css
/* tokens.css */
@font-face {
  font-family: 'arcadiaDisplay';
  src: url('../assets/fonts/arcadiadisplay-w360.woff2') format('woff2');
  font-weight: 360;
  font-display: swap;
}

@font-face {
  font-family: 'arcadiaDisplay';
  src: url('../assets/fonts/arcadiadisplay-w480.woff2') format('woff2');
  font-weight: 480;
  font-display: swap;
}
```

`font-display: swap` prevents invisible text during font load. `size-adjust` is set to the fallback (Inter) to eliminate layout shift (CLS ≈ 0).

---

### Vue Router 4

Hash-based routing for SPA compatibility without server-side rewrite rules on any static host.

```
/#/             → HeroSection (default)
/#about         → smooth-scrolls to #about anchor
/#projects      → smooth-scrolls to #projects anchor
/#contact       → smooth-scrolls to #contact anchor
```

---

## Animation Stack

No JavaScript animation library. All motion is driven by:

| Technique | Use case | Implementation |
|-----------|---------|----------------|
| CSS `@keyframes` | Page load stagger, hero entrance | `animations.css` |
| CSS `transition` | Hover states on project cards, nav | `scoped` in each component |
| Intersection Observer | Scroll-triggered section reveals | `useScrollReveal.js` composable |
| CSS typing animation | Typewriter hero sub-headline | `useTypewriter.js` composable + CSS |

**Reduced motion:**

```css
/* animations.css */
@media (prefers-reduced-motion: no-preference) {
  .reveal-target {
    opacity: 0;
    transform: translateY(24px);
    transition: opacity 600ms ease, transform 600ms ease;
  }
  .reveal-target.is-revealed {
    opacity: 1;
    transform: translateY(0);
  }
}
```

Visitors with `prefers-reduced-motion: reduce` see content immediately with no motion.

---

## Backend & API

### Vercel Serverless Functions

**Runtime:** Node.js 20.x  
**File:** `api/contact.js`  
**Trigger:** `POST /api/contact`

Used exclusively for the contact form. Vercel co-locates functions with the static deployment — no separate backend service to manage.

### Resend

Email delivery API. Chosen over SMTP for:
- Simple REST API (no `nodemailer` config)
- High deliverability (SPF/DKIM handled by Resend)
- Generous free tier (3,000 emails/month)
- Clean TypeScript SDK

```bash
npm install resend
```

---

## Infrastructure & DevOps

### Vercel

| Feature | How it's used |
|---------|--------------|
| Static hosting | Serves `dist/` from global CDN |
| Serverless Functions | `/api/contact.js` |
| Preview deploys | Every GitHub PR gets a unique preview URL |
| Environment variables | `RESEND_API_KEY` stored securely, never in code |
| Automatic HTTPS | TLS certificate provisioned and renewed automatically |
| Analytics (optional) | Vercel Web Analytics — privacy-first, no cookies |

**Deployment trigger:** Push to `main` → Vercel builds + deploys in ~30s.

### GitHub

- Source of truth for all code
- Dependabot enabled for weekly dependency updates
- Branch protection on `main` (no direct pushes; PRs required if collaborating)
- GitHub Actions optional: add `npm audit` and Lighthouse CI checks on PR

---

## Development Environment

### Prerequisites

```bash
node --version   # ≥ 18.x (LTS)
npm --version    # ≥ 9.x
git --version    # any recent
```

### Recommended Editor Setup

**VS Code** with these extensions:

| Extension | Purpose |
|-----------|---------|
| `Vue.volar` | Vue 3 SFC IntelliSense (replaces Vetur) |
| `bradlc.vscode-tailwindcss` | CSS custom property autocomplete |
| `esbenp.prettier-vscode` | Code formatting |
| `dbaeumer.vscode-eslint` | Linting |

**`settings.json` (workspace):**

```json
{
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.formatOnSave": true,
  "[vue]": { "editor.defaultFormatter": "Vue.volar" },
  "css.customData": [".vscode/css-custom-data.json"]
}
```

Create `.vscode/css-custom-data.json` with the Mercury token list for autocomplete on `--color-*` custom properties.

---

## Full Dependency List

### `dependencies` (runtime)

| Package | Version | Purpose |
|---------|---------|---------|
| `vue` | `^3.4.0` | UI framework |
| `vue-router` | `^4.3.0` | SPA routing |

### `devDependencies` (build-time only)

| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | `^5.2.0` | Build tool |
| `@vitejs/plugin-vue` | `^5.0.0` | Vue SFC support |
| `eslint` | `^9.0.0` | Linting |
| `eslint-plugin-vue` | `^9.0.0` | Vue-specific lint rules |
| `prettier` | `^3.0.0` | Code formatting |

### `dependencies` (API only)

| Package | Version | Purpose |
|---------|---------|---------|
| `resend` | `^3.0.0` | Email delivery |

**Total production JS budget:** ~60 KB gzipped (Vue 3 + Vue Router — no other runtime dependencies).

---

## Scripts Reference

```bash
npm run dev        # Start Vite dev server on :5173
npm run build      # Production build → dist/
npm run preview    # Preview dist/ locally on :4173
npm run lint       # ESLint + Vue rules
npm run format     # Prettier across src/
vercel dev         # Full local simulation (SPA + API functions)
vercel --prod      # Deploy to production
npm audit          # Security audit of dependencies
```

---

*Tech stack documented by Sumit Kumar Khadanga · [github.com/SKYLINE217](https://github.com/SKYLINE217)*
