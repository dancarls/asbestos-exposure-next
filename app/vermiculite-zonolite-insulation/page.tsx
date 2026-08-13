import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { AlertTriangle, Home, ExternalLink } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Vermiculite &amp; Zonolite Insulation in Canada: Identification, Risk, and What to Do",
  description:
    "Vermiculite attic insulation sold in Canada — especially the Zonolite brand — was frequently contaminated with amphibole asbestos from the Libby, Montana mine. How to identify it, why it's a risk, and what Canadian homeowners should do.",
  alternates: { canonical: "https://www.asbestosexposure.ca/vermiculite-zonolite-insulation" },
}

export default function VermiculitePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Vermiculite &amp; Zonolite Insulation in Canada: Identification, Risk, and What to Do",
    description:
      "Guide to vermiculite attic insulation in Canadian homes, particularly Zonolite from Libby, Montana — identification, testing, and safe handling.",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/vermiculite-zonolite-insulation",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Vermiculite &amp; Zonolite insulation in Canadian homes"
        subtitle="Vermiculite attic insulation is not itself asbestos, but a huge proportion sold in Canada came from a single mine that was heavily contaminated with amphibole asbestos. Here's how to identify it and what to do."
        icon={<Home className="h-8 w-8" />}
        iconText="Canadian homeowner guide"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>The short version:</strong> If your Canadian home has loose, pebbly, gold-brown, silver-grey,
              or gunmetal-coloured attic insulation, it may be vermiculite &mdash; and if it was installed before
              the mid-1990s, it is likely to be Zonolite-brand vermiculite from the W.R. Grace mine in Libby,
              Montana, which was contaminated with tremolite&ndash;actinolite asbestos.
            </p>
            <p className="text-sm text-slate-700 mt-3">
              Health Canada&rsquo;s guidance: if the material is undisturbed and sealed off from your living space,
              leaving it in place is the lowest-risk option. Do not sweep, vacuum, or disturb it for any reason.
              Test before any renovation, wiring, or plumbing work in the attic.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What is vermiculite?</h2>
          <p>
            Vermiculite is a naturally occurring mineral that expands dramatically when heated, producing lightweight
            pebble-like particles. It is not itself asbestos. Expanded vermiculite has been used as attic and wall
            insulation, as a soil amendment, and as a filler in fireproofing products since the 1920s.
          </p>
          <p>
            Not all vermiculite is asbestos-contaminated. The problem is specific to a particular mine.
          </p>

          <h2>The Libby, Montana problem</h2>
          <p>
            From roughly 1919 to 1990, the W.R. Grace mine near Libby, Montana produced up to 80% of the world&rsquo;s
            vermiculite. It was sold under the brand name <strong>Zonolite</strong> in Canada and the United States.
            The Libby deposit was naturally contaminated with a highly toxic amphibole asbestos
            (tremolite&ndash;actinolite series) that was never separated from the vermiculite before sale.
          </p>
          <p>
            Because Libby dominated the market for so long, Health Canada estimates that a significant proportion of
            vermiculite installed in Canadian homes before the mid-1990s originated from Libby and is likely
            contaminated. Canadian imports of Libby vermiculite continued through the 1980s.
          </p>

          <h2>How to identify vermiculite in your attic</h2>
          <p>Vermiculite looks distinctive and is unlike modern fibreglass or cellulose insulation:</p>
          <ul>
            <li>
              <strong>Colour:</strong> gold-brown, silver-grey, or gunmetal-grey. Sometimes greenish when new.
            </li>
            <li>
              <strong>Shape:</strong> loose, pebble-like flakes, roughly the size of a pea or corn kernel. Layered
              &ldquo;accordion&rdquo; appearance up close.
            </li>
            <li>
              <strong>Texture:</strong> lightweight, dry, crumbles slightly under pressure.
            </li>
            <li>
              <strong>Where it lives:</strong> most commonly loose-fill in unfinished attics; also blown into wall
              cavities.
            </li>
            <li>
              <strong>What it is not:</strong> pink or yellow (fibreglass batts), white/grey shredded paper
              (cellulose), or dense continuous foam (polyurethane).
            </li>
          </ul>
          <p>
            <strong>Do not go up into the attic to check</strong>, and do not disturb anything to inspect it. Look
            through the attic hatch or take a photo from the top of the attic ladder. If in doubt, hire a
            professional.
          </p>

          <h2>Why it&rsquo;s a problem</h2>
          <p>
            Tremolite and actinolite are amphibole asbestos, and amphibole asbestos is the type most strongly
            associated with mesothelioma and asbestos-related lung diseases. Even small disturbances of contaminated
            vermiculite &mdash; running a wire, adding plumbing, opening a hatch on a windy day &mdash; can release
            fibres that then settle into the living space below.
          </p>
          <p>
            The people at greatest historical risk have been:
          </p>
          <ul>
            <li>Homeowners who disturbed vermiculite doing DIY renovations.</li>
            <li>Electricians, plumbers, and cable installers who worked in vermiculite attics without PPE.</li>
            <li>Renovation contractors who removed vermiculite without proper controls.</li>
            <li>Anyone who lived with disturbed or damaged vermiculite over a long period.</li>
          </ul>
        </div>
      </section>

      {/* Canadian remediation programs */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-4">Historical Canadian remediation programs</h2>
          <p className="text-slate-700 mb-6 max-w-3xl">
            Zonolite reached a large number of Canadian homes partly because of federal energy-efficiency grant
            programs in the 1970s.
          </p>
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">
                  Canadian Home Insulation Program (CHIP), 1977&ndash;1984
                </CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                A federal grant program that subsidised attic insulation for millions of Canadian homes. Vermiculite
                was one of the covered materials. A significant number of CHIP-era installations used Libby
                vermiculite.
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Zonolite Attic Insulation Trust</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-slate-700">
                A US bankruptcy trust set up after W.R. Grace filed under Chapter 11 in 2001. Under the trust&rsquo;s
                terms, Canadian homeowners with confirmed Zonolite may be eligible for partial reimbursement of
                remediation costs. Terms and eligibility have changed over time; check the trust&rsquo;s current
                published Trust Distribution Procedure.
              </CardContent>
            </Card>
          </div>
          <p className="text-xs text-slate-600 mt-4">
            The Zonolite trust is administered under US bankruptcy law. AsbestosExposure.ca is not affiliated with
            the trust. A lawyer who handles asbestos claims can advise on whether your situation might qualify.
          </p>
        </div>
      </section>

      {/* What to do */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> What to do if you find vermiculite
          </h2>
          <ol>
            <li>
              <strong>Do not disturb it.</strong> Stay out of the attic. Do not sweep it up, vacuum it, or attempt
              any DIY removal.
            </li>
            <li>
              <strong>Seal the attic hatch.</strong> Weatherstrip the hatch so airflow between the attic and living
              space is minimised.
            </li>
            <li>
              <strong>Get it tested.</strong> A qualified asbestos professional can collect a bulk sample; a
              CALA-accredited lab reports back within 3&ndash;10 business days. See our{" "}
              <Link href="/asbestos-testing">testing guide</Link>.
            </li>
            <li>
              <strong>Cancel any planned attic work</strong> until the test result is in &mdash; wiring runs,
              plumbing, insulation top-ups, HVAC changes.
            </li>
            <li>
              <strong>Positive result?</strong> Consider whether removal is actually needed. If the vermiculite is
              contained, undisturbed, and unlikely to be disturbed, most guidance is to leave it in place. If you
              plan to renovate, sell the home, or the vermiculite is exposed to the living space, hire a
              provincially-licensed abatement contractor.
            </li>
            <li>
              <strong>If you plan to remove:</strong> get multiple quotes. Vermiculite removal from an average
              Canadian home typically runs $8,000&ndash;$25,000+ depending on attic size, access, and province.
            </li>
          </ol>
        </div>
      </section>

      {/* Exposure & claim path */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>If you may already have been exposed</h2>
          <p>
            Some Canadians &mdash; particularly renovation contractors, insulators, and homeowners who did DIY work
            in vermiculite attics &mdash; already had significant exposure before the risk was widely known. If you
            or a family member has been diagnosed with asbestosis, mesothelioma, lung cancer, or another
            asbestos-related disease and you have a history of vermiculite exposure, several compensation paths may
            apply:
          </p>
          <ul>
            <li>Provincial workers&rsquo; compensation, for occupational exposure.</li>
            <li>The Zonolite Attic Insulation Trust, for eligible remediation reimbursement (documentation-heavy).</li>
            <li>Civil claims, in some provinces and factual situations.</li>
          </ul>
          <p>
            <Link href="/compensation" className="text-blue-700 underline">
              How Canadian asbestos compensation works &rarr;
            </Link>
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Diagnosed after vermiculite exposure?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle asbestos and mesothelioma cases including Zonolite-exposure claims and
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
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources &amp; further reading</h3>
          <ul className="list-disc pl-5 space-y-1">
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
            <li>
              <a
                href="https://www.cmhc-schl.gc.ca/professionals/industry-innovation-and-leadership/industry-expertise/asbestos-in-your-home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CMHC &mdash; Asbestos in Your Home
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
                href="https://www.epa.gov/asbestos/protect-your-family-asbestos-contaminated-vermiculite-insulation"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                US EPA &mdash; Vermiculite insulation from the Libby, Montana mine{" "}
                <ExternalLink className="inline h-3 w-3" />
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
