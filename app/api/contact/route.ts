import { NextResponse } from "next/server"
import { esc, getResend, mailFrom, mailToInternal } from "@/lib/mail"
import { clientIp, rateLimit } from "@/lib/rate-limit"

export const runtime = "nodejs"

type Payload = {
  name?: string
  email?: string
  phone?: string
  message?: string
  company?: string // honeypot
  consent?: boolean
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  // Basic rate-limit: 5 messages per IP per 10 minutes.
  const ip = clientIp(req)
  if (!rateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 })) {
    return NextResponse.json({ error: "Too many requests. Please try again later." }, { status: 429 })
  }

  let body: Payload
  try {
    body = (await req.json()) as Payload
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 })
  }

  // Honeypot — silently accept, do nothing.
  if (body.company && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  const name = (body.name ?? "").trim()
  const email = (body.email ?? "").trim()
  const phone = (body.phone ?? "").trim()
  const message = (body.message ?? "").trim()

  if (!name) return NextResponse.json({ error: "Please enter your name." }, { status: 400 })
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 })
  if (message.length < 5)
    return NextResponse.json({ error: "Please include a short message." }, { status: 400 })
  if (message.length > 5000)
    return NextResponse.json({ error: "Message is too long." }, { status: 400 })

  const receivedAt = new Date().toISOString()

  const html = `
    <h2>New contact message — AsbestosExposure.ca</h2>
    <p><strong>Name:</strong> ${esc(name)}</p>
    <p><strong>Email:</strong> ${esc(email)}</p>
    <p><strong>Phone:</strong> ${esc(phone || "(not provided)")}</p>
    <p><strong>Received:</strong> ${esc(receivedAt)}</p>
    <p><strong>IP:</strong> ${esc(ip)}</p>
    <hr />
    <p style="white-space: pre-wrap">${esc(message)}</p>
  `

  try {
    const resend = getResend()
    await resend.emails.send({
      from: mailFrom(),
      to: mailToInternal(),
      replyTo: email,
      subject: `Contact form — ${name}`,
      html,
    })
  } catch (err) {
    console.error("contact:send failed", err)
    return NextResponse.json(
      { error: "We couldn't send your message right now. Please email info@asbestosexposure.ca directly." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
