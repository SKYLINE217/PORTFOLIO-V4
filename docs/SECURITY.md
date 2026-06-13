# Security

> Portfolio Security Documentation · Sumit Kumar Khadanga

---

## Security Philosophy

This portfolio is built by a cybersecurity engineer and should demonstrate that its author takes security seriously — not just as a career, but as a practice. Every decision below follows the same principles applied in projects like WinVolAuto and CTF Decoder:

- **Minimal attack surface.** Static-first. No database, no auth, no session state.
- **Defense in depth.** Layered controls even where the risk is low.
- **Transparency.** Security controls are documented, not hidden.

---

## Threat Model

| Asset | Threat | Likelihood | Impact | Control |
|-------|--------|-----------|--------|---------|
| Portfolio uptime | DDoS against Vercel | Low | Medium | Vercel DDoS protection (built-in) |
| Contact form | Spam / message flooding | Medium | Low | Rate limiting, CAPTCHA (optional) |
| Contact form | XSS via user input | Low | Low | Input sanitisation, no innerHTML rendering |
| Contact form | Email header injection | Low | Medium | Input stripping (`<>` chars, length limits) |
| Build pipeline | Supply chain attack (npm) | Low | High | `npm audit`, pinned lockfile, Dependabot |
| Vercel account | Account takeover | Low | High | MFA on Vercel dashboard |
| API key exposure | `RESEND_API_KEY` leaked | Low | Medium | Env vars only, never in source code |
| Visitor privacy | Analytics fingerprinting | N/A | Medium | No tracking scripts (see Privacy section) |

---

## Content Security Policy (CSP)

A strict CSP is set via `vercel.json` response headers. It prevents XSS, data injection, and clickjacking.

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Content-Security-Policy",
          "value": "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data:; connect-src 'self' https://api.resend.com; frame-ancestors 'none';"
        },
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "Referrer-Policy",
          "value": "strict-origin-when-cross-origin"
        },
        {
          "key": "Permissions-Policy",
          "value": "camera=(), microphone=(), geolocation=()"
        },
        {
          "key": "Strict-Transport-Security",
          "value": "max-age=63072000; includeSubDomains; preload"
        }
      ]
    },
    {
      "source": "/assets/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

### CSP Directive Notes

| Directive | Value | Reason |
|-----------|-------|--------|
| `default-src` | `'self'` | Block all unlisted origins by default |
| `script-src` | `'self'` | No inline scripts, no CDN scripts |
| `style-src` | `'self' 'unsafe-inline'` | Vue 3's scoped styles require unsafe-inline; review if migrating to CSS Modules |
| `connect-src` | `'self' https://api.resend.com` | Contact form POST target; restrict to exact origin |
| `frame-ancestors` | `'none'` | Prevents the page being embedded in iframes (clickjacking) |

**Note:** `'unsafe-inline'` in `style-src` is acceptable here because the styles are static and generated at build time by Vite. No attacker-controlled content is injected into styles.

---

## Contact Form Security

The `/api/contact` serverless function implements four layers of defense:

### Layer 1 — CORS Restriction

```javascript
res.setHeader('Access-Control-Allow-Origin', 'https://sumit-khadanga.vercel.app');
```

Only the portfolio's exact origin may POST to the endpoint. Requests from other origins are blocked by the browser before they reach the function.

### Layer 2 — Input Validation

```javascript
// Presence check
if (!name || !email || !message) { return 400 }

// Email format
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
if (!emailRegex.test(email)) { return 400 }

// Length limits (prevent buffer stuffing / oversized payloads)
if (message.length > 2000) { return 400 }
```

### Layer 3 — Sanitisation

```javascript
// Strip < > to prevent HTML injection and email header injection
const safeName = name.replace(/[<>]/g, '').slice(0, 100);
const safeMessage = message.replace(/[<>]/g, '').slice(0, 2000);
```

The email is sent via Resend (a transactional mail API) — the email body is constructed server-side, not forwarded raw. User input never touches SMTP headers directly.

### Layer 4 — Rate Limiting

```javascript
const RATE_LIMIT_MS = 60_000; // 1 submission per IP per minute
```

In-memory rate limiting per IP address. For higher-volume deployments, replace with a Redis-backed store (Upstash Redis on Vercel).

---

## Dependency Security

### Audit Process

```bash
# Run before every dependency update
npm audit

# Fix automatically where safe
npm audit fix

# Investigate critical findings manually
npm audit --json | jq '.vulnerabilities | keys'
```

### Dependabot Configuration

`.github/dependabot.yml`:

```yaml
version: 2
updates:
  - package-ecosystem: "npm"
    directory: "/"
    schedule:
      interval: "weekly"
    open-pull-requests-limit: 5
    ignore:
      - dependency-name: "*"
        update-types: ["version-update:semver-major"]
```

Major version bumps are reviewed manually — never auto-merged.

### Locked Versions

`package-lock.json` is committed. CI always runs `npm ci` (not `npm install`) to reproduce the exact locked dependency tree.

---

## Secrets Management

| Secret | Storage | Never stored in |
|--------|---------|----------------|
| `RESEND_API_KEY` | Vercel Environment Variables | `.env`, source code, git history |
| Vercel deploy tokens | Vercel dashboard | Any config file |

### Vercel Environment Variable Scope

- `RESEND_API_KEY` is scoped to **Production** and **Preview** only.
- It is not exposed to the browser — only accessible inside the `api/` serverless functions.
- Client-side variables are prefixed `VITE_` per Vite convention; these are visible in the bundle and should never contain secrets.

### `.gitignore` — Critical Entries

```gitignore
.env
.env.local
.env.*.local
*.pem
*.key
.vercel
node_modules/
dist/
```

---

## Privacy

This portfolio collects **no personal data** by default:

- No analytics scripts (no Google Analytics, no Plausible, no pixel trackers)
- No cookies set on the visitor
- Contact form data is transmitted to Resend and delivered to email — not stored in any database

If analytics are added in the future, use **Plausible** (GDPR-compliant, no cookies, no fingerprinting) or Vercel Analytics (aggregated, no PII).

---

## HTTPS & Transport Security

- Vercel automatically provisions and renews TLS certificates (Let's Encrypt).
- TLS 1.3 is enforced; TLS 1.0/1.1 are disabled at the CDN layer.
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload` is set to instruct browsers to always use HTTPS for 2 years.
- The domain is submitted to the [HSTS preload list](https://hstspreload.org) once the portfolio is live on a custom domain.

---

## Security Contact

Found a vulnerability in this portfolio? Please email directly:

**sumit.khadanga22@st.niituniversity.in**  
Subject: `[Security] Portfolio vulnerability report`

This is a personal project, not a commercial product — no bug bounty program exists, but responsible disclosure is appreciated and will be acknowledged.

---

*Security documentation by Sumit Kumar Khadanga · Cybersecurity Engineering, NIIT University*
