import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { DollarSign, Info } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Asbestos Removal Cost in Canada (2026): Prices by Material and Province",
  description:
    "How much does asbestos removal cost in Canada? Typical prices for popcorn ceilings, vermiculite attics, pipe wrap, floor tiles, siding, and whole-house abatement — plus what changes the price.",
  alternates: { canonical: "https://www.asbestosexposure.ca/asbestos-removal-cost-canada" },
}

export default function RemovalCostPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Asbestos Removal Cost in Canada",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/asbestos-removal-cost-canada",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Asbestos removal cost in Canada"
        subtitle="Typical Canadian prices for licensed asbestos abatement, by material and by project size. Ranges observed across contractors as of 2026 — not quotes."
        icon={<DollarSign className="h-8 w-8" />}
        iconText="Homeowner cost guide"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>Short version:</strong> A single-room asbestos abatement in Canada typically costs
              <strong> $1,500 to $6,000</strong>. Whole-house abatement of vermiculite or extensive popcorn ceilings
              typically runs <strong>$10,000 to $30,000+</strong>. Prices vary by province, contractor market,
              access, and the specific material. Below are typical ranges &mdash; treat them as ballpark for
              budgeting, not quotes.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">
            Typical Canadian asbestos removal costs by material
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="p-3 font-semibold">Material</th>
                  <th className="p-3 font-semibold">Typical price (CAD)</th>
                  <th className="p-3 font-semibold">Pricing model</th>
                  <th className="p-3 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-medium text-slate-900">Popcorn ceiling (per room)</td>
                  <td className="p-3">$1,500&ndash;$5,000</td>
                  <td className="p-3">Per project or per sq ft</td>
                  <td className="p-3">Add drywall repair &amp; paint if included</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Popcorn ceiling (whole house, ~2,000 sq ft)</td>
                  <td className="p-3">$8,000&ndash;$25,000</td>
                  <td className="p-3">Sq ft</td>
                  <td className="p-3">Cheaper option: encapsulate with drywall over top</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Vermiculite attic insulation</td>
                  <td className="p-3">$8,000&ndash;$25,000+</td>
                  <td className="p-3">Sq ft attic area</td>
                  <td className="p-3">Access difficulty is the biggest variable</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Vinyl-asbestos floor tiles (per room)</td>
                  <td className="p-3">$1,500&ndash;$4,000</td>
                  <td className="p-3">Sq ft</td>
                  <td className="p-3">Mastic under tile is often also asbestos-containing</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Vinyl-asbestos floor tiles (whole house)</td>
                  <td className="p-3">$5,000&ndash;$15,000</td>
                  <td className="p-3">Sq ft</td>
                  <td className="p-3">Add subfloor repair if damaged</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Pipe / boiler wrap</td>
                  <td className="p-3">$500&ndash;$3,000</td>
                  <td className="p-3">Linear foot</td>
                  <td className="p-3">Higher if extensive or damaged</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">HVAC duct wrap</td>
                  <td className="p-3">$2,000&ndash;$8,000</td>
                  <td className="p-3">System</td>
                  <td className="p-3">Old octopus furnaces are more expensive</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Asbestos-cement siding (transite)</td>
                  <td className="p-3">$4,000&ndash;$15,000</td>
                  <td className="p-3">Sq ft exterior</td>
                  <td className="p-3">Add new siding cost separately</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Textured plaster / stucco walls</td>
                  <td className="p-3">$3,000&ndash;$12,000</td>
                  <td className="p-3">Sq ft</td>
                  <td className="p-3">Full house rare; usually one or two rooms</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Drywall joint compound (single room)</td>
                  <td className="p-3">$2,000&ndash;$5,000</td>
                  <td className="p-3">Room</td>
                  <td className="p-3">Only if renovation demands wall opening</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Cement asbestos backer board</td>
                  <td className="p-3">$800&ndash;$3,000</td>
                  <td className="p-3">Sq ft</td>
                  <td className="p-3">Usually a bathroom or fireplace surround</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Whole-house pre-demolition abatement</td>
                  <td className="p-3">$10,000&ndash;$50,000+</td>
                  <td className="p-3">Project</td>
                  <td className="p-3">Required in most provinces before demolition</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Post-work TEM clearance testing</td>
                  <td className="p-3">$300&ndash;$1,200</td>
                  <td className="p-3">Per area</td>
                  <td className="p-3">
                    Included in some quotes; ask specifically. Non-negotiable for schools and public buildings.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Ranges reflect quotes commonly seen from provincially-licensed asbestos abatement contractors across
            Canadian markets. Individual quotes vary. Always get at least three.
          </p>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What actually changes the price</h2>

          <h3>1. Province and city</h3>
          <p>
            Vancouver, Toronto, and Ottawa tend to be at the top of the range. Halifax, Winnipeg, and smaller cities
            in Alberta and Saskatchewan tend to be lower. Rural Canada often has a travel-and-daily-minimum
            surcharge because there are few licensed contractors.
          </p>

          <h3>2. Type of work classification</h3>
          <p>
            Provincial workplace-safety laws classify asbestos work by risk level. Higher classifications require
            more elaborate containment, more expensive equipment, and more workers:
          </p>
          <ul>
            <li>
              <strong>Type 1 / low-risk:</strong> small amounts of intact material. Cheaper.
            </li>
            <li>
              <strong>Type 2 / moderate-risk:</strong> larger amounts, controlled work practices.
            </li>
            <li>
              <strong>Type 3 / high-risk:</strong> full negative-pressure enclosure, air scrubbers, decon showers.
              Two to five times the cost of Type 1 for the same square footage.
            </li>
          </ul>

          <h3>3. Access</h3>
          <p>
            Vermiculite in an attic with a full pull-down staircase is much cheaper than the same vermiculite in a
            crawl-space attic with a 24&Prime; hatch. Basement pipe wrap next to a modern furnace is cheaper than the
            same wrap wound around a 1940s octopus furnace with limited working room.
          </p>

          <h3>4. What&rsquo;s underneath</h3>
          <p>
            When a floor tile removal reveals damaged subfloor, or a wall opening reveals unexpected pipe wrap, or a
            ceiling removal reveals damaged plaster &mdash; the project stretches. Reputable contractors will call
            you before making change-order decisions.
          </p>

          <h3>5. Whether encapsulation is an option</h3>
          <p>
            Covering asbestos-containing material with a new finish is often less than a third the price of removing
            it. For popcorn ceilings, joint-compound walls, and cement-siding houses, encapsulation is often the
            better decision. For vermiculite, encapsulation is not usually possible.
          </p>

          <h3>6. Post-work clearance testing</h3>
          <p>
            Some quotes include TEM air-clearance testing after the work; some quote it separately. Get it in
            writing. Do not let anyone tell you clearance testing is optional for a Type 2 or Type 3 job.
          </p>
        </div>
      </section>

      {/* Advertising slot for abatement */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-3 mb-3">
              <Info className="h-6 w-6 text-blue-700 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Get quotes from Canadian abatement contractors</h2>
                <p className="text-sm text-slate-600">
                  Advertising partner block &mdash; disclosure per our{" "}
                  <Link href="/how-we-make-money" className="underline">
                    revenue policy
                  </Link>
                  .
                </p>
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              Provincially-licensed abatement contractors in our advertising network can quote your specific
              project. We only accept contractors who hold current provincial licensing and can show proof of
              liability insurance. When you request a quote, we share your project details only with contractors
              serving your postal code.
            </p>
            {/*
              ABATEMENT SLOT — replace this with your abatement partner CTA once wired.
              For now it points at the contact form with a subject line the operator can filter on.
            */}
            <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
              <Link
                href="/contact?subject=abatement-quote-request"
                rel="sponsored nofollow"
              >
                Request an abatement quote
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Sources */}
      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources &amp; methodology</h3>
          <p>
            Price ranges are compiled from typical quotes provided by provincially-licensed asbestos abatement
            contractors across Canadian markets during 2025&ndash;2026. Prices are not quotes; each project must be
            individually assessed. Provincial classification of work types is based on:
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <a
                href="https://www.ontario.ca/laws/regulation/050278"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Ontario Regulation 278/05 &mdash; Asbestos on Construction Projects and in Buildings and Repair
                Operations
              </a>
            </li>
            <li>
              <a
                href="https://www.worksafebc.com/en/health-safety/hazards-exposures/asbestos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; Asbestos hazards, testing, and abatement requirements
              </a>
            </li>
            <li>
              <a
                href="https://www.alberta.ca/asbestos-workplace-hazards"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Alberta OHS &mdash; Asbestos workplace hazards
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
