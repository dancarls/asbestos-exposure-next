import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { MapPin, Factory, Users, Calendar } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Thetford Mines Asbestos: History, Workers, and Compensation (Quebec)",
  description:
    "For over a century Thetford Mines was one of the world's largest chrysotile asbestos operations. History of the mines, the workers exposed, and how Quebec's CNESST handles asbestos-disease claims today.",
  alternates: { canonical: "https://www.asbestosexposure.ca/thetford-mines-asbestos" },
}

export default function ThetfordMinesPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Thetford Mines Asbestos: History, Workers, and Compensation",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/thetford-mines-asbestos",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Thetford Mines and asbestos"
        subtitle="From 1876 to 2011 Thetford Mines was one of the largest chrysotile asbestos operations on Earth. This is the history — and what compensation options exist for former workers, their families, and residents."
        icon={<MapPin className="h-8 w-8" />}
        iconText="Occupational history &mdash; Quebec"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Operating period
              </div>
              <div className="text-slate-900 font-medium mt-1">1876&ndash;2011</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Factory className="h-3 w-3" /> Fibre type
              </div>
              <div className="text-slate-900 font-medium mt-1">Chrysotile (white asbestos)</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Users className="h-3 w-3" /> Peak workforce
              </div>
              <div className="text-slate-900 font-medium mt-1">
                Approx. 6,000+ direct miners &amp; mill workers (mid-20th century)
              </div>
            </div>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>A century and a third of asbestos mining</h2>
          <p>
            The town of Thetford Mines sits in the Appalachian foothills of Chaudi&egrave;re-Appalaches, Quebec, on
            one of the largest chrysotile deposits ever discovered. Commercial mining began in 1876 and continued
            almost without interruption until 2011. During the mid-twentieth century, Thetford Mines and the sister
            town of Asbestos (renamed Val-des-Sources in 2020) together made Quebec the world&rsquo;s leading
            asbestos producer.
          </p>
          <p>
            The mines were run at various times by companies including Bell Asbestos, Johns-Manville (through
            subsidiaries), Asbestos Corporation Limited, Lac d&rsquo;Amiante du Qu&eacute;bec (LAQ), and finally
            LAB Chrysotile. Chrysotile from Thetford was shipped worldwide for use in cement products, insulation,
            textiles, brake linings, and joint compound.
          </p>

          <h2>Working conditions and exposure</h2>
          <p>
            Underground and open-pit mining, milling, dry-fibre bagging, and truck haulage all produced heavy
            airborne fibre exposure. For most of the twentieth century, dust controls were minimal by modern
            standards. Workers described &ldquo;dust like snow&rdquo; in the mills.
          </p>
          <p>Occupations with the heaviest exposure at Thetford include:</p>
          <ul>
            <li>Underground and open-pit miners</li>
            <li>Mill operators, sorters, and baggers</li>
            <li>Maintenance workers and millwrights</li>
            <li>Truck drivers hauling raw fibre</li>
            <li>Shop workers repairing dust-coated equipment</li>
            <li>Cleaners and janitors in mill buildings</li>
          </ul>
          <p>
            <strong>Secondary (para-occupational) exposure</strong> is a major issue for Thetford: for generations,
            workers brought fibre home on clothes, boots, and hair. Family members &mdash; especially the wives who
            laundered work clothes and children who played nearby &mdash; had substantial secondary exposure. This
            is a recognised route of exposure in modern CNESST and civil claims.
          </p>

          <h2>Community and environmental exposure</h2>
          <p>
            Beyond the workforce, Thetford Mines had community-level exposure that few other places in Canada
            experienced. Tailings piles &mdash; enormous mounds of waste rock left after the fibre was extracted
            &mdash; ring the town. Airborne dust from the mills reached residential streets for decades. Sidewalks
            were sometimes surfaced with mine tailings.
          </p>
          <p>
            Environmental exposure is harder to quantify and harder to compensate than direct occupational
            exposure, but researchers have documented elevated rates of mesothelioma and other asbestos-related
            disease in Thetford residents who never worked in the mines.
          </p>

          <h2>Timeline</h2>
          <ul>
            <li>
              <strong>1876:</strong> First commercial asbestos mining at Thetford. Mining spreads through the
              township over the next decade.
            </li>
            <li>
              <strong>1880s&ndash;1930s:</strong> Rapid expansion. Thetford becomes the anchor of Quebec&rsquo;s
              asbestos industry.
            </li>
            <li>
              <strong>1949:</strong> The Asbestos Strike &mdash; a five-month strike centred on Asbestos and
              Thetford Mines &mdash; becomes a landmark moment in Quebec labour history.
            </li>
            <li>
              <strong>1970s:</strong> First large-scale documentation of asbestos-related disease in Thetford
              workers by Quebec occupational-health researchers.
            </li>
            <li>
              <strong>1980s&ndash;1990s:</strong> World demand for chrysotile declines as bans spread across
              developed countries. Thetford production continues, mostly for export to developing markets.
            </li>
            <li>
              <strong>2011:</strong> The last operating mine at Thetford closes. Canadian asbestos mining ends.
            </li>
            <li>
              <strong>2018:</strong> Canada&rsquo;s federal ban on asbestos import, sale, and use takes effect.
            </li>
          </ul>
        </div>
      </section>

      {/* Compensation section */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            If you or a family member worked at Thetford Mines
          </h2>
          <p className="text-slate-700 mb-6 max-w-3xl">
            Diseases from Thetford Mines exposure are typically diagnosed decades after the work &mdash; latency
            for mesothelioma and asbestosis is 20&ndash;50 years. A miner who last worked underground in 1985 may
            only be diagnosed in the 2020s.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>CNESST (workers&rsquo; compensation)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  Quebec&rsquo;s workers&rsquo; compensation authority, Commission des normes, de l&rsquo;&eacute;quit&eacute;,
                  de la sant&eacute; et de la s&eacute;curit&eacute; du travail (CNESST), recognises asbestos-related
                  disease including mesothelioma, lung cancer, asbestosis, and laryngeal cancer as occupational
                  diseases under the <em>Loi sur les accidents du travail et les maladies professionnelles</em>.
                </p>
                <p>
                  Presumptive coverage applies for many occupational categories when documented mine or mill
                  employment is on record. Claims can be filed by the worker or, after a worker&rsquo;s death, by
                  the surviving spouse or dependants.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Civil claims and trust funds</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  In addition to CNESST, some cases involve civil claims &mdash; particularly for product
                  manufacturers whose asbestos-containing products were used in the mines and mills, and for family
                  members exposed secondarily who were not covered employees.
                </p>
                <p>
                  Certain US asbestos trust funds also pay claims to Canadian workers with documented exposure to
                  their bankrupt sponsors&rsquo; products. A lawyer who handles Canadian asbestos claims can
                  identify which trusts, if any, apply to a particular exposure history.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Worked at Thetford Mines? Family member did?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle Quebec CNESST and civil claims for asbestos-disease cases. Initial
            consultations are typically free. We are not a law firm.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources &amp; further reading</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.cnesst.gouv.qc.ca/en/prevention-and-safety/identify-correct-risks/list-of-industries-and-professions"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CNESST &mdash; Occupational disease and industry classifications
              </a>
            </li>
            <li>
              <a
                href="https://www.inspq.qc.ca/en"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Institut national de sant&eacute; publique du Qu&eacute;bec (INSPQ) &mdash; asbestos research reports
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
              <a
                href="https://publications.iarc.fr/Book-And-Report-Series/Iarc-Monographs-On-The-Identification-Of-Carcinogenic-Hazards-To-Humans/A-Review-Of-Human-Carcinogens-Part-C-Arsenic-Metals-Fibres-And-Dusts-2012"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                IARC Monograph 100C &mdash; Asbestos (2012)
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
