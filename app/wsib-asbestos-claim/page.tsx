import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { FileText, Clock, ExternalLink, AlertTriangle } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "WSIB Asbestos Claim (Ontario): Forms, Deadlines, and How the Process Works",
  description:
    "How to file an Ontario WSIB claim for asbestos-related occupational disease — the actual Form 6 and Form 7, WSIB Policy 23-02-01, presumptive coverage, benefits, and appeal path. Written for workers and family members.",
  alternates: { canonical: "https://www.asbestosexposure.ca/wsib-asbestos-claim" },
}

export default function WSIBPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "WSIB Asbestos Claim (Ontario)",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/wsib-asbestos-claim",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Filing a WSIB asbestos claim in Ontario"
        subtitle="How Ontario's Workplace Safety and Insurance Board handles asbestos-related occupational disease claims — the actual forms, the presumptive coverage rules, benefits, and how appeals work."
        icon={<FileText className="h-8 w-8" />}
        iconText="Ontario &mdash; provincial claim mechanics"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>Short version:</strong> If you were diagnosed with mesothelioma, asbestos-related lung cancer,
              asbestosis, laryngeal cancer, or (in some cases) other asbestos-related disease and you have a history
              of asbestos exposure at a covered Ontario workplace, WSIB Operational Policy 23-02-01 applies. Most
              qualifying occupations get <em>presumptive</em> coverage &mdash; meaning the burden is on WSIB to show
              the disease was not work-related, not on you to prove it was.
            </p>
            <p className="text-sm text-slate-700 mt-3">
              This page is information, not legal advice. A lawyer who handles WSIB occupational-disease claims can
              usually improve the outcome, especially in appeals.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What WSIB covers for asbestos exposure</h2>
          <p>
            WSIB covers the following diseases as occupational disease when there is documented exposure at a
            covered Ontario workplace and a physician&rsquo;s diagnosis:
          </p>
          <ul>
            <li>
              <strong>Mesothelioma</strong> &mdash; presumptive under Policy 23-02-01 for many occupations.
            </li>
            <li>
              <strong>Lung cancer from asbestos exposure</strong> &mdash; presumptive with a documented exposure of
              10 or more years (varies by policy version and occupation).
            </li>
            <li>
              <strong>Asbestosis</strong> &mdash; presumptive with documented exposure.
            </li>
            <li>
              <strong>Laryngeal cancer</strong> &mdash; may be accepted with documented significant exposure.
            </li>
            <li>
              <strong>Other asbestos-related disease</strong> &mdash; considered case-by-case.
            </li>
          </ul>

          <h2>Who is covered</h2>
          <p>
            WSIB covers most workers in Ontario who were employed by an employer registered with WSIB at the time of
            the exposure. This includes most industrial, construction, mining, and manufacturing employers over the
            past century. It does not automatically cover self-employed people, some agricultural workers, or people
            employed by federally-regulated employers (railway, aviation, telecommunications) &mdash; those cases
            may follow a different path.
          </p>
          <p>
            <strong>Family members with secondary exposure</strong> &mdash; for example, a spouse who laundered
            asbestos-contaminated work clothes and later developed mesothelioma &mdash; may still have a claim,
            though the path is less straightforward and often requires the worker&rsquo;s WSIB file as supporting
            evidence.
          </p>
        </div>
      </section>

      {/* The forms */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-slate-900">The actual forms</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Form 6 &mdash; Worker&rsquo;s Report of Injury / Disease</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Filed by the worker (or a family member if the worker is unable). Reports the disease and the
                  exposure history. This is the document that opens the WSIB claim.
                </p>
                <p>
                  Include everything you remember about the workplaces where you were exposed &mdash; employer
                  names, addresses, dates, job titles, materials worked with. If you can, include names of
                  co-workers who could confirm exposure. WSIB will follow up.
                </p>
                <a
                  href="https://www.wsib.ca/en/injuredormissworkinjury/report-injury-or-illness"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline inline-flex items-center gap-1"
                >
                  WSIB Form 6 &amp; how to file <ExternalLink className="h-3 w-3" />
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Form 7 &mdash; Employer&rsquo;s Report of Injury / Disease</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Filed by the employer. For long-latency diseases like asbestosis and mesothelioma, the employer
                  may no longer exist &mdash; if the mine, mill, shipyard, or factory closed decades ago, WSIB will
                  still process the claim using historical records.
                </p>
                <p>
                  If the employer is still operating, they are required by law to file Form 7 within 3 business
                  days of being notified of the diagnosis.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Form 8 &mdash; Health Professional&rsquo;s Report</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Filed by the physician who diagnosed the disease. Includes diagnosis, tests, and clinical opinion
                  on the exposure&mdash;disease relationship. Your doctor&rsquo;s office is responsible for filing
                  it.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Occupational Disease Questionnaire</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  WSIB will send you a detailed exposure questionnaire once your claim is opened. This is where
                  your detailed work history &mdash; specific employers, dates, tasks, materials &mdash; is
                  documented. Complete it carefully; this is the document WSIB uses to assess presumption.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Timing */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-amber-700 not-prose" /> Deadlines
          </h2>
          <p>Two clocks matter for a WSIB claim:</p>
          <ul>
            <li>
              <strong>Six months from the date you knew the disease was work-related.</strong> This is the general
              filing deadline under the <em>Workplace Safety and Insurance Act</em>. For most workers this is the
              date of diagnosis. If you have already blown this deadline, don&rsquo;t assume it&rsquo;s over
              &mdash; WSIB has discretion to accept a late claim for long-latency diseases, particularly if there
              is a good reason for the delay.
            </li>
            <li>
              <strong>Death claim.</strong> If a worker died from an asbestos-related disease, surviving dependants
              can file a claim for survivor benefits. Same 6-month rule from when the connection to work was
              known, with similar discretion for late filing.
            </li>
          </ul>
          <p>
            Do not wait to see if you feel better. File the claim, then continue working with your doctor &mdash;
            you can withdraw or amend later.
          </p>

          <h2>Benefits WSIB may pay</h2>
          <ul>
            <li>
              <strong>Loss-of-earnings benefits</strong> &mdash; up to 85% of your net pre-injury earnings, subject
              to the maximum insurable earnings ceiling.
            </li>
            <li>
              <strong>Health-care costs</strong> &mdash; medical, hospital, drugs, equipment, and travel to
              appointments.
            </li>
            <li>
              <strong>Non-economic loss (NEL) payment</strong> &mdash; a lump-sum payment for permanent impairment,
              calculated as a percentage of the maximum based on a WSIB medical assessment.
            </li>
            <li>
              <strong>Survivor benefits</strong> &mdash; for the spouse and dependent children of a worker who died
              of the disease. Includes monthly payments, a lump sum, and burial expenses.
            </li>
            <li>
              <strong>Independent living allowance</strong> in some cases.
            </li>
          </ul>
          <p>
            Actual amounts depend on your pre-injury earnings, dependants, age at diagnosis, and impairment level. A
            lawyer familiar with WSIB claims can help you understand what to expect for your file.
          </p>
        </div>
      </section>

      {/* Appeals */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> If the claim is denied
          </h2>
          <p>Denial of a WSIB claim is not final. There are two levels of review:</p>
          <ol>
            <li>
              <strong>Internal WSIB reconsideration</strong> &mdash; ask the WSIB decision-maker or their Appeals
              Services Division to reconsider. You typically have 6 months from the decision to object.
            </li>
            <li>
              <strong>Workplace Safety and Insurance Appeals Tribunal (WSIAT)</strong> &mdash; an independent
              tribunal that hears appeals of final WSIB decisions. WSIAT can order WSIB to reverse a decision. You
              typically have 6 months from the final WSIB decision to file an appeal.
            </li>
          </ol>
          <p>
            Appeals for long-latency asbestos diseases often turn on exposure evidence &mdash; former co-workers,
            union records, historical workplace surveys, and medical opinions. This is exactly where a lawyer who
            specialises in WSIB occupational-disease claims tends to make a large difference.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Getting help with your WSIB asbestos claim
          </h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle Ontario WSIB asbestos-disease claims and typically offer a free initial
            consultation. We are not a law firm.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources &amp; official links</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.wsib.ca/en/injuredormissworkinjury/report-injury-or-illness"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WSIB &mdash; Report an injury or illness (Form 6/7/8)
              </a>
            </li>
            <li>
              <a
                href="https://www.wsib.ca/en/operational-policy-manual"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WSIB Operational Policy Manual (includes Policy 23-02-01 on asbestos)
              </a>
            </li>
            <li>
              <a
                href="https://www.wsib.ca/en/businesses/claims/benefits-payments"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WSIB &mdash; Benefit schedule
              </a>
            </li>
            <li>
              <a
                href="https://www.wsiat.on.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WSIAT &mdash; Workplace Safety and Insurance Appeals Tribunal
              </a>
            </li>
            <li>
              <a
                href="https://www.ontario.ca/laws/statute/97w16"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Workplace Safety and Insurance Act, 1997 (Ontario)
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Corrections:{" "}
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
