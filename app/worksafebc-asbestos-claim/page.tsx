import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { FileText, Clock, ExternalLink, AlertTriangle } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "WorkSafeBC Asbestos Claim: How to File, Presumptive Coverage, Benefits, Appeals",
  description:
    "How WorkSafeBC handles asbestos-related occupational disease claims in British Columbia — presumptive coverage under the RSCM, benefit types, forms, deadlines, and how the review and appeals process works.",
  alternates: { canonical: "https://www.asbestosexposure.ca/worksafebc-asbestos-claim" },
}

export default function WorkSafeBCPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "WorkSafeBC Asbestos Claim",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/worksafebc-asbestos-claim",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Filing a WorkSafeBC asbestos claim"
        subtitle="How British Columbia's WorkSafeBC handles asbestos-related occupational disease — presumptive coverage under the Rehabilitation Services &amp; Claims Manual, benefits, deadlines, and appeals."
        icon={<FileText className="h-8 w-8" />}
        iconText="British Columbia &mdash; provincial claim mechanics"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>Short version:</strong> British Columbia&rsquo;s Workers Compensation Act, administered by
              WorkSafeBC, recognises mesothelioma, lung cancer, asbestosis, and laryngeal cancer as occupational
              diseases when they arise from workplace asbestos exposure. Presumptive coverage is documented in the
              Rehabilitation Services &amp; Claims Manual (RSCM). Presumption means WorkSafeBC accepts the disease
              is work-related unless there is clear evidence otherwise, provided you had qualifying exposure.
            </p>
            <p className="text-sm text-slate-700 mt-3">
              This page is information only. A lawyer or a workers&rsquo; advisor can help you prepare and defend a
              WorkSafeBC claim, particularly at the review and appeal stages.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What WorkSafeBC covers</h2>
          <p>WorkSafeBC covers the following asbestos-related diseases as occupational disease:</p>
          <ul>
            <li>
              <strong>Mesothelioma</strong> &mdash; malignant mesothelioma of the pleura, peritoneum, or pericardium.
              Presumptive coverage under Schedule B of the Workers Compensation Act.
            </li>
            <li>
              <strong>Lung cancer</strong> from asbestos exposure &mdash; presumptive coverage for many occupational
              categories with documented exposure.
            </li>
            <li>
              <strong>Asbestosis</strong> &mdash; the chronic scarring lung disease. Presumptive coverage.
            </li>
            <li>
              <strong>Laryngeal cancer</strong> &mdash; recognised, may require additional evidence of significant
              exposure.
            </li>
            <li>
              <strong>Other asbestos-related conditions</strong> &mdash; considered on evidence.
            </li>
          </ul>

          <h2>What &ldquo;presumptive coverage&rdquo; actually means</h2>
          <p>
            A presumption reverses the usual burden of proof. Normally you would need to prove your disease was
            caused by work. With presumption, WorkSafeBC accepts the connection unless there is clear evidence to the
            contrary, provided you meet the occupational-exposure criteria set out in the RSCM.
          </p>
          <p>
            The exposure criteria vary by disease. For mesothelioma, essentially any documented workplace asbestos
            exposure is generally accepted. For lung cancer, the RSCM sets more specific exposure duration and dose
            thresholds. For asbestosis, both diagnosis and exposure history are required.
          </p>

          <h2>Who is covered</h2>
          <p>
            WorkSafeBC covers most workers in BC whose employer was registered with WorkSafeBC at the time of the
            asbestos exposure. This includes shipyards, mines, mills, construction, insulation trades, boilermakers,
            electricians, mechanics, and most industrial employment across the past century. Some workers &mdash;
            self-employed, federally regulated (railway, aviation, telecom), or in some agricultural roles &mdash;
            may not be covered and may need a different path.
          </p>
          <p>
            <strong>Family members with secondary exposure</strong> (for example, a spouse who laundered
            asbestos-contaminated shipyard work clothes) may still be able to claim, particularly if the diseased
            person is a spouse or dependent of a covered worker. These claims are more complex; a lawyer&rsquo;s
            help is usually needed.
          </p>
        </div>
      </section>

      {/* Filing */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-slate-900">How to file</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Report the disease to WorkSafeBC</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Submit a Worker&rsquo;s Report of Injury or Occupational Disease. Online, by phone, or by paper
                  form. Include diagnosis details, all workplaces where you had potential asbestos exposure, and
                  employer names/dates.
                </p>
                <a
                  href="https://www.worksafebc.com/en/claims/report-workplace-injury-illness"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline inline-flex items-center gap-1"
                >
                  WorkSafeBC &mdash; report a claim <ExternalLink className="h-3 w-3" />
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Employer&rsquo;s Report</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Your current or last employer must submit an Employer&rsquo;s Report within 3 days of being
                  notified. For long-latency diseases the last employer at the time of significant exposure may no
                  longer exist &mdash; WorkSafeBC will still process the claim.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Physician&rsquo;s report</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Your physician submits a report of the diagnosis, tests, and clinical opinion on the exposure
                  connection. Your doctor&rsquo;s office is responsible.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Occupational Disease Section review</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  WorkSafeBC&rsquo;s Occupational Disease Services team reviews the file, may request additional
                  employment records, and decides whether the disease is accepted as occupational under the RSCM.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Deadlines */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <Clock className="h-6 w-6 text-amber-700 not-prose" /> Deadlines
          </h2>
          <p>Key clocks under the Workers Compensation Act:</p>
          <ul>
            <li>
              <strong>Three years to report the disease</strong> from the date you first became aware it was
              work-related. For long-latency diseases, this is often the date of diagnosis. Missing this deadline
              is not automatically fatal &mdash; WorkSafeBC has discretion to accept a late claim for good reason.
            </li>
            <li>
              <strong>Deceased worker&rsquo;s dependants:</strong> The three-year clock runs from the worker&rsquo;s
              death (for the fatal-claim portion). Do not delay filing survivor benefits.
            </li>
          </ul>

          <h2>Benefits WorkSafeBC may pay</h2>
          <ul>
            <li>
              <strong>Wage-loss benefits</strong> &mdash; up to 90% of net earnings, subject to the annual maximum
              wage rate.
            </li>
            <li>
              <strong>Health-care benefits</strong> &mdash; medical, hospital, drugs, equipment, and travel.
            </li>
            <li>
              <strong>Permanent disability benefit</strong> &mdash; monthly pension for permanent functional
              impairment, or a lower loss-of-earnings pension if actual earnings loss is worse.
            </li>
            <li>
              <strong>Fatal-claim benefits</strong> &mdash; for the surviving spouse and dependent children of a
              worker who died of the disease. Includes monthly pension, a lump sum, and funeral costs.
            </li>
            <li>
              <strong>Home and vehicle modification</strong> where required by the disease.
            </li>
          </ul>
          <p>
            Actual amounts depend on earnings, dependants, age, and impairment. A lawyer can help you estimate the
            realistic range for your file.
          </p>
        </div>
      </section>

      {/* Appeals */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> If the claim is denied
          </h2>
          <p>BC has a two-level appeal process:</p>
          <ol>
            <li>
              <strong>Review Division (WorkSafeBC)</strong> &mdash; the internal review body. File a Request for
              Review within 90 days of the WorkSafeBC decision.
            </li>
            <li>
              <strong>Workers&rsquo; Compensation Appeal Tribunal (WCAT)</strong> &mdash; the independent tribunal
              that hears appeals from Review Division decisions. File within 30 days of the Review Division
              decision.
            </li>
          </ol>
          <p>
            The <strong>Workers&rsquo; Advisers Office</strong> (a free provincial service) can help unrepresented
            workers with reviews and appeals. Complex asbestos-disease appeals &mdash; particularly where exposure
            evidence is thin or the employer no longer exists &mdash; often benefit from a lawyer.
          </p>
          <p>
            <a
              href="https://www.gov.bc.ca/labour/workers-advisers-office"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline"
            >
              Workers&rsquo; Advisers Office (free) <ExternalLink className="inline h-3 w-3" />
            </a>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Help with your WorkSafeBC asbestos claim</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle BC asbestos-disease claims and typically offer a free initial
            consultation. We are not a law firm.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.worksafebc.com/en/claims/report-workplace-injury-illness"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; report an injury/illness
              </a>
            </li>
            <li>
              <a
                href="https://www.worksafebc.com/en/claims/benefits"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; benefits
              </a>
            </li>
            <li>
              <a
                href="https://www.worksafebc.com/en/law-policy/claims-rehabilitation/rehabilitation-services-claims-manual-volume-ii"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Rehabilitation Services &amp; Claims Manual, Vol. II (RSCM)
              </a>
            </li>
            <li>
              <a
                href="https://www.wcat.bc.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Workers&rsquo; Compensation Appeal Tribunal (WCAT)
              </a>
            </li>
            <li>
              <a
                href="https://www.gov.bc.ca/labour/workers-advisers-office"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Workers&rsquo; Advisers Office (Government of BC)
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
