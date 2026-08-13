import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About AsbestosExposure.ca — independent Canadian information resource",
  description:
    "AsbestosExposure.ca is an independently operated Canadian information resource for people affected by asbestos exposure. We are not a law firm and we do not provide legal advice.",
  alternates: { canonical: "https://www.asbestosexposure.ca/about" },
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About AsbestosExposure.ca</h1>
          <p className="text-lg md:text-xl text-blue-100">
            Who runs this site, why it exists, and how it makes money.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <h2>What this site is</h2>
          <p>
            AsbestosExposure.ca is an independently operated Canadian information resource for people affected by
            asbestos exposure. We publish plain-language guides to:
          </p>
          <ul>
            <li>Asbestos-related diseases (mesothelioma, lung cancer, asbestosis, pleural disease, and others)</li>
            <li>How provincial workers&rsquo; compensation for occupational disease works in Canada</li>
            <li>How asbestos trust funds pay out and who can claim from them</li>
            <li>How to find an independent, licensed Canadian lawyer who handles these claims</li>
          </ul>

          <h2>Who operates it</h2>
          <p>
            AsbestosExposure.ca is operated by an independent Canadian publisher. Specific operator details and
            corporate registration are available on request &mdash;{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>. This section will be filled in
            with the operator&rsquo;s legal name, city, and business number once the operator has confirmed disclosure.
          </p>
          <p className="text-sm text-slate-500">
            <em>
              Note to the operator: replace this paragraph with your name (or business name), Canadian city / province,
              and how to contact you. Sites that hide their operator are treated as less trustworthy by both readers
              and search engines, and a real name is required to publish under Canadian journalism and consumer-law
              conventions.
            </em>
          </p>

          <h2>What we are not</h2>
          <p>
            <strong>We are not a law firm.</strong> We do not represent claimants, hold trust funds, provide legal
            advice, or file claims. When a reader wants to pursue a claim, we connect them with an independent
            Canadian lawyer who handles asbestos and mesothelioma cases. Any relationship the reader forms with that
            lawyer is separate from us.
          </p>
          <p>
            <strong>We are not doctors.</strong> Nothing on the site should be relied on as medical advice. Please
            consult a physician about symptoms, diagnosis, and treatment.
          </p>
          <p>
            <strong>We are not affiliated with any workers&rsquo; compensation board.</strong> Our provincial pages
            summarise how each board works and link to their official sites. We have no role in your claim.
          </p>

          <h2>Why we exist</h2>
          <p>
            The mesothelioma vertical online is dominated by very large US law-firm marketing sites. Canadian
            claimants are underserved: US settlement averages and trust-fund figures do not map neatly onto
            provincial workers&rsquo; compensation, and most Canadians don&rsquo;t know they may have compensation
            options through more than one path (WCB, trust funds, and civil claims). This site fills that gap.
          </p>

          <h2>How we make money</h2>
          <p>
            AsbestosExposure.ca is funded by advertising from independent Canadian law firms that handle
            asbestos-disease claims, and by advertising from asbestos-testing and abatement services. Advertising
            does not change what a claimant pays and does not affect what a lawyer can recover. See{" "}
            <Link href="/how-we-make-money">How we make money</Link> for details.
          </p>

          <h2>How we source information</h2>
          <p>
            Every content page cites its sources and shows a &ldquo;last reviewed&rdquo; date. Our primary sources
            are Canadian government and medical bodies (Health Canada, CCOHS, Canadian Cancer Society, CAREX Canada,
            Statistics Canada, and provincial workers&rsquo; compensation boards), IARC monographs where relevant,
            and each asbestos trust&rsquo;s published Trust Distribution Procedure. See{" "}
            <Link href="/editorial-policy">Editorial policy</Link>.
          </p>

          <h2>Getting in touch</h2>
          <p>
            Email us at <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>. We reply within 2
            business days. If you spot a factual error, please include the URL and the specific correction.
          </p>

          <p className="text-sm text-slate-500 mt-8">
            Last reviewed: {new Date().toISOString().slice(0, 10)}
          </p>
        </div>
      </section>
    </div>
  )
}
