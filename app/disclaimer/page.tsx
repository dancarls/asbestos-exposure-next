import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Not a law firm — AsbestosExposure.ca disclaimer",
  description:
    "AsbestosExposure.ca is an independent Canadian information resource. We are not a law firm and do not provide legal advice. Full disclaimer and limits of use.",
  alternates: { canonical: "https://www.asbestosexposure.ca/disclaimer" },
}

export default function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">We are not a law firm</h1>
          <p className="text-lg md:text-xl text-blue-100">
            Full disclaimer, limits of use, and how our lawyer-referral network works.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <h2>The single-sentence version</h2>
          <p className="text-lg font-semibold text-slate-900">
            AsbestosExposure.ca is an independent Canadian information resource. We are not a law firm and do not
            provide legal advice. We connect people with independent, licensed Canadian lawyers who handle asbestos
            and mesothelioma claims.
          </p>

          <h2>No lawyer&mdash;client relationship</h2>
          <p>
            Reading this website does not create a lawyer&ndash;client relationship between you and us, and it does
            not create one with any lawyer or firm advertised on the site. A lawyer&ndash;client relationship is
            formed only when a lawyer agrees in writing to represent you.
          </p>

          <h2>Not legal advice</h2>
          <p>
            Nothing on this website is legal advice. Every case is different. Deadlines, eligibility rules, and
            payment mechanics vary by province, by diagnosis, by exposure history, by employer, and by whether trust
            funds are in play. If you want advice about your situation, speak with a lawyer.
          </p>

          <h2>Not medical advice</h2>
          <p>
            Nothing on this website is medical advice. If you have symptoms, or you have been exposed to asbestos and
            are worried about your health, please see a physician.
          </p>

          <h2>Compensation figures</h2>
          <p>
            We do not publish, imply, or endorse specific compensation predictions for individual cases. Any figures
            or ranges on the site are drawn from published program parameters (workers&rsquo; compensation benefit
            schedules, trust-fund distribution procedures) and are not a prediction about what any specific claim will
            recover. What you actually receive depends on facts only a lawyer and the paying authority can assess.
          </p>

          <h2>How the lawyer referrals work</h2>
          <p>
            When you complete our questionnaire and consent to being matched, we share your information with a Canadian
            lawyer in our network who handles asbestos and mesothelioma claims. That lawyer will contact you for an
            initial consultation, which is typically free. Most Canadian asbestos lawyers work on a contingency-fee
            basis; confirm all fee terms directly with any lawyer you retain.
          </p>
          <p>
            The lawyer, not us, is professionally responsible for the legal work and for the advice they give.
            The relationship is between you and the lawyer.
          </p>

          <h2>Advertising</h2>
          <p>
            Lawyers and other advertisers pay us for advertising placement, either as flat sponsorships or on a per-lead
            basis. Advertising does not change what a claimant pays and does not affect what a lawyer can recover. See{" "}
            <Link href="/how-we-make-money">How we make money</Link>.
          </p>

          <h2>Accuracy and corrections</h2>
          <p>
            We try to keep information accurate and current. Laws, benefit schedules, and trust-fund payment
            percentages change. Every content page shows a &ldquo;last reviewed&rdquo; date. If you spot an error,
            email <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a> with the URL and the
            correction requested. Corrections are logged on our{" "}
            <Link href="/editorial-policy">editorial policy page</Link>.
          </p>

          <h2>Third-party links</h2>
          <p>
            We link to workers&rsquo; compensation boards, medical bodies, government pages, and other resources.
            Content on external sites is not ours and is not endorsed by us.
          </p>

          <h2>Jurisdiction</h2>
          <p>
            The website is directed to Canadian residents. If you are outside Canada, the compensation programs
            described here may not apply to you, and you should consult a lawyer in your jurisdiction.
          </p>

          <p className="text-sm text-slate-500 mt-8">
            Last reviewed: {new Date().toISOString().slice(0, 10)}
          </p>
        </div>
      </section>
    </div>
  )
}
