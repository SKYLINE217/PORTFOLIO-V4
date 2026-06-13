# Backend

> Portfolio Contact API · Vercel Serverless Functions · Node.js

---

## Overview

The portfolio is **primarily static** — no backend is required for any of the display functionality. The single backend concern is the **contact form**, which is handled by a minimal Vercel Serverless Function. This keeps the deployment surface tiny and cost zero.

```
Static SPA  ──── GET ────►  Vercel CDN  (index.html, assets)
Contact Form ── POST /api/contact ──► Serverless Function ──► Resend API ──► Email
```

---

## Serverless Function: `/api/contact`

**File:** `api/contact.js`  
**Runtime:** Node.js 20.x (Vercel managed)  
**Trigger:** HTTP `POST` only

### Full Implementation

```javascript
// api/contact.js
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const ALLOWED_ORIGIN = 'https://sumit-khadanga.vercel.app';
const RATE_LIMIT_MS = 60_000; // 1 submission per IP per minute (in-memory, single instance)
const ipTimestamps = new Map();

export default async function handler(req, res) {
  // CORS — only allow from the portfolio origin
  res.setHeader('Access-Control-Allow-Origin', ALLOWED_ORIGIN);
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Basic rate limiting
  const ip = req.headers['x-forwarded-for'] || req.socket.remoteAddress;
  const lastSent = ipTimestamps.get(ip) || 0;
  if (Date.now() - lastSent < RATE_LIMIT_MS) {
    return res.status(429).json({ error: 'Too many requests. Please wait a moment.' });
  }

  // Input validation
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' });
  }

  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message too long (max 2000 characters).' });
  }

  // Sanitise to prevent header injection
  const safeName = name.replace(/[<>]/g, '').slice(0, 100);
  const safeMessage = message.replace(/[<>]/g, '').slice(0, 2000);

  try {
    await resend.emails.send({
      from: 'Portfolio Contact <no-reply@sumit-khadanga.vercel.app>',
      to: 'sumit.khadanga22@st.niituniversity.in',
      replyTo: email,
      subject: `Portfolio message from ${safeName}`,
      html: `
        <h2>New message from your portfolio</h2>
        <p><strong>Name:</strong> ${safeName}</p>
        <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
        <p><strong>Message:</strong></p>
        <p>${safeMessage.replace(/\n/g, '<br>')}</p>
      `,
    });

    ipTimestamps.set(ip, Date.now());
    return res.status(200).json({ success: true });

  } catch (err) {
    console.error('Email send failed:', err);
    return res.status(500).json({ error: 'Failed to send message. Please email directly.' });
  }
}
```

---

## Environment Variables

Set these in Vercel dashboard → Project Settings → Environment Variables:

| Variable | Description | Required |
|----------|-------------|----------|
| `RESEND_API_KEY` | API key from [resend.com](https://resend.com) | Yes |
| `VITE_CONTACT_API_URL` | URL of the `/api/contact` endpoint | Yes (client) |

**Local development** — create `.env.local` (never commit this file):

```env
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx
VITE_CONTACT_API_URL=http://localhost:5173/api/contact
```

---

## Frontend Integration

The contact form in `ContactSection.vue` calls the API using the Fetch API:

```javascript
// src/composables/useContactForm.js
import { ref } from 'vue'

export function useContactForm() {
  const status = ref('idle') // idle | loading | success | error
  const errorMessage = ref('')

  async function submit(payload) {
    status.value = 'loading'
    try {
      const res = await fetch(import.meta.env.VITE_CONTACT_API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Unknown error')

      status.value = 'success'
    } catch (err) {
      status.value = 'error'
      errorMessage.value = err.message
    }
  }

  return { status, errorMessage, submit }
}
```

---

## API Reference

### `POST /api/contact`

Send a message from the portfolio contact form.

**Request body** (JSON):

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "message": "Hello, I'd like to discuss an opportunity."
}
```

**Responses:**

| Status | Body | Meaning |
|--------|------|---------|
| `200` | `{ "success": true }` | Email sent successfully |
| `400` | `{ "error": "All fields are required." }` | Missing or invalid fields |
| `405` | `{ "error": "Method not allowed" }` | Wrong HTTP method |
| `429` | `{ "error": "Too many requests." }` | Rate limit hit |
| `500` | `{ "error": "Failed to send message." }` | Resend API error |

---

## Alternative: No Backend Variant

If you prefer zero backend, replace the form with a **mailto link** or a **Formspree** integration — no code needed:

```html
<!-- ContactSection.vue — zero-backend option -->
<a
  href="mailto:sumit.khadanga22@st.niituniversity.in?subject=Portfolio%20Enquiry"
  class="btn-primary"
>
  Send me an email
</a>
```

Or use [Formspree](https://formspree.io):

```html
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
  <!-- fields -->
</form>
```

Both options require zero server configuration and work well for a portfolio's low-volume contact needs.

---

## Local API Development

Vercel CLI runs serverless functions locally with hot-reload:

```bash
npm install -g vercel
vercel dev
# → API available at http://localhost:3000/api/contact
# → SPA available at http://localhost:3000
```

This mirrors the production environment exactly, including environment variable injection.

---

## Logs & Monitoring

In production, function logs are available in:

**Vercel Dashboard** → Project → Functions → `/api/contact` → Logs

For structured logging, `console.error()` and `console.log()` output appears in real-time in the dashboard. For higher volume, integrate with [Axiom](https://axiom.co) (Vercel partner, free tier available).

---

*Backend by Sumit Kumar Khadanga · GitHub: [SKYLINE217](https://github.com/SKYLINE217)*
