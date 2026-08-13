import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { AlertTriangle, ExternalLink, Calendar, Home } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "When Was Asbestos Banned in Canada? A Complete Timeline (2018 Ban Explained)",
  description:
    "Asbestos was fully banned in Canada in 2018. A plain-language Canadian timeline of asbestos use, the 2018 Prohibition of Asbestos Regulations, exemptions, provincial rules, and what the ban does and does not mean for older homes.",
  alternates: { canonical: "https://www.asbestosexposure.ca/asbestos-ban-canada" },
  openGraph: {
    url: "https://www.asbestosexposure.ca/asbestos-ban-canada",
    title: "When Was Asbestos Banned in Canada? A Complete Timeline",
    description:
      "Canada's federal ban on asbestos took effect December 30, 2018. Timeline, exemptions, provincial rules, and what the ban means for older Canadian homes and workplaces.",
  },
}

export default function AsbestosBanCanadaPage() {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "When Was Asbestos Banned in Canada? A Complete Timeline",
      description:
        "Canada's federal ban on asbestos took effect in 2018. Full timeline of Canadian asbestos regulation, exemptions, and what the ban does not cover.",
      author: { "@type": "Organization", name: "AsbestosExposure.ca" },
      publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
      dateModified: LAST_REVIEWED,
      mainEntityOfPage: "https://www.asbestosexposure.ca/asbestos-ban-canada",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "When was asbestos banned in Canada?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "The federal ban on the import, sale, and use of asbestos and asbestos-containing products in Canada took effect on December 30, 2018 under the Prohibition of Asbestos and Products Containing Asbestos Regulations. A small number of narrow exemptions apply (military, nuclear facilities, chlor-alkali facilities during a transition period, museum displays, and specific replacement parts).",
          },
        },
        {
          "@type": "Question",
          name: "Is asbestos still used in Canada?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "New asbestos and new asbestos-containing products are prohibited in Canada as of December 30, 2018. However, asbestos remains present in millions of buildings, ships, industrial equipment, and infrastructure installed before the ban. The ban is forward-looking; it does not require existing asbestos to be removed.",
          },
        },
        {
          "@type": "Question",
          name: "When did Canada stop mining asbestos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Canadian asbestos mining ended in 2011 when the Jeffrey Mine in the town of Asbestos, Quebec (renamed Val-des-Sources in 2020) ceased production. Thetford Mines, the other historical Quebec asbestos centre, ended production in 2011 as well.",
          },
        },
        {
          "@type": "Question",
          name: "Are older Canadian homes still allowed to contain asbestos?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. The 2018 ban applies to new import, sale, and installation. Materials already in place — insulation, vinyl flooring, popcorn ceilings, cement products, drywall joint compound, pipe wrap and others — are not required to be removed. Provincial workplace safety laws control how they must be handled during renovation or demolition.",
          },
        },
      ],
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="When was asbestos banned in Canada?"
        subtitle="Canada's federal ban took effect December 30, 2018. Here is the complete timeline — plus the exemptions, provincial rules, and what the ban does and doesn't do for older homes."
        icon={<Calendar className="h-8 w-8" />}
        iconText="Timeline &amp; regulatory guide"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      {/* Answer up top for featured-snippet capture */}
      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>The short answer:</strong> The federal ban on the import, sale, and use of asbestos and
              asbestos-containing products in Canada took effect on{" "}
              <strong>December 30, 2018</strong>, under the{" "}
              <em>Prohibition of Asbestos and Products Containing Asbestos Regulations</em> (SOR/2018-196), enacted
              under the <em>Canadian Environmental Protection Act, 1999</em>.
            </p>
            <p className="text-sm text-slate-700 mt-3">
              A narrow set of exemptions applies (military uses, nuclear facilities, museum displays, and a small
              number of transitional industrial uses). Canadian asbestos mining ended in 2011, seven years before the
              ban.
            </p>
          </div>

          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      {/* Full timeline */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>Full Canadian asbestos regulation timeline</h2>
          <p>
            Canada&rsquo;s relationship with asbestos is longer than most countries&rsquo;. Quebec was one of the
            world&rsquo;s largest asbestos producers for more than a century, and Canadian regulation followed
            industrial policy, not medical evidence, for decades. The full picture:
          </p>

          <h3>1876 &mdash; Commercial asbestos mining begins in Quebec</h3>
          <p>
            The first commercial asbestos deposits are worked in what becomes Thetford Mines, Quebec, and later in
            the town of Asbestos (renamed Val-des-Sources in 2020). Quebec would dominate world chrysotile
            production for most of the twentieth century.
          </p>

          <h3>1930s &ndash; 1970s &mdash; Widespread industrial and residential use</h3>
          <p>
            Asbestos is used across Canadian construction (insulation, cement products, drywall joint compound,
            flooring, textured coatings), shipbuilding, railway equipment, power generation, refineries, chemical
            plants, and consumer products including brake pads and stovetop pads. Health harms are documented from
            the 1930s onward but industrial demand keeps use rising into the 1970s.
          </p>

          <h3>1985 &mdash; Federal ban on crocidolite (blue asbestos)</h3>
          <p>
            Canada prohibits the use of crocidolite &mdash; the amphibole asbestos type most strongly linked to
            mesothelioma &mdash; in most applications. Chrysotile and amosite remain legal.
          </p>

          <h3>Late 1980s &mdash; Building codes shift away from asbestos in new construction</h3>
          <p>
            Provincial building codes and industry practice move away from asbestos-containing materials in new
            construction, largely on liability grounds. Products already in inventory continue to be sold and
            installed for years.
          </p>

          <h3>1990s &ndash; 2000s &mdash; Provincial workplace regulations tighten</h3>
          <p>
            Each province updates its occupational-health regulations to require asbestos-management plans, worker
            training, and licensed abatement for controlled removal. Federal exports of Canadian chrysotile
            continue, mostly to developing countries, drawing international criticism.
          </p>

          <h3>2011 &mdash; Canadian asbestos mining ends</h3>
          <p>
            The Jeffrey Mine in the town of Asbestos, Quebec, ceases production. Thetford Mines ends operations the
            same year. Canada no longer produces asbestos, but continues to import and use it.
          </p>

          <h3>2016 &mdash; Federal government commits to a full ban</h3>
          <p>
            The Government of Canada announces a comprehensive ban on asbestos, ending decades of position that
            &ldquo;controlled use&rdquo; was safe. The commitment includes updating federal building codes and
            occupational-health rules.
          </p>

          <h3>December 30, 2018 &mdash; The federal ban takes effect</h3>
          <p>
            The <em>Prohibition of Asbestos and Products Containing Asbestos Regulations</em> come into force under
            the <em>Canadian Environmental Protection Act, 1999</em>. The ban applies to:
          </p>
          <ul>
            <li>Importing asbestos into Canada</li>
            <li>Selling asbestos or asbestos-containing products</li>
            <li>Using asbestos to manufacture new products</li>
          </ul>
          <p>
            Also in 2018, Canada expands the <em>Export of Substances on the Export Control List Regulations</em> to
            capture asbestos, effectively ending Canadian asbestos exports.
          </p>

          <h3>2020 &mdash; The town of Asbestos renames itself Val-des-Sources</h3>
          <p>
            The former Quebec mining town changes its name to reflect a post-mining identity and to distance itself
            from the industry&rsquo;s legacy.
          </p>

          <h3>Today (post-2018) &mdash; Legacy asbestos, controlled removal</h3>
          <p>
            New asbestos and asbestos-containing products cannot lawfully enter Canadian commerce. Legacy asbestos
            in existing buildings, ships, and equipment is governed by provincial workplace-safety law &mdash; not
            the federal ban.
          </p>
        </div>
      </section>

      {/* Exemptions */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <AlertTriangle className="h-6 w-6 text-amber-700" />
            <h2 className="text-3xl font-bold text-slate-900">Exemptions to the 2018 ban</h2>
          </div>
          <p className="text-slate-700 mb-6 max-w-3xl">
            The regulations carve out a narrow set of activities where asbestos may still be used under strict
            conditions. The exemptions exist because a full immediate ban would have been impractical for a few
            legacy industrial and defence applications; they are not a general loophole.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Military applications</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                Certain Canadian Armed Forces uses (for example, specialised gaskets and seals in ageing equipment)
                where no non-asbestos alternative is available, subject to disclosure and reporting.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Nuclear facilities</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                Specific applications inside Canadian nuclear facilities, again limited to legacy equipment where
                substitutes are not proven safe.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Chlor-alkali industry (transitional)</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                A time-limited exemption for asbestos diaphragms in chlor-alkali plants, with a phase-out schedule
                requiring replacement.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Museum &amp; educational displays</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                Sealed museum exhibits illustrating historical use, subject to labelling and containment requirements.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Servicing legacy equipment</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                Replacement of specific asbestos-containing parts in equipment installed before the ban, where a
                substitute is not commercially available; typically industrial gaskets and brake pads for very old
                vehicles.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Mining residues</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                Legacy mining residues (tailings piles from Thetford Mines and Val-des-Sources) are regulated
                separately; the 2018 ban does not authorise commercial recovery of asbestos from them.
              </CardContent>
            </Card>
          </div>
          <p className="text-xs text-slate-600 mt-4">
            Exemptions are narrow, defined in the regulations, and reviewed periodically. Full text:{" "}
            <a
              href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-196/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700 underline"
            >
              Prohibition of Asbestos and Products Containing Asbestos Regulations (SOR/2018-196){" "}
              <ExternalLink className="inline h-3 w-3" />
            </a>
          </p>
        </div>
      </section>

      {/* What the ban does NOT do */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What the 2018 ban does not do</h2>
          <p>
            This is where the ban is most commonly misunderstood. In particular, the federal ban:
          </p>
          <ul>
            <li>
              <strong>Does not require asbestos already in place to be removed.</strong> Insulation, vinyl flooring,
              popcorn ceilings, pipe wrap, drywall compound, and cement products installed before 2018 remain in
              millions of Canadian homes and workplaces. Removing them is governed by provincial workplace-safety
              law, not the federal ban.
            </li>
            <li>
              <strong>Does not compensate people previously exposed.</strong> Compensation for asbestos-related
              disease is a separate matter, handled through provincial workers&rsquo; compensation boards,
              asbestos trust funds, and, in some cases, civil claims.{" "}
              <Link href="/compensation">See our compensation page &rarr;</Link>
            </li>
            <li>
              <strong>Does not regulate legacy tailings piles.</strong> Waste rock piles from the historical Thetford
              Mines and Val-des-Sources operations are addressed under separate provincial and federal rules.
            </li>
            <li>
              <strong>Does not eliminate exposure risk.</strong> Legacy asbestos will be a health issue in Canada for
              decades. The Canadian Cancer Society and Statistics Canada continue to report asbestos-related disease
              deaths annually, reflecting exposures that occurred years before the ban.
            </li>
          </ul>
        </div>
      </section>

      {/* Provincial context */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Provincial rules on legacy asbestos</h2>
          <p className="text-slate-700 mb-6 max-w-3xl">
            The federal ban ends new commerce in asbestos. What happens with the asbestos already in a Canadian
            building is a provincial matter, controlled by each province&rsquo;s workplace-safety board and
            occupational-health regulation.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="p-3 font-semibold">Province</th>
                  <th className="p-3 font-semibold">Key regulator</th>
                  <th className="p-3 font-semibold">Typical pre-work requirement</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-medium text-slate-900">Ontario</td>
                  <td className="p-3">Ministry of Labour, Immigration, Training and Skills Development (Reg. 278/05)</td>
                  <td className="p-3">Asbestos survey and management program for any pre-1986 building before renovation</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">British Columbia</td>
                  <td className="p-3">WorkSafeBC (OHSR Part 6)</td>
                  <td className="p-3">
                    Employer must have an inventory of asbestos-containing materials before work; licensed abatement
                    for many categories
                  </td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Quebec</td>
                  <td className="p-3">CNESST (Regulation respecting occupational health and safety)</td>
                  <td className="p-3">Employer must locate, identify, and manage asbestos before work in buildings</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Alberta</td>
                  <td className="p-3">OHS Alberta (Asbestos Abatement Manual)</td>
                  <td className="p-3">Notification and controlled work practices; codes for Type 1, 2, and 3 work</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">All other provinces</td>
                  <td className="p-3">Provincial WCB / workplace safety act</td>
                  <td className="p-3">
                    Broadly similar: identify, control, notify before disturbing suspected asbestos in a workplace
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Provincial rules change periodically. Follow the links on our{" "}
            <Link href="/compensation" className="underline">
              compensation page
            </Link>{" "}
            for each board&rsquo;s current regulation.
          </p>
        </div>
      </section>

      {/* Homeowner section */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <Home className="h-6 w-6 text-blue-700 not-prose" /> What the ban means if you own an older Canadian home
          </h2>
          <p>
            If your home was built or last renovated before the late 1980s, the federal ban does not change your
            situation. Materials that may contain asbestos remain undisturbed and, if left alone, present limited
            immediate risk. Risk arises when the material is cut, sanded, drilled, or removed without proper
            controls.
          </p>
          <p>Practical implications:</p>
          <ul>
            <li>
              <strong>Before any renovation, test suspected materials.</strong> A PLM bulk sample costs $25&ndash;$50
              at a CALA-accredited Canadian lab. See our <Link href="/asbestos-testing">asbestos testing guide</Link>.
            </li>
            <li>
              <strong>Do not sand or scrape old drywall joint compound, plaster, or popcorn ceilings</strong> in a
              pre-1990 home without testing first.
            </li>
            <li>
              <strong>Vermiculite attic insulation</strong> installed before the mid-1990s was frequently
              contaminated with amphibole asbestos. See{" "}
              <Link href="/vermiculite-zonolite-insulation">our Zonolite guide</Link>.
            </li>
            <li>
              <strong>Popcorn (stipple/textured) ceilings</strong> installed before the mid-1980s may contain
              chrysotile. See{" "}
              <Link href="/popcorn-ceiling-asbestos">our popcorn-ceiling guide</Link>.
            </li>
            <li>
              <strong>If removal is required, hire a licensed abatement contractor</strong> licensed under the
              provincial workplace-safety authority in your province.
            </li>
          </ul>
        </div>
      </section>

      {/* Exposure & compensation */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What the ban does not do for people previously exposed</h2>
          <p>
            Most asbestos-related disease diagnosed in Canada today reflects exposure that occurred 20 to 50 years
            ago &mdash; long before the 2018 ban. The ban is forward-looking; it does not create or change any
            entitlement to compensation.
          </p>
          <p>
            If you or a family member was exposed &mdash; occupationally, through secondary contact (for example,
            laundering work clothes), or through a specific incident such as a renovation or a mine-town childhood
            &mdash; there may be options through provincial workers&rsquo; compensation, asbestos trust funds, or a
            civil claim.
          </p>
          <p>
            <Link href="/compensation" className="text-blue-700 underline">
              How compensation works in Canada &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Concerned about past asbestos exposure?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            The 2018 ban doesn&rsquo;t change what you may be entitled to for exposure that already happened.
            Lawyers in our network handle Canadian asbestos-disease claims and typically offer a free initial
            consultation.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
          <p className="mt-4 text-xs text-blue-100">
            We are not a law firm. See our{" "}
            <Link href="/disclaimer" className="underline">
              disclaimer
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
                href="https://laws-lois.justice.gc.ca/eng/regulations/SOR-2018-196/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Prohibition of Asbestos and Products Containing Asbestos Regulations (SOR/2018-196) &mdash; Justice
                Laws Canada
              </a>
            </li>
            <li>
              <a
                href="https://www.canada.ca/en/environment-climate-change/services/canadian-environmental-protection-act-registry/asbestos-prohibition-regulations.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Environment and Climate Change Canada &mdash; Asbestos prohibition regulations overview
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
            <li>
              <a
                href="https://www.canada.ca/en/health-canada/services/publications/healthy-living/vermiculite-insulation-containing-amphibole-asbestos.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Health Canada &mdash; Vermiculite insulation containing amphibole asbestos
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Corrections:{" "}
            <a href="mailto:info@asbestosexposure.ca" className="underline">
              info@asbestosexposure.ca
            </a>
            . See our <Link href="/editorial-policy" className="underline">editorial policy</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
