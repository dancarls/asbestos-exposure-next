import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { FileText, Clock, ExternalLink, AlertTriangle } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "CNESST Asbestos Claim (Quebec): Reclamation, Coverage, and Appeals",
  description:
    "How Quebec's CNESST handles occupational-disease claims for asbestos exposure — recognised diseases under the LATMP, presumptive coverage annex, filing, benefits, and how the review and TAT appeal process works.",
  alternates: { canonical: "https://www.asbestosexposure.ca/cnesst-asbestos-claim" },
}

export default function CNESSTPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "CNESST Asbestos Claim (Quebec)",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/cnesst-asbestos-claim",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Filing a CNESST asbestos claim in Quebec"
        subtitle="How Quebec's Commission des normes, de l'&eacute;quit&eacute;, de la sant&eacute; et de la s&eacute;curit&eacute; du travail (CNESST) handles asbestos-related occupational disease claims — coverage under the LATMP, benefits, and appeals to the TAT."
        icon={<FileText className="h-8 w-8" />}
        iconText="Quebec &mdash; provincial claim mechanics"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>Short version:</strong> Quebec&rsquo;s <em>Loi sur les accidents du travail et les maladies
              professionnelles</em> (LATMP) treats mesothelioma, asbestosis, and asbestos-related lung cancer as
              occupational diseases. The law includes an Annex I list of presumptive occupational diseases; where a
              worker&rsquo;s history matches the listed occupations, CNESST is required to accept the disease as
              work-related unless proven otherwise.
            </p>
            <p className="text-sm text-slate-700 mt-3">
              With Quebec&rsquo;s long history of asbestos mining and milling (Thetford Mines, Val-des-Sources) and
              the sizeable industrial and construction workforce, CNESST processes a substantial number of
              asbestos-related claims each year.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What CNESST covers</h2>
          <ul>
            <li>
              <strong>Mesothelioma</strong> (m&eacute;soth&eacute;liome) &mdash; pleural, peritoneal, or pericardial.
            </li>
            <li>
              <strong>Lung cancer from asbestos exposure</strong> (cancer du poumon).
            </li>
            <li>
              <strong>Asbestosis</strong> (amiantose).
            </li>
            <li>
              <strong>Laryngeal cancer</strong> where significant exposure is documented.
            </li>
            <li>
              Other asbestos-related conditions considered on evidence.
            </li>
          </ul>

          <h2>Presumptive coverage under Annex I</h2>
          <p>
            The LATMP contains an annex listing occupational diseases and the occupations for which the disease is
            presumed to be occupational. For asbestos-related diseases, the covered occupational categories include
            miners and mill workers (with the largest historical cohort at Thetford Mines and Val-des-Sources),
            construction insulators, boilermakers, shipyard trades, and many industrial and maintenance workers.
          </p>
          <p>
            When your work history matches Annex I, the burden shifts to CNESST or the employer to show the disease
            is not work-related.
          </p>

          <h2>Who is covered</h2>
          <p>
            The LATMP covers most Quebec workers whose employer paid into the CNESST scheme at the time of exposure.
            This includes essentially all industrial, construction, mining, milling, and manufacturing employment
            over the past century. Federal-jurisdiction employees, self-employed workers, and some agricultural
            workers may need a different path.
          </p>
          <p>
            Quebec&rsquo;s mining and milling history means many claims involve workers who left the industry
            decades before their diagnosis. CNESST accepts and processes these long-latency claims routinely.
          </p>
        </div>
      </section>

      {/* Filing */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <FileText className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-slate-900">How to file (r&eacute;clamation du travailleur)</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>R&eacute;clamation du travailleur</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  The Worker&rsquo;s Claim form. Filed by the worker or, after death, by surviving dependants.
                  Documents the diagnosis and the work history including every employer, dates, and job titles.
                </p>
                <a
                  href="https://www.cnesst.gouv.qc.ca/en/prevention-and-safety/identify-correct-risks/occupational-diseases"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-700 underline inline-flex items-center gap-1"
                >
                  CNESST &mdash; Occupational disease claims <ExternalLink className="h-3 w-3" />
                </a>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Rapport m&eacute;dical (medical certificate)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  Your physician submits the diagnosis and an opinion on the work-relatedness. The medical file is
                  central to CNESST&rsquo;s decision, particularly for lung cancer where non-occupational causes
                  (like smoking) will be considered.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Employer notification</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  CNESST notifies the last employer (or the last employer where significant exposure occurred). For
                  long-latency diseases, that employer may no longer exist &mdash; CNESST proceeds using historical
                  records.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Comit&eacute; des maladies professionnelles pulmonaires (CMPP)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-3">
                <p>
                  For pulmonary claims (asbestosis, lung cancer, mesothelioma), the claim goes to CMPP, a specialist
                  medical panel. Their determination on causation is generally decisive in the first-instance
                  decision.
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
          <p>Key deadlines under the LATMP:</p>
          <ul>
            <li>
              <strong>Six months</strong> from the date the worker is aware of the connection between the disease
              and work. For long-latency diseases, this is typically the date of diagnosis. Missing this deadline
              is not automatically fatal &mdash; CNESST has discretion for good reason.
            </li>
            <li>
              <strong>Death claims</strong> &mdash; six months from the worker&rsquo;s death for the survivor
              portion.
            </li>
          </ul>

          <h2>Benefits CNESST may pay</h2>
          <ul>
            <li>
              <strong>Income replacement</strong> &mdash; 90% of net earnings, up to the maximum insurable earnings.
            </li>
            <li>
              <strong>Medical and rehabilitation benefits</strong> &mdash; care, drugs, equipment, travel.
            </li>
            <li>
              <strong>Permanent-impairment lump sum</strong> &mdash; based on a Bar&egrave;me d&rsquo;&eacute;valuation
              des atteintes permanentes evaluation.
            </li>
            <li>
              <strong>Survivor benefits</strong> &mdash; lump sum plus monthly pension for the surviving spouse and
              children, plus funeral costs.
            </li>
            <li>
              Home and vehicle modifications as required.
            </li>
          </ul>
        </div>
      </section>

      {/* Appeals */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> If the claim is denied
          </h2>
          <p>Quebec has a two-level review path:</p>
          <ol>
            <li>
              <strong>R&eacute;vision administrative (CNESST)</strong> &mdash; internal reconsideration. Request
              within 30 days of the initial decision.
            </li>
            <li>
              <strong>Tribunal administratif du travail &mdash; Division de la sant&eacute; et de la
              s&eacute;curit&eacute; du travail (TAT-SST)</strong> &mdash; the independent tribunal. Contest a
              R&eacute;vision decision within 45 days.
            </li>
          </ol>
          <p>
            Long-latency asbestos appeals are often decided on exposure evidence (mine and mill employment records,
            union records, historical dust surveys, INSPQ research) and specialist medical evidence. A lawyer or
            union representative familiar with LATMP appeals is often decisive at the TAT stage.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Help with your CNESST asbestos claim</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle Quebec CNESST claims and typically offer a free initial consultation. We
            are not a law firm.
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
                href="https://www.cnesst.gouv.qc.ca/en/prevention-and-safety/identify-correct-risks/occupational-diseases"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CNESST &mdash; Occupational diseases
              </a>
            </li>
            <li>
              <a
                href="https://www.legisquebec.gouv.qc.ca/en/document/cs/a-3.001"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Loi sur les accidents du travail et les maladies professionnelles (LATMP)
              </a>
            </li>
            <li>
              <a
                href="https://www.tat.gouv.qc.ca/en/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Tribunal administratif du travail (TAT)
              </a>
            </li>
            <li>
              <a
                href="https://www.inspq.qc.ca/en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                INSPQ &mdash; Quebec occupational health research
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
