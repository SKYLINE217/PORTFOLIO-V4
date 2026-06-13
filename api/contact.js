// api/contact.js — Vercel Serverless Function
// Email delivery via Resend API

export default async function handler(req, res) {
  const ALLOWED_ORIGINS = [
    'https://sumit-khadanga.vercel.app',
    'http://localhost:5173',
    'http://localhost:3000',
  ]

  const origin = req.headers.origin
  if (ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  // Input validation
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'All fields are required.' })
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Invalid email address.' })
  }

  if (message.length > 2000) {
    return res.status(400).json({ error: 'Message too long (max 2000 characters).' })
  }

  // Sanitise
  const safeName = name.replace(/[<>]/g, '').slice(0, 100)
  const safeMessage = message.replace(/[<>]/g, '').slice(0, 2000)

  // If Resend API key is available, send email
  if (process.env.RESEND_API_KEY) {
    try {
      const { Resend } = await import('resend')
      const resend = new Resend(process.env.RESEND_API_KEY)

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
      })

      return res.status(200).json({ success: true })
    } catch (err) {
      console.error('Email send failed:', err)
      return res.status(500).json({ error: 'Failed to send message. Please email directly.' })
    }
  }

  // Fallback: log the message and return success
  console.log('Contact form submission (no RESEND_API_KEY):', { safeName, email, safeMessage })
  return res.status(200).json({ success: true })
}
