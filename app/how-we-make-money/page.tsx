import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "How we make money — AsbestosExposure.ca",
  description:
    "AsbestosExposure.ca is funded by advertising from Canadian law firms and asbestos-testing services. Full disclosure of the revenue model and what it does not affect.",
  alternates: { canonical: "https://www.asbestosexposure.ca/how-we-make-money" },
}

export default function HowWeMakeMoneyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">How we make money</h1>
          <p className="text-lg md:text-xl text-blue-100">
            Full disclosure of AsbestosExposure.ca&rsquo;s revenue model, and what it does and does not affect.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <h2>The short version</h2>
          <p>
            AsbestosExposure.ca is funded by advertising from independent Canadian law firms that handle asbestos-disease
            claims, and by advertising from asbestos-testing and abatement services. Advertising does not change what a
            claimant pays and does not affect what a lawyer can recover.
          </p>

          <h2>What advertisers pay for</h2>
          <p>Advertisers pay us to place their information in front of readers. There are two typical structures:</p>
          <ul>
            <li>
              <strong>Flat-rate sponsorship.</strong> A firm sponsors a section of the site (for example, a
              provincial page) for a fixed monthly amount.
            </li>
            <li>
              <strong>Per-qualified-enquiry advertising.</strong> A firm pays a fixed amount when a reader completes
              our questionnaire, consents to being contacted, and matches the firm&rsquo;s intake criteria.
            </li>
          </ul>
          <p>
            The rate a firm pays does not depend on the outcome of the reader&rsquo;s claim, and does not depend on
            how much the reader recovers. This is <em>advertising</em>, not a referral fee or a share of legal fees.
            It is priced per lead or per month, not as a percentage of any settlement.
          </p>

          <h2>What advertising does not affect</h2>
          <ul>
            <li>
              <strong>What you pay.</strong> Nothing in our arrangement with a lawyer changes what the lawyer charges
              you. Contingency-fee terms &mdash; if the lawyer works that way &mdash; are set between you and the
              lawyer.
            </li>
            <li>
              <strong>What your lawyer can recover for you.</strong> Advertisers pay us out of their own marketing
              budget, not out of your recovery.
            </li>
            <li>
              <strong>What our editorial content says.</strong> Our health, disease, and provincial-compensation
              pages describe the underlying facts based on sources cited in each article. Advertisers do not review
              or approve our content.
            </li>
          </ul>

          <h2>Who we accept advertising from</h2>
          <p>We accept advertising only from:</p>
          <ul>
            <li>Independent Canadian law firms that have a genuine asbestos-disease or occupational-disease practice</li>
            <li>Licensed and reputable asbestos-testing and abatement contractors serving Canadian markets</li>
            <li>Home inspection and air-quality testing services</li>
          </ul>
          <p>We do not accept, and will not accept, advertising for:</p>
          <ul>
            <li>Supplements, treatments, or &ldquo;natural&rdquo; cancer therapies</li>
            <li>Lead brokers or pass-through referral networks that we cannot vet</li>
            <li>Firms without a Canadian law society licence</li>
          </ul>

          <h2>Referral-fee versus advertising</h2>
          <p>
            In some provinces, law society rules restrict referral fees between lawyers and non-lawyers. Our
            arrangement with law firms is structured as <em>advertising services</em>, priced per lead or per month.
            We do not take a percentage of a client&rsquo;s recovery, and no advertiser is entitled to any share of a
            fee earned on a case.
          </p>
          <p>
            Each advertiser is solely responsible for its own professional obligations and its own advertising
            compliance. If you have concerns about a specific firm, contact the law society in that firm&rsquo;s
            province.
          </p>

          <h2>Corrections</h2>
          <p>
            If any of the above changes &mdash; for example, if a specific arrangement takes a different form &mdash;
            we will update this page and note the change in our{" "}
            <Link href="/editorial-policy">editorial policy</Link>. Questions or concerns:{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>.
          </p>

          <p className="text-sm text-slate-500 mt-8">
            Last reviewed: {new Date().toISOString().slice(0, 10)}
          </p>
        </div>
      </section>
    </div>
  )
}
