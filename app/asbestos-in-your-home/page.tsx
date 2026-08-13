import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { Home, AlertTriangle, Search, Shield } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Asbestos in Canadian Homes: When It Was Used, How to Identify It, What to Do",
  description:
    "A Canadian homeowner's guide to asbestos in older homes. When Canadian houses contained asbestos by decade, the 20 most common materials, how to identify them, testing, and what to do before renovating.",
  alternates: { canonical: "https://www.asbestosexposure.ca/asbestos-in-your-home" },
}

export default function AsbestosInYourHomePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Asbestos in Canadian Homes: When It Was Used, How to Identify It, What to Do",
    description:
      "A Canadian homeowner's guide to asbestos in older homes — when it was used, common materials, identification, testing, and safe next steps.",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/asbestos-in-your-home",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Asbestos in Canadian homes"
        subtitle="If your house was built or last renovated before the mid-1990s, it may contain asbestos. Here's when it was used, in what materials, and what to do about it — without disturbing anything you shouldn't."
        icon={<Home className="h-8 w-8" />}
        iconText="Canadian homeowner's guide"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>The short answer:</strong> Asbestos was widely used in Canadian home construction from the
              1930s to the late 1980s, with some materials appearing into the mid-1990s. New use was federally
              banned in 2018. If your home dates from before 1990, you should assume asbestos may be present in
              certain materials and test before you cut, sand, drill, or demolish them.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      {/* Timeline by decade */}
      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>When Canadian homes used asbestos, by decade</h2>
          <p>
            Asbestos was cheap, fireproof, insulating, and easy to add to almost any product, which is why it ended
            up in more than 3,000 different construction materials. Different materials had different peak periods
            in Canada:
          </p>

          <h3>Pre-1930</h3>
          <p>
            Limited residential use. Asbestos was already being mined in Quebec but was primarily used in industrial
            and shipbuilding applications. Older homes from this era can still contain asbestos in later-added
            insulation and repairs.
          </p>

          <h3>1930s &ndash; 1940s</h3>
          <p>
            Asbestos becomes common in furnace and boiler insulation (&ldquo;pipe wrap&rdquo;), duct wrap, and some
            roofing products. Vermiculite attic insulation begins to appear.
          </p>

          <h3>1950s</h3>
          <p>
            Peak of asbestos use in Canadian homes begins. Vinyl-asbestos floor tiles (typically 9x9 inch),
            asbestos-cement siding and roofing shingles, plaster and drywall joint compound, textured coatings
            (&ldquo;popcorn&rdquo;/stipple), acoustic ceiling tiles, and pipe insulation are all common.
          </p>

          <h3>1960s &ndash; 1970s</h3>
          <p>
            Continued heavy use in residential construction. Vermiculite attic insulation &mdash; particularly the
            <em> Zonolite</em> brand from the Libby, Montana mine &mdash; is widely installed. Retrofits into older
            homes are common through federal energy-efficiency grant programs (Canadian Home Insulation Program
            grants ran 1977&ndash;1984).
          </p>

          <h3>1980s</h3>
          <p>
            Use in new construction declines through the decade as liability concerns mount and Canadian codes shift.
            Crocidolite (blue asbestos) is federally banned in 1985. Chrysotile products continue to be sold and
            installed. Renovation of older homes continues to disturb existing asbestos.
          </p>

          <h3>1990s</h3>
          <p>
            Most new-construction use ends. Some products (drywall joint compound, some cement products, brake pads
            in vehicles) continue on shelves and are installed into the mid-1990s. Vermiculite continues to be
            installed in some homes into the 1990s.
          </p>

          <h3>2000 &ndash; 2018</h3>
          <p>
            Continued controlled use in industry. Residential exposure is mostly from legacy materials already in
            place. Older homes continue to be renovated, sometimes disturbing asbestos.
          </p>

          <h3>December 2018</h3>
          <p>
            Federal ban on import, sale, and new use of asbestos and asbestos-containing products takes effect. See{" "}
            <Link href="/asbestos-ban-canada">our full ban timeline</Link>.
          </p>
        </div>
      </section>

      {/* Common materials */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-3">
            <Search className="h-6 w-6 text-blue-700" />
            <h2 className="text-3xl font-bold text-slate-900">
              The 20 places asbestos most commonly hides in Canadian homes
            </h2>
          </div>
          <p className="text-slate-700 mb-8 max-w-3xl">
            Not every material below contains asbestos in every home. But if your home is pre-1990 and you find one
            of these, testing before disturbance is the responsible move.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              {
                name: "Vermiculite attic insulation (Zonolite)",
                era: "1940s–1990s",
                note: "Loose, pebbly, gold-brown to grey. Assume asbestos until tested.",
                link: "/vermiculite-zonolite-insulation",
              },
              {
                name: "Popcorn / stipple ceilings",
                era: "1950s–mid-1980s",
                note: "Sprayed textured ceiling coating. Common in bedrooms and basements.",
                link: "/popcorn-ceiling-asbestos",
              },
              {
                name: "Drywall joint compound (mud/tape)",
                era: "1940s–late 1980s",
                note: "The white filler at drywall seams and screw holes. Frequently overlooked.",
                link: null,
              },
              {
                name: "Vinyl floor tiles (9x9 inch)",
                era: "1950s–1980s",
                note: "Distinctive 9x9 sizing. Adhesive/mastic under the tile is often also asbestos-containing.",
                link: null,
              },
              {
                name: "Sheet vinyl flooring backing",
                era: "1950s–1980s",
                note: "The paper-like backing on old sheet vinyl. Adhesive as well.",
                link: null,
              },
              {
                name: "Pipe insulation (&ldquo;pipe wrap&rdquo;)",
                era: "1930s–1980s",
                note: "White chalky wrap on hot-water pipes and boilers. Highest-risk when damaged.",
                link: null,
              },
              {
                name: "Boiler and furnace insulation",
                era: "1930s–1980s",
                note: "Coating around old boilers, ducts, and jackets.",
                link: null,
              },
              {
                name: "HVAC duct wrap and gaskets",
                era: "1940s–1980s",
                note: "Ribbon-like wrap; also flange gaskets and tape at duct joints.",
                link: null,
              },
              {
                name: "Asbestos-cement siding",
                era: "1940s–1980s",
                note: "Thin grey shingle-like siding, sometimes called &ldquo;transite.&rdquo;",
                link: null,
              },
              {
                name: "Asbestos-cement (transite) pipe",
                era: "1940s–1980s",
                note: "Old sewer and water supply pipes in some Canadian homes and municipalities.",
                link: null,
              },
              {
                name: "Roofing shingles and felt",
                era: "1930s–1980s",
                note: "Some asphalt shingles and roofing felts contain chrysotile as reinforcement.",
                link: null,
              },
              {
                name: "Textured plaster and stucco",
                era: "1940s–1980s",
                note: "Some interior plaster and exterior stucco mixes.",
                link: null,
              },
              {
                name: "Acoustic ceiling tiles",
                era: "1950s–1980s",
                note: "Suspended ceiling tiles in basements and rec rooms.",
                link: null,
              },
              {
                name: "Wood-stove and fireplace surrounds",
                era: "1940s–1980s",
                note: "Millboard, cement board, and gaskets around stoves and fireplaces.",
                link: null,
              },
              {
                name: "Electrical panel insulation",
                era: "1940s–1980s",
                note: "Insulating board behind old fuse and breaker panels.",
                link: null,
              },
              {
                name: "Cement asbestos backer board",
                era: "1950s–1980s",
                note: "Behind tile in bathrooms, kitchens, and around fireplaces.",
                link: null,
              },
              {
                name: "Textured paints and coatings",
                era: "1950s–1980s",
                note: "Some interior/exterior textured coatings included chrysotile.",
                link: null,
              },
              {
                name: "Caulking, putties, and sealants",
                era: "1930s–1980s",
                note: "Some window putty, chimney flashing, and gasket sealants.",
                link: null,
              },
              {
                name: "Attic and wall loose-fill insulation (non-vermiculite)",
                era: "1930s–1970s",
                note: "Some blown-in insulation used asbestos as an additive.",
                link: null,
              },
              {
                name: "Automotive brake and clutch parts",
                era: "1930s–1990s",
                note: "Not the house, but the garage — old brake pads and clutch plates can shed fibres.",
                link: null,
              },
            ].map((m) => (
              <Card key={m.name} className="h-full">
                <CardHeader>
                  <CardTitle className="text-base">{m.name}</CardTitle>
                  <div className="text-xs text-slate-500 mt-1">Typical era: {m.era}</div>
                </CardHeader>
                <CardContent className="text-sm text-slate-700">
                  <p>{m.note}</p>
                  {m.link && (
                    <Link href={m.link} className="text-blue-700 underline text-xs mt-2 inline-block">
                      Deep dive &rarr;
                    </Link>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What NOT to do */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> What not to do
          </h2>
          <p>
            Almost all asbestos-related home exposure comes from someone disturbing a material without knowing what
            it was. Left alone, most asbestos-containing materials release very few fibres. Cut, sanded, drilled, or
            broken, they can release millions per cubic metre of air. Specifically:
          </p>
          <ul>
            <li>
              Do <strong>not</strong> sand or scrape textured (popcorn/stipple) ceilings in a pre-1985 home.
            </li>
            <li>
              Do <strong>not</strong> pull up 9x9 inch vinyl floor tiles without testing the tile and the mastic.
            </li>
            <li>
              Do <strong>not</strong> disturb vermiculite attic insulation for renovation, wiring runs, or plumbing.
            </li>
            <li>
              Do <strong>not</strong> break, cut, or drill asbestos-cement siding or pipe.
            </li>
            <li>
              Do <strong>not</strong> tear off pipe or boiler wrap that is not fully sealed and undamaged.
            </li>
            <li>
              Do <strong>not</strong> attempt DIY removal of any of the above. Provincial workplace-safety laws
              exist because unmanaged disturbance is genuinely dangerous.
            </li>
          </ul>
          <p>
            Doing any of these without a licensed contractor also has practical consequences: contaminating your
            home, exposing your family, and creating a mess that costs several times a professional removal to
            remediate.
          </p>
        </div>
      </section>

      {/* Next steps */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <Shield className="h-6 w-6 text-blue-700 not-prose" /> Practical next steps
          </h2>
          <ol>
            <li>
              <strong>Identify your suspect materials.</strong> Use the list above. Focus on what will be disturbed
              by whatever renovation or repair you&rsquo;re planning.
            </li>
            <li>
              <strong>Test before you cut.</strong> A PLM bulk sample from a CALA-accredited Canadian lab costs
              $25&ndash;$50. If you can, hire a professional to collect the sample; if you can&rsquo;t, follow the
              step-by-step protocol on our <Link href="/asbestos-testing">testing page</Link>.
            </li>
            <li>
              <strong>Positive result?</strong> Decide whether to leave in place (encapsulate and manage) or remove.
              For most homeowners, if the material is intact and won&rsquo;t be disturbed, leave-in-place is safer
              and cheaper.
            </li>
            <li>
              <strong>Removal required?</strong> Hire a contractor licensed by the workplace-safety authority in your
              province. Ask to see their notification to the provincial board before work begins.
            </li>
            <li>
              <strong>Insist on post-work air clearance testing</strong> (TEM) before re-occupying the area.
            </li>
          </ol>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Not sure if you have asbestos in your home?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Testing is the only way to know. Read our full guide to Canadian asbestos testing &mdash; sample types,
            labs, costs, and how to read a report.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/asbestos-testing">Read the testing guide</Link>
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
                href="https://www.cmhc-schl.gc.ca/professionals/industry-innovation-and-leadership/industry-expertise/asbestos-in-your-home"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                CMHC &mdash; Asbestos in Your Home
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
