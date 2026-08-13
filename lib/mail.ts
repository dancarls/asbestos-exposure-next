import { Resend } from "resend"

/**
 * Lazy Resend client.
 *
 * Envs required at runtime:
 *   RESEND_API_KEY           — from resend.com
 *   MAIL_FROM                — e.g. "AsbestosExposure.ca <no-reply@asbestosexposure.ca>"
 *   MAIL_TO_INTERNAL         — where lead notifications go internally (Zoho inbox)
 *   MAIL_TO_PARTNER_FIRM     — where matched-lawyer leads should be forwarded (optional
 *                              for now; if empty, only the internal notification is sent
 *                              and the operator forwards to the firm manually)
 */
let cached: Resend | null = null
export function getResend(): Resend {
  if (cached) return cached
  const key = process.env.RESEND_API_KEY
  if (!key) throw new Error("RESEND_API_KEY is not set")
  cached = new Resend(key)
  return cached
}

export function mailFrom(): string {
  return process.env.MAIL_FROM ?? "AsbestosExposure.ca <no-reply@asbestosexposure.ca>"
}

export function mailToInternal(): string {
  return process.env.MAIL_TO_INTERNAL ?? "info@asbestosexposure.ca"
}

export function mailToPartnerFirm(): string | null {
  const v = process.env.MAIL_TO_PARTNER_FIRM
  return v && v.length > 0 ? v : null
}

/** Simple HTML escape for values interpolated into email templates. */
export function esc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}
