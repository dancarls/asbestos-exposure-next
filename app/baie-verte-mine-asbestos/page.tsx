import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { MapPin, Factory, Users, Calendar } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Baie Verte Asbestos Mine (Newfoundland): History, Workers, Compensation",
  description:
    "The Advocate Mines chrysotile operation at Baie Verte, Newfoundland ran from 1963 to 1995. Full history of the mine, worker exposure, community concerns, and how WorkplaceNL handles asbestos-disease claims today.",
  alternates: { canonical: "https://www.asbestosexposure.ca/baie-verte-mine-asbestos" },
}

export default function BaieVertePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Baie Verte Asbestos Mine: History, Workers, and Compensation",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/baie-verte-mine-asbestos",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="The Baie Verte asbestos mine"
        subtitle="From 1963 to 1995 the Advocate Mines operation at Baie Verte, Newfoundland was Atlantic Canada's largest asbestos producer. History, workers, and Newfoundland &amp; Labrador compensation."
        icon={<MapPin className="h-8 w-8" />}
        iconText="Occupational history &mdash; Newfoundland"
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
              <div className="text-slate-900 font-medium mt-1">1963&ndash;1995</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Factory className="h-3 w-3" /> Operator
              </div>
              <div className="text-slate-900 font-medium mt-1">Advocate Mines / Baie Verte Mines Inc.</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Users className="h-3 w-3" /> Peak workforce
              </div>
              <div className="text-slate-900 font-medium mt-1">Around 700 direct workers at peak</div>
            </div>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>The mine that anchored a Newfoundland town</h2>
          <p>
            The chrysotile deposit at Baie Verte, on Newfoundland&rsquo;s northern peninsula, was worked commercially
            from 1963 to 1995. The operator was Advocate Mines Ltd., later Baie Verte Mines Inc. At its peak the
            mine employed around 700 people directly and was the economic anchor of the town.
          </p>
          <p>
            Baie Verte&rsquo;s chrysotile was shipped for use in cement products, insulation, and reinforcement
            fibres, both domestically and abroad. Along with Thetford Mines and the town of Asbestos in Quebec, it
            made Canada the world&rsquo;s largest asbestos exporter for much of the twentieth century.
          </p>

          <h2>The 1978 strike and its aftermath</h2>
          <p>
            In 1978 workers at Baie Verte went on strike for improved dust control after a series of internal health
            surveys documented widespread lung disease among the workforce. The Baie Verte strike is remembered as
            one of the first Canadian labour actions where occupational asbestos disease itself &mdash; not wages or
            hours &mdash; was the central demand. It led to improved dust-suppression measures at the mine and
            influenced provincial workplace-safety regulation across Canada.
          </p>

          <h2>Occupations most exposed</h2>
          <ul>
            <li>Underground and open-pit miners</li>
            <li>Mill workers &mdash; especially crushing, drying, and bagging areas</li>
            <li>Millwrights, mechanics, and electricians who worked on dust-coated equipment</li>
            <li>Truck drivers moving dry fibre and tailings</li>
            <li>Warehouse workers handling bagged fibre for shipment</li>
            <li>Cleaners and support staff in mill buildings</li>
          </ul>
          <p>
            <strong>Secondary exposure to families</strong> &mdash; particularly spouses laundering work clothes and
            children playing on tailings piles &mdash; is documented for the Baie Verte community and continues to
            be a factor in modern WorkplaceNL and civil claims.
          </p>

          <h2>Environmental legacy</h2>
          <p>
            Tailings piles from the mine dominate the landscape around Baie Verte. Community groups and provincial
            researchers have documented lingering environmental concerns, and periodic remediation of specific sites
            (including former mill areas) has taken place. Residents who lived near the operation for extended
            periods without ever working there are also considered at elevated risk.
          </p>
        </div>
      </section>

      {/* Compensation */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            If you or a family member worked at Baie Verte
          </h2>
          <p className="text-slate-700 mb-6 max-w-3xl">
            Asbestos-related disease typically develops 20&ndash;50 years after the exposure. A worker whose last
            shift was in 1995 may only be receiving a diagnosis today.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>WorkplaceNL</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  Newfoundland and Labrador&rsquo;s workers&rsquo; compensation authority recognises asbestos-related
                  disease &mdash; mesothelioma, asbestosis, lung cancer, laryngeal cancer &mdash; as occupational
                  disease. Presumptive coverage applies for many mining and mill occupations at Baie Verte given
                  documented employment.
                </p>
                <p>
                  Claims may be filed by the worker or, after a worker&rsquo;s death, by surviving dependants. A
                  lawyer familiar with WorkplaceNL claims can help gather the employment and medical evidence.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Civil claims and trust funds</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  Some cases involve civil claims against product manufacturers whose asbestos-containing equipment
                  was used at the mine, or against Advocate Mines successors. Family members with secondary
                  exposure who were not covered employees may have civil options.
                </p>
                <p>
                  Certain US asbestos trust funds pay claims to Canadian workers exposed to their sponsors&rsquo;
                  products &mdash; typically insulation, gaskets, and packing materials used in mill equipment.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Baie Verte exposure? Talk to a lawyer.</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle WorkplaceNL and civil claims for Newfoundland asbestos-disease cases and
            typically offer a free initial consultation.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources</h3>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://workplacenl.ca/workers/injuries-and-illnesses/benefits/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkplaceNL &mdash; Occupational disease benefits
              </a>
            </li>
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
