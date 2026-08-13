import Link from "next/link"
import type { Metadata } from "next"
import { DollarSign, ExternalLink, MapPin, ScrollText, AlertCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "How much is an asbestos claim worth in Canada? — AsbestosExposure.ca",
  description:
    "Sourced overview of Canadian asbestos compensation: provincial workers' compensation benefit schedules, asbestos trust fund payment percentages, and civil claim considerations. We are not a law firm and do not predict individual case outcomes.",
  alternates: { canonical: "https://www.asbestosexposure.ca/compensation" },
  robots: { index: true, follow: true },
}

/**
 * Compensation page.
 *
 * Follows the plan's Phase 1.1 rewrite: NO fabricated settlement testimonials.
 * NO predictions about specific outcomes. Frames every figure as a published
 * program parameter or workers' compensation benefit schedule, with a direct
 * link to the source.
 */
export default function CompensationPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "How much is an asbestos claim worth in Canada?",
    description:
      "Sourced overview of Canadian asbestos compensation programs, provincial workers' compensation, and asbestos trust funds.",
    author: {
      "@type": "Organization",
      name: "AsbestosExposure.ca",
    },
    publisher: {
      "@type": "Organization",
      name: "AsbestosExposure.ca",
    },
    dateModified: new Date().toISOString().slice(0, 10),
  }

  return (
    <div className="min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="How much is an asbestos claim worth in Canada?"
        subtitle="A sourced overview of the three main compensation paths — provincial workers' compensation, asbestos trust funds, and civil claims — with links to each program's published parameters."
        backgroundImage="/images/compensation-legal-documents.png"
        icon={<DollarSign className="h-8 w-8" />}
        iconText="Sourced from Canadian government and trust fund publications"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
      />

      {/* Editorial framing */}
      <section className="bg-amber-50 border-b border-amber-200 py-6">
        <div className="max-w-5xl mx-auto px-4 flex gap-3">
          <AlertCircle className="h-5 w-5 text-amber-800 flex-shrink-0 mt-0.5" />
          <div className="text-sm text-amber-900 space-y-2">
            <p>
              <strong>What this page is.</strong> A summary of published program parameters &mdash; not predictions
              about your claim. What you actually receive depends on your diagnosis, exposure history, employer
              solvency, province, and limitation periods. Only a lawyer, and where relevant your provincial workers&rsquo;
              compensation board, can assess your case.
            </p>
            <p>
              AsbestosExposure.ca is not a law firm and does not provide legal advice.
            </p>
          </div>
        </div>
      </section>

      {/* Three paths */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Three main compensation paths</h2>
          <p className="text-lg text-slate-700 mb-10 max-w-3xl">
            Most Canadian asbestos-disease claims involve one or more of these three tracks. They can run in parallel;
            they have different eligibility rules and different payment mechanics.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>1. Workers&rsquo; compensation</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-3">
                <p>
                  Every province and territory has a no-fault workers&rsquo; compensation board that pays benefits for
                  occupational diseases &mdash; including asbestos-related disease &mdash; when there is evidence of
                  work-related exposure.
                </p>
                <p>
                  Benefits typically include wage loss (a percentage of pre-injury earnings, up to a maximum), medical
                  costs, and survivor benefits for dependants.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>2. Asbestos trust funds</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-3">
                <p>
                  Many US-based asbestos manufacturers have gone bankrupt and set up trust funds that pay claims to
                  people exposed to their products &mdash; including Canadian claimants who worked with those products.
                </p>
                <p>
                  Each trust publishes a Trust Distribution Procedure (TDP) that fixes a scheduled value for each
                  disease and a payment percentage (often 5&ndash;25% of scheduled value, updated periodically).
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>3. Civil claims</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-3">
                <p>
                  Depending on the province and the exposure, a claim in tort against solvent employers, product
                  manufacturers, or property owners may be possible &mdash; usually only where the workers&rsquo;
                  compensation bar does not apply.
                </p>
                <p>
                  Amounts are highly fact-specific and often settled confidentially. Canadian non-pecuniary damages
                  are capped by the Supreme Court &ldquo;trilogy&rdquo; and updated for inflation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Provincial WCB table */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <MapPin className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
              Provincial workers&rsquo; compensation boards
            </h2>
          </div>
          <p className="text-slate-700 mb-8 max-w-3xl">
            Each board publishes its own benefit schedule and occupational-disease policy. Follow the links for the
            official published rules &mdash; these are the actual amounts that apply, not our estimates.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="p-4 font-semibold">Province / territory</th>
                  <th className="p-4 font-semibold">Board</th>
                  <th className="p-4 font-semibold">Official published benefits</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {[
                  {
                    p: "British Columbia",
                    b: "WorkSafeBC",
                    url: "https://www.worksafebc.com/en/claims/benefits",
                  },
                  {
                    p: "Alberta",
                    b: "WCB Alberta",
                    url: "https://www.wcb.ab.ca/claims/if-youve-been-injured/benefits.html",
                  },
                  {
                    p: "Saskatchewan",
                    b: "WCB Saskatchewan",
                    url: "https://www.wcbsask.com/injured-workers/wage-loss-benefits",
                  },
                  {
                    p: "Manitoba",
                    b: "WCB Manitoba",
                    url: "https://www.wcb.mb.ca/wage-loss-benefits",
                  },
                  {
                    p: "Ontario",
                    b: "WSIB",
                    url: "https://www.wsib.ca/en/businesses/claims/benefits-payments",
                  },
                  {
                    p: "Quebec",
                    b: "CNESST",
                    url: "https://www.cnesst.gouv.qc.ca/en/prevention-and-safety/benefits-and-services",
                  },
                  {
                    p: "New Brunswick",
                    b: "WorkSafeNB",
                    url: "https://www.worksafenb.ca/claims/injured-workers/what-benefits-do-i-receive/",
                  },
                  {
                    p: "Nova Scotia",
                    b: "WCB Nova Scotia",
                    url: "https://www.wcb.ns.ca/Injuries-and-Claims/Injured-Workers/Payments-Benefits-and-Expenses.aspx",
                  },
                  {
                    p: "PEI",
                    b: "WCB PEI",
                    url: "https://www.wcb.pe.ca/Workers/BenefitsAndServices",
                  },
                  {
                    p: "Newfoundland & Labrador",
                    b: "WorkplaceNL",
                    url: "https://workplacenl.ca/workers/injuries-and-illnesses/benefits/",
                  },
                ].map((row) => (
                  <tr key={row.p}>
                    <td className="p-4 font-medium text-slate-900">{row.p}</td>
                    <td className="p-4 text-slate-700">{row.b}</td>
                    <td className="p-4">
                      <a
                        href={row.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-700 hover:underline inline-flex items-center gap-1"
                      >
                        Benefit schedule <ExternalLink className="h-3 w-3" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Links go to each board&rsquo;s official website. AsbestosExposure.ca has no affiliation with these
            boards.
          </p>
        </div>
      </section>

      {/* Trust funds */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Asbestos trust funds</h2>
          <p className="text-lg text-slate-700 max-w-3xl mb-8">
            When an asbestos manufacturer files bankruptcy under Chapter 11 in the US, it typically funds an{" "}
            <em>asbestos personal injury trust</em> under §524(g) of the US Bankruptcy Code. Each trust publishes a
            Trust Distribution Procedure (TDP) that sets scheduled values for each qualifying disease and a{" "}
            <em>payment percentage</em> &mdash; the fraction of scheduled value the trust can currently afford.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>How the amounts are set</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-3 text-sm">
                <p>
                  A TDP typically defines eight disease categories (Level I&ndash;VIII), with mesothelioma at the top
                  and pleural registry claims at the bottom. Each category has a scheduled value and an average value.
                </p>
                <p>
                  Payment percentages are updated periodically as trusts reassess their long-term solvency. Historic
                  percentages for major trusts have ranged from a few percent to over 40% of scheduled value.
                </p>
                <p>
                  A qualifying claimant with documented exposure and diagnosis can file with multiple trusts covering
                  the products they were exposed to.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Find current TDPs</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-3 text-sm">
                <p>Each trust posts its own TDP and current payment percentage. Examples:</p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>
                    Johns-Manville, Owens Corning, Federal-Mogul, Halliburton, Combustion Engineering, and dozens of
                    other §524(g) trusts each publish their own procedures.
                  </li>
                  <li>
                    The Delaware Claims Processing Facility administers many of them and is a starting point.
                  </li>
                  <li>
                    The <a href="https://www.pacer.gov/" className="underline text-blue-700" target="_blank" rel="noopener noreferrer">
                      US federal court PACER system
                    </a>{" "}
                    holds the underlying bankruptcy documents.
                  </li>
                </ul>
                <p>A lawyer who handles asbestos claims will know which trusts apply to your exposure history.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What we won't tell you */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <ScrollText className="h-6 w-6 text-slate-700" />
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900">What we won&rsquo;t tell you</h2>
          </div>
          <div className="prose max-w-none text-slate-700">
            <p>
              You will find websites &mdash; often US law firms marketing to a Canadian audience &mdash; that list
              typical mesothelioma settlements as &ldquo;$1&ndash;$2 million&rdquo; or higher. We deliberately do not
              publish figures like that, for three reasons:
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                <strong>Different country, different rules.</strong> Canadian non-pecuniary damages are capped by the
                Supreme Court. Most Canadian asbestos-disease compensation flows through provincial workers&rsquo;
                compensation, not tort. US settlement averages are not a useful proxy for Canadian outcomes.
              </li>
              <li>
                <strong>Averages mislead individuals.</strong> Compensation depends on diagnosis, exposure history,
                employer solvency, province, limitation periods, and whether trust funds are in play. A published
                average tells you nothing about your case.
              </li>
              <li>
                <strong>It is against the rules.</strong> Provincial law society rules restrict claims about outcomes.
                Canada&rsquo;s Competition Act prohibits materially misleading representations. We would rather
                under-promise and be trusted.
              </li>
            </ol>
            <p className="pt-2">
              A lawyer who has reviewed your file can give you a realistic range for your specific case. That is what
              you should rely on &mdash; not a stock figure on a marketing page.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Talk to an independent Canadian lawyer</h2>
          <p className="text-lg text-blue-50 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle asbestos and mesothelioma claims and typically offer a free initial
            consultation. Confirm all fee terms directly with any lawyer you retain.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
          <p className="mt-4 text-xs text-blue-100">
            We are not a law firm. See our{" "}
            <Link href="/disclaimer" className="underline">
              disclaimer
            </Link>{" "}
            and{" "}
            <Link href="/how-we-make-money" className="underline">
              how we make money
            </Link>
            .
          </p>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources &amp; further reading</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.canada.ca/en/health-canada/services/chemicals-product-safety/asbestos.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Health Canada &mdash; Asbestos
              </a>
            </li>
            <li>
              <a
                href="https://www.ccohs.ca/oshanswers/chemicals/chem_profiles/asbestos/basic.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CCOHS &mdash; Asbestos (Basic OSH Answers)
              </a>
            </li>
            <li>
              <a
                href="https://www.carexcanada.ca/profile/asbestos/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CAREX Canada &mdash; Asbestos occupational exposure estimates
              </a>
            </li>
            <li>
              <a
                href="https://cancer.ca/en/cancer-information/cancer-types/mesothelioma"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Canadian Cancer Society &mdash; Mesothelioma
              </a>
            </li>
            <li>
              Provincial workers&rsquo; compensation board pages linked in the table above.
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Last reviewed: {new Date().toISOString().slice(0, 10)}. Corrections:{" "}
            <a href="mailto:info@asbestosexposure.ca" className="underline">
              info@asbestosexposure.ca
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  )
}
