import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { MapPin, Users, Calendar } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "BC Shipyards and Asbestos: Burrard, Yarrows, and Victoria (WorkSafeBC Claims)",
  description:
    "British Columbia's shipyards — Burrard Dry Dock, Yarrows Ltd, Victoria Shipyards, and others — used asbestos insulation heavily from WWII into the 1980s. History of the workers exposed and how WorkSafeBC handles claims.",
  alternates: { canonical: "https://www.asbestosexposure.ca/bc-shipyards-asbestos" },
}

export default function BCShipyardsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "BC Shipyards and Asbestos",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/bc-shipyards-asbestos",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Asbestos in BC's shipyards"
        subtitle="From the WWII shipbuilding boom into the 1980s, British Columbia's shipyards ran on asbestos insulation. This is where it was used, who was exposed, and how WorkSafeBC handles claims today."
        icon={<MapPin className="h-8 w-8" />}
        iconText="Occupational history &mdash; British Columbia"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="grid sm:grid-cols-3 gap-3 mb-6">
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Calendar className="h-3 w-3" /> Peak exposure era
              </div>
              <div className="text-slate-900 font-medium mt-1">1940&ndash;1985</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Users className="h-3 w-3" /> WWII shipyard workforce
              </div>
              <div className="text-slate-900 font-medium mt-1">Over 30,000 across BC yards</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 flex items-center gap-1">
                <Users className="h-3 w-3" /> Fibre type
              </div>
              <div className="text-slate-900 font-medium mt-1">Chrysotile, amosite, some crocidolite</div>
            </div>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>Wartime demand built the exposure</h2>
          <p>
            When Canada&rsquo;s WWII shipbuilding program ramped up in 1940, BC&rsquo;s Vancouver Harbour and
            Esquimalt yards became major producers of merchant ships, corvettes, frigates, and Victory-type
            cargo vessels. By 1943 more than 30,000 people were working in BC shipyards. Almost every ship in that
            program used enormous quantities of asbestos-containing insulation on boilers, steam piping, exhausts,
            bulkhead penetrations, and machinery spaces.
          </p>
          <p>
            When the war ended, most of that workforce moved to peacetime shipbuilding, ship repair, and Naval
            refits. The asbestos kept being used &mdash; in new construction through the 1970s, and in repair,
            overhaul, and refit work well into the 1980s.
          </p>

          <h2>The major yards</h2>
          <ul>
            <li>
              <strong>Burrard Dry Dock Company</strong> (North Vancouver): Canada&rsquo;s largest wartime shipyard,
              built 111 vessels in WWII. Continued as Burrard-Yarrows Corporation and Versatile Pacific until
              closing in 1992.
            </li>
            <li>
              <strong>Yarrows Ltd</strong> (Esquimalt): major naval and merchant shipbuilder from 1912; became part
              of Burrard-Yarrows in the 1970s.
            </li>
            <li>
              <strong>Victoria Shipyards / Esquimalt Graving Dock</strong>: continues to operate. Extensive asbestos
              use in ship overhaul and refit work through the 1980s.
            </li>
            <li>
              <strong>North Van Ship Repair</strong>: major WWII builder, closed after the war but employed
              thousands.
            </li>
            <li>
              <strong>West Coast Shipbuilders</strong>: WWII-era yard on False Creek.
            </li>
            <li>
              <strong>Allied Shipbuilders</strong>: postwar shipbuilder in North Vancouver.
            </li>
            <li>
              <strong>Vancouver Shipyards</strong>: continues to operate today; extensive historical asbestos
              exposure during the mid-to-late 20th century.
            </li>
          </ul>

          <h2>Occupations most exposed</h2>
          <p>Asbestos exposure in shipyards was rarely limited to one trade. Fibres were everywhere:</p>
          <ul>
            <li>
              <strong>Insulators and laggers</strong> &mdash; highest direct exposure, applying and stripping pipe
              and boiler insulation.
            </li>
            <li>
              <strong>Boilermakers, welders, and shipfitters</strong> &mdash; working next to insulated systems, cutting
              or welding through insulated bulkheads.
            </li>
            <li>
              <strong>Pipefitters and steamfitters</strong> &mdash; routinely cutting and rebuilding insulated
              piping.
            </li>
            <li>
              <strong>Electricians</strong> &mdash; running cables through and around insulated machinery spaces.
            </li>
            <li>
              <strong>Machinists and mechanics</strong> &mdash; servicing engines, gearboxes, gaskets, and packing.
            </li>
            <li>
              <strong>Painters, cleaners, and labourers</strong> &mdash; often exposed to dust from tradespeople
              working around them.
            </li>
            <li>
              <strong>Shipyard clerks and supervisors</strong> &mdash; secondary exposure walking through work
              areas.
            </li>
          </ul>
          <p>
            <strong>Secondary (para-occupational) exposure</strong> to family members was very common. Shipyard
            workers wore work clothes home. Spouses laundering those clothes had substantial exposure over years.
          </p>

          <h2>Naval exposure</h2>
          <p>
            Royal Canadian Navy personnel who served on WWII- and Cold-War-era ships built or refitted in BC yards
            had significant asbestos exposure &mdash; particularly in engineering-branch trades. Veterans Affairs
            Canada has a distinct disability-benefit path for service-related asbestos-disease claims, separate from
            the WorkSafeBC path.
          </p>
        </div>
      </section>

      {/* Compensation */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">
            If you or a family member worked in a BC shipyard
          </h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>WorkSafeBC</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  WorkSafeBC recognises mesothelioma, lung cancer, asbestosis, laryngeal cancer, and (increasingly)
                  ovarian cancer as occupational diseases when there is documented asbestos exposure at work. Many
                  shipyard occupations qualify for presumptive coverage under the Rehabilitation Services &amp;
                  Claims Manual (RSCM).
                </p>
                <p>
                  Claims can be filed by the worker or, after a worker&rsquo;s death, by surviving dependants. See
                  our <Link href="/compensation">compensation page</Link>.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Civil claims and trust funds</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700 space-y-2">
                <p>
                  Many products used in BC shipyards came from US manufacturers that later filed for bankruptcy and
                  set up asbestos trust funds &mdash; Owens Corning (Kaylo insulation), Johns-Manville
                  (Marinite / pipe covering), Combustion Engineering, and others. A lawyer who handles shipyard
                  cases can identify which trusts apply to a particular exposure history.
                </p>
                <p>
                  Naval veterans should also consider a Veterans Affairs Canada disability claim separately from
                  civil options.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">BC shipyard exposure? Get advice.</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle WorkSafeBC and civil claims for BC shipyard workers and typically offer a
            free initial consultation.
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
                href="https://www.worksafebc.com/en/claims/benefits"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; Claim benefits
              </a>
            </li>
            <li>
              <a
                href="https://www.worksafebc.com/en/health-safety/hazards-exposures/asbestos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; Asbestos
              </a>
            </li>
            <li>
              <a
                href="https://www.veterans.gc.ca/en/health-support/physical-health-and-wellness/compensation-illness-injury"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Veterans Affairs Canada &mdash; Disability benefits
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
