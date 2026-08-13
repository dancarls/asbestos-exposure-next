"use client"

import Link from "next/link"
import { useState } from "react"
import { motion } from "framer-motion"
import { Mail, MessageSquare, Info } from "lucide-react"

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

/**
 * Contact page.
 *
 * We deliberately do NOT publish a phone number because we don't currently
 * staff one. The plan's guidance: publish only a number you actually answer,
 * with honest hours and voicemail script. Until that exists, all contact
 * flows through email or the form.
 *
 * Schema is Organization (not LegalService / Attorney) — we are not a law firm.
 */
export default function ContactPageClient() {
  const [state, setState] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [error, setError] = useState<string | null>(null)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setState("submitting")
    setError(null)
    const fd = new FormData(e.currentTarget)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: fd.get("name"),
          email: fd.get("email"),
          phone: fd.get("phone"),
          message: fd.get("message"),
          company: fd.get("company"), // honeypot
        }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        throw new Error(j.error ?? "Something went wrong. Please email info@asbestosexposure.ca.")
      }
      setState("success")
      e.currentTarget.reset()
    } catch (err) {
      setState("error")
      setError(err instanceof Error ? err.message : "Unexpected error.")
    }
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact AsbestosExposure.ca",
    description:
      "Contact AsbestosExposure.ca, an independent Canadian information resource for asbestos-related disease and workers' compensation.",
    mainEntity: {
      "@type": "Organization",
      name: "AsbestosExposure.ca",
      email: "info@asbestosexposure.ca",
      url: "https://www.asbestosexposure.ca",
      contactPoint: [
        {
          "@type": "ContactPoint",
          email: "info@asbestosexposure.ca",
          contactType: "customer support",
          areaServed: "CA",
          availableLanguage: ["English", "French"],
        },
      ],
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero */}
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact us</h1>
            <p className="text-lg md:text-xl text-blue-100 mb-6">
              Questions about asbestos exposure, workers&rsquo; compensation, or finding a lawyer? Send us a message
              and we&rsquo;ll get back to you.
            </p>
            <p className="text-sm text-blue-200 max-w-2xl mx-auto">
              AsbestosExposure.ca is an independent Canadian information resource. We are not a law firm and we do
              not provide legal advice.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact methods */}
      <section className="py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid md:grid-cols-2 gap-8 mb-12 max-w-4xl mx-auto"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <Mail className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <CardTitle>Email us</CardTitle>
                  <CardDescription>Best for general questions and non-urgent matters.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <a
                      href="mailto:info@asbestosexposure.ca"
                      className="text-lg font-semibold text-blue-700 hover:underline break-all"
                    >
                      info@asbestosexposure.ca
                    </a>
                    <div className="text-sm text-gray-600">We aim to reply within 2 business days.</div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <MessageSquare className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <CardTitle>Looking for a lawyer?</CardTitle>
                  <CardDescription>Use our short questionnaire to be matched with a lawyer.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild className="w-full">
                    <Link href="/check-eligibility">See if you may qualify</Link>
                  </Button>
                  <p className="text-xs text-gray-600 mt-3">
                    Lawyers in our network typically offer a free initial consultation. Confirm all fee terms directly
                    with any lawyer you retain.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <div className="max-w-4xl mx-auto bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3 items-start">
            <Info className="h-5 w-5 text-blue-700 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-slate-700">
              We do not currently staff a phone line. Publishing one we can&rsquo;t answer would waste your time. If
              phone support becomes available, published hours will appear here.
            </p>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8">
                <CardHeader>
                  <CardTitle>Send us a message</CardTitle>
                  <CardDescription>
                    Fill out the form below. We reply from info@asbestosexposure.ca within 2 business days.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form className="space-y-6" onSubmit={handleSubmit}>
                    <div className="space-y-2">
                      <Label htmlFor="name">Name</Label>
                      <Input id="name" name="name" required placeholder="Jane Doe" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="email">Email</Label>
                      <Input id="email" name="email" type="email" required placeholder="jane@example.com" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone (optional)</Label>
                      <Input id="phone" name="phone" placeholder="+1 (555) 555-5555" />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        rows={5}
                        placeholder="Tell us what you're looking for — general information, help finding a lawyer, a question about a specific province, etc."
                        required
                      />
                    </div>

                    {/* Honeypot */}
                    <div
                      aria-hidden="true"
                      style={{ position: "absolute", left: "-9999px", top: "auto", height: 0, overflow: "hidden" }}
                    >
                      <Label htmlFor="company">Company (leave blank)</Label>
                      <Input id="company" name="company" tabIndex={-1} autoComplete="off" />
                    </div>

                    <p className="text-xs text-gray-600">
                      By sending this message you agree that we may reply by email and, if you provided a phone
                      number, by phone. See our{" "}
                      <Link href="/privacy" className="underline">
                        privacy policy
                      </Link>{" "}
                      for how we handle personal information.
                    </p>

                    {error && (
                      <div className="rounded-md border border-red-300 bg-red-50 text-red-800 text-sm p-3">
                        {error}
                      </div>
                    )}

                    {state === "success" ? (
                      <div className="rounded-md border border-green-300 bg-green-50 text-green-900 text-sm p-4">
                        Thanks &mdash; your message is in. We reply within 2 business days.
                      </div>
                    ) : (
                      <Button type="submit" disabled={state === "submitting"} className="w-full">
                        {state === "submitting" ? "Sending…" : "Send message"}
                      </Button>
                    )}
                  </form>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle>About this site</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700 space-y-3">
                  <p>
                    AsbestosExposure.ca is an independent Canadian information resource. We publish plain-language
                    explanations of asbestos-related disease and how workers&rsquo; compensation and civil claims
                    work in Canada.
                  </p>
                  <p>
                    We are <strong>not a law firm</strong>. We do not represent claimants, hold trust funds, or
                    provide legal advice. When someone wants a lawyer, we connect them with independent, licensed
                    Canadian lawyers who handle asbestos and mesothelioma cases.
                  </p>
                  <p>
                    <Link href="/about" className="underline">
                      About us
                    </Link>{" "}
                    &middot;{" "}
                    <Link href="/how-we-make-money" className="underline">
                      How we make money
                    </Link>{" "}
                    &middot;{" "}
                    <Link href="/editorial-policy" className="underline">
                      Editorial policy
                    </Link>{" "}
                    &middot;{" "}
                    <Link href="/privacy" className="underline">
                      Privacy policy
                    </Link>
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Media &amp; corrections</CardTitle>
                </CardHeader>
                <CardContent className="text-sm text-slate-700 space-y-3">
                  <p>
                    Journalists, researchers, and anyone who spots a factual error &mdash; please email{" "}
                    <a href="mailto:info@asbestosexposure.ca" className="underline">
                      info@asbestosexposure.ca
                    </a>{" "}
                    with the URL and the correction requested. Corrections are logged on our{" "}
                    <Link href="/editorial-policy" className="underline">
                      editorial policy page
                    </Link>
                    .
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  )
}
