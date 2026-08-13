import { NextResponse } from "next/server"
import { esc, getResend, mailFrom, mailToInternal, mailToPartnerFirm } from "@/lib/mail"
import { clientIp, rateLimit } from "@/lib/rate-limit"

export const runtime = "nodejs"

type Payload = {
  firstName?: string
  lastName?: string
  email?: string
  phone?: string
  province?: string
  exposureType?: string
  workplaces?: string[]
  exposurePeriod?: string
  healthCondition?: string
  diagnosed?: string
  symptoms?: string[]
  additionalInfo?: string
  company?: string // honeypot
  consentShare?: boolean
  consentAt?: string
  submittedAt?: string
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function POST(req: Request) {
  // Rate-limit: 3 eligibility submissions per IP per hour.
  const ip = clientIp(req)
  if (!rateLimit(`elig:${ip}`, { limit: 3, windowMs: 60 * 60 * 1000 })) {
    return NextResponse.json(
      { error: "Too many submissions from this device. Please try again later." },
      { status: 429 },
    )
  }

  let body: Payload
  try {
    body = (await req.json()) as Payload
  } catch {
    return NextResponse.json({ error: "Invalid JSON." }, { status: 400 })
  }

  // Honeypot.
  if (body.company && body.company.trim().length > 0) {
    return NextResponse.json({ ok: true })
  }

  // Field validation.
  const first = (body.firstName ?? "").trim()
  const last = (body.lastName ?? "").trim()
  const email = (body.email ?? "").trim()
  const phone = (body.phone ?? "").trim()
  const province = (body.province ?? "").trim()

  if (!first || !last)
    return NextResponse.json({ error: "Please enter your first and last name." }, { status: 400 })
  if (!EMAIL_RE.test(email))
    return NextResponse.json({ error: "Please enter a valid email." }, { status: 400 })
  if (!phone) return NextResponse.json({ error: "Please enter a phone number." }, { status: 400 })
  if (!province) return NextResponse.json({ error: "Please select your province." }, { status: 400 })
  if (!body.consentShare)
    return NextResponse.json(
      { error: "We can only proceed after you consent to sharing your information with a partner firm." },
      { status: 400 },
    )

  const receivedAt = body.submittedAt ?? new Date().toISOString()
  const consentAt = body.consentAt ?? receivedAt

  const workplaces = (body.workplaces ?? []).map(esc).join(", ") || "(none listed)"
  const symptoms = (body.symptoms ?? []).map(esc).join(", ") || "(none listed)"

  // Internal notification: full detail.
  const internalHtml = `
    <h2>New eligibility submission — AsbestosExposure.ca</h2>
    <p><strong>Name:</strong> ${esc(first)} ${esc(last)}</p>
    <p><strong>Email:</strong> ${esc(email)}</p>
    <p><strong>Phone:</strong> ${esc(phone)}</p>
    <p><strong>Province:</strong> ${esc(province)}</p>
    <p><strong>Exposure type:</strong> ${esc(body.exposureType || "(not specified)")}</p>
    <p><strong>Exposure period:</strong> ${esc(body.exposurePeriod || "(not specified)")}</p>
    <p><strong>Workplaces:</strong> ${workplaces}</p>
    <p><strong>Health condition:</strong> ${esc(body.healthCondition || "(not specified)")}</p>
    <p><strong>Diagnosed:</strong> ${esc(body.diagnosed || "(not specified)")}</p>
    <p><strong>Symptoms:</strong> ${symptoms}</p>
    <p><strong>Additional info:</strong></p>
    <p style="white-space: pre-wrap">${esc(body.additionalInfo || "(none)")}</p>
    <hr />
    <p style="font-size:12px;color:#666">
      Received: ${esc(receivedAt)}<br />
      Consent recorded at: ${esc(consentAt)}<br />
      IP: ${esc(ip)}
    </p>
  `

  // Partner-firm notification: minimum-necessary only.
  // Excludes the free-text "additionalInfo" field unless you extend this
  // route to require a second, explicit opt-in for sharing it.
  const partnerHtml = `
    <h2>New Canadian asbestos-claim lead — via AsbestosExposure.ca</h2>
    <p>The person named below has completed our eligibility questionnaire and has consented to being contacted by a lawyer in our network.</p>
    <p><strong>Name:</strong> ${esc(first)} ${esc(last)}</p>
    <p><strong>Email:</strong> ${esc(email)}</p>
    <p><strong>Phone:</strong> ${esc(phone)}</p>
    <p><strong>Province:</strong> ${esc(province)}</p>
    <p><strong>Exposure type:</strong> ${esc(body.exposureType || "(not specified)")}</p>
    <p><strong>Exposure period:</strong> ${esc(body.exposurePeriod || "(not specified)")}</p>
    <p><strong>Workplaces:</strong> ${workplaces}</p>
    <p><strong>Health condition:</strong> ${esc(body.healthCondition || "(not specified)")}</p>
    <p><strong>Diagnosed:</strong> ${esc(body.diagnosed || "(not specified)")}</p>
    <p><strong>Symptoms:</strong> ${symptoms}</p>
    <hr />
    <p style="font-size:12px;color:#666">
      Submitted via AsbestosExposure.ca on ${esc(receivedAt)}.
      Consent to sharing recorded at ${esc(consentAt)}.
      This lead is provided as an advertising service under our agreement; the retaining decision is the reader's.
    </p>
  `

  // Reader confirmation email — reassures them the message got through.
  const confirmHtml = `
    <p>Hi ${esc(first)},</p>
    <p>Thanks for your submission to AsbestosExposure.ca. We&rsquo;ve received your questionnaire and will share it, per your consent, with one independent Canadian law firm in our network. They will contact you within 2 business days for a free initial consultation.</p>
    <p>You are not obligated to retain that firm. If you have questions, or you'd like us to remove your information, reply to this email.</p>
    <p>&mdash; AsbestosExposure.ca</p>
    <p style="font-size:12px;color:#666">We are not a law firm. See our disclaimer at https://www.asbestosexposure.ca/disclaimer and our privacy policy at https://www.asbestosexposure.ca/privacy.</p>
  `

  try {
    const resend = getResend()
    const from = mailFrom()

    // Internal notification (always).
    await resend.emails.send({
      from,
      to: mailToInternal(),
      replyTo: email,
      subject: `Eligibility lead — ${first} ${last} (${province})`,
      html: internalHtml,
    })

    // Partner-firm forward (only if configured).
    const partner = mailToPartnerFirm()
    if (partner) {
      await resend.emails.send({
        from,
        to: partner,
        replyTo: email,
        subject: `New Canadian asbestos-claim lead — ${province}`,
        html: partnerHtml,
      })
    }

    // Confirmation to the reader.
    await resend.emails.send({
      from,
      to: email,
      subject: "We got your submission — AsbestosExposure.ca",
      html: confirmHtml,
    })
  } catch (err) {
    console.error("eligibility:send failed", err)
    return NextResponse.json(
      { error: "We couldn't send your submission right now. Please email info@asbestosexposure.ca directly." },
      { status: 502 },
    )
  }

  return NextResponse.json({ ok: true })
}
