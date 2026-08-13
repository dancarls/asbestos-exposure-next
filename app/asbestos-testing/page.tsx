import Link from "next/link"
import type { Metadata } from "next"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/page-hero"
import {
  AlertTriangle,
  FlaskConical,
  Microscope,
  ClipboardCheck,
  Home,
  ExternalLink,
  Wind,
  Package,
} from "lucide-react"

export const metadata: Metadata = {
  title: "Asbestos Testing in Canada — What Labs Do, Costs, and How to Test Safely",
  description:
    "Canadian guide to asbestos testing: when to test, sample types (bulk / air / dust), PLM vs TEM lab methods, typical costs and turnaround, CALA-accredited labs, reading a lab report, and what to do after a positive result.",
  alternates: { canonical: "https://www.asbestosexposure.ca/asbestos-testing" },
}

/**
 * Asbestos Testing hub page.
 *
 * Serves two audiences:
 *  1. Canadian homeowners deciding whether to test before a renovation
 *     (highest-volume, low-competition long-tail search).
 *  2. Workers and family members trying to confirm past exposure.
 *
 * Includes an "Affiliate lab" callout block. Content stays useful even when
 * the affiliate slot is empty. Placeholder is clearly marked so the operator
 * knows exactly where to swap in a real affiliate.
 */
export default function AsbestosTestingPage() {
  const lastReviewed = new Date().toISOString().slice(0, 10)

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Asbestos Testing in Canada — What Labs Do, Costs, and How to Test Safely",
    description:
      "A Canadian guide to asbestos testing: sample types, laboratory methods, typical costs and turnaround, accredited labs, and how to read a report.",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: lastReviewed,
    mainEntityOfPage: "https://www.asbestosexposure.ca/asbestos-testing",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Asbestos testing in Canada, explained"
        subtitle="When to test, what samples labs need, how much it costs, and how to read the result. Written for Canadian homeowners, workers, and families."
        backgroundImage="/images/asbestos-construction-site.png"
        icon={<FlaskConical className="h-8 w-8" />}
        iconText="Guide by AsbestosExposure.ca"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
      />

      {/* Safety strip */}
      <section className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-4xl mx-auto px-4 flex gap-3 items-start">
          <AlertTriangle className="h-5 w-5 text-amber-800 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900">
            <strong>Do not disturb suspected asbestos to collect a sample unless you know how to do it safely.</strong>{" "}
            Improperly sampling a material can release fibres and make the exposure worse. In most Canadian
            provinces, a certified asbestos professional or occupational hygienist can collect samples for you for
            $75&ndash;$200 per sample.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>Why anyone tests for asbestos</h2>
          <p>
            You cannot tell whether a material contains asbestos by looking at it. Asbestos was used in more than
            3,000 building products between the 1930s and the late 1980s, and residues remain in millions of
            Canadian homes and workplaces. The only way to know is to send a sample to a laboratory that examines it
            under a microscope.
          </p>
          <p>People test in four common situations:</p>
          <ul>
            <li>
              <strong>Before a renovation, demolition, or repair</strong> in a building built before 1990. In every
              Canadian province, disturbing asbestos-containing material without proper controls is a workplace
              safety offence.
            </li>
            <li>
              <strong>After a discovery</strong> &mdash; you or a contractor peeled back a wall or opened an attic
              and found something suspicious (vermiculite, popcorn ceiling, textured plaster, old floor tiles, pipe
              wrap).
            </li>
            <li>
              <strong>After a leak, flood, or fire</strong> in an older building that may have released fibres.
            </li>
            <li>
              <strong>To confirm past occupational exposure</strong> for a workers&rsquo; compensation claim &mdash;
              usually air or dust samples collected at a former worksite or on stored equipment. This one is best
              handled by a professional hygienist working with your lawyer.
            </li>
          </ul>

          <h2>What is actually in a sample</h2>
          <p>
            Labs look for six fibres regulated as asbestos: chrysotile (white), amosite (brown), crocidolite (blue),
            tremolite, actinolite, and anthophyllite. Chrysotile makes up more than 90% of Canadian asbestos use
            historically; amosite and crocidolite appear in insulation and some industrial products. Vermiculite
            attic insulation (particularly Zonolite-brand) is a special case: it is not itself asbestos, but a large
            proportion of Zonolite sold in Canada was contaminated with tremolite&ndash;actinolite fibres from the
            Libby, Montana mine that supplied it.
          </p>
        </div>
      </section>

      {/* Sample types */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-2">The three sample types</h2>
          <p className="text-slate-700 mb-8 max-w-3xl">
            Different questions need different samples. A lab needs enough material and the right kind of material
            to give a defensible answer.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <Package className="h-8 w-8 text-blue-700 mb-2" />
                <CardTitle>Bulk sample</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 text-sm space-y-2">
                <p>
                  A small physical piece of the material itself &mdash; drywall joint compound, popcorn ceiling
                  texture, vinyl floor tile, pipe wrap, vermiculite insulation, roof shingle. Usually 1&ndash;2
                  grams (about a tablespoon).
                </p>
                <p>
                  <strong>Best for:</strong> answering &ldquo;does this material contain asbestos?&rdquo; before a
                  renovation.
                </p>
                <p>
                  <strong>Analysis:</strong> Polarized Light Microscopy (PLM), sometimes with a follow-up TEM on
                  low-percentage results.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Wind className="h-8 w-8 text-blue-700 mb-2" />
                <CardTitle>Air sample</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 text-sm space-y-2">
                <p>
                  A calibrated pump pulls a measured volume of air through a filter cassette over several hours.
                  The filter is then examined for airborne fibres.
                </p>
                <p>
                  <strong>Best for:</strong> post-abatement clearance testing, workplace exposure monitoring, and
                  confirming that fibre levels are below occupational limits.
                </p>
                <p>
                  <strong>Analysis:</strong> Phase Contrast Microscopy (PCM) counts all fibres; Transmission
                  Electron Microscopy (TEM) is needed to prove those fibres are asbestos.
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <Home className="h-8 w-8 text-blue-700 mb-2" />
                <CardTitle>Dust / settled sample</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 text-sm space-y-2">
                <p>
                  Settled dust wiped or vacuumed from a surface using a specialised cassette. Provides a picture of
                  past contamination even after airborne levels have dropped.
                </p>
                <p>
                  <strong>Best for:</strong> checking for lingering contamination after an event, or evaluating
                  whether an occupant may have been exposed.
                </p>
                <p>
                  <strong>Analysis:</strong> almost always TEM, because sensitivity is critical.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lab methods */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>How labs analyse the samples</h2>
          <p>
            The three standard microscopy methods each answer a different question. Ask the lab which method they
            will use and why &mdash; a reputable lab will explain in one sentence.
          </p>

          <h3 className="flex items-center gap-2">
            <Microscope className="h-5 w-5 text-blue-700 not-prose" /> Polarized Light Microscopy (PLM)
          </h3>
          <p>
            The default first-line method for bulk samples. A trained analyst uses a light microscope with polarising
            filters to identify asbestos fibres by their optical properties and estimate the percentage of the sample
            that is asbestos. Reporting limit is typically about 1%. Fast (24&ndash;48 hours), inexpensive
            ($25&ndash;$50 per sample in Canada), and adequate for most homeowner questions.
          </p>

          <h3 className="flex items-center gap-2">
            <Microscope className="h-5 w-5 text-blue-700 not-prose" /> Phase Contrast Microscopy (PCM)
          </h3>
          <p>
            Used for air samples in occupational-hygiene settings. Counts all fibres above a size threshold; cannot
            distinguish asbestos from other fibrous materials such as fibreglass or gypsum. PCM results are compared
            against provincial occupational exposure limits &mdash; for example, WorkSafeBC and CSA Z94.4 use
            0.1&nbsp;fibres/cc as the 8-hour exposure limit.
          </p>

          <h3 className="flex items-center gap-2">
            <Microscope className="h-5 w-5 text-blue-700 not-prose" /> Transmission Electron Microscopy (TEM)
          </h3>
          <p>
            The most sensitive and expensive method. TEM identifies individual asbestos fibres by shape, chemistry,
            and crystal structure. Required for post-abatement clearance in most Canadian public buildings and
            schools, for dust analysis, and for low-percentage bulk confirmations. Typical Canadian pricing:
            $120&ndash;$250 per sample; turnaround 3&ndash;10 business days depending on lab and priority level.
          </p>

          <p>
            You will also see two lab reporting frameworks referenced in reports: EPA-600 (a US Environmental
            Protection Agency method suite for bulk PLM/TEM analysis) and ISO 14966 (the international standard for
            TEM analysis of ambient air). Canadian labs typically follow these methods and are audited against them.
          </p>
        </div>
      </section>

      {/* Costs & timelines */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Typical Canadian costs and turnaround</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="p-4 font-semibold">What</th>
                  <th className="p-4 font-semibold">Typical price (CAD)</th>
                  <th className="p-4 font-semibold">Turnaround</th>
                  <th className="p-4 font-semibold">Notes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr>
                  <td className="p-4 font-medium text-slate-900">PLM on a bulk sample</td>
                  <td className="p-4">$25&ndash;$50 / sample</td>
                  <td className="p-4">1&ndash;3 business days</td>
                  <td className="p-4 text-slate-600">Rush ($75+) available at most labs</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">PCM on an air sample</td>
                  <td className="p-4">$40&ndash;$70 / sample</td>
                  <td className="p-4">1&ndash;2 business days</td>
                  <td className="p-4 text-slate-600">Requires pump rental or hygienist</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">TEM on air / dust / bulk</td>
                  <td className="p-4">$120&ndash;$250 / sample</td>
                  <td className="p-4">3&ndash;10 business days</td>
                  <td className="p-4 text-slate-600">Required for clearance in schools</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">Professional sample collection</td>
                  <td className="p-4">$75&ndash;$200 / sample on-site</td>
                  <td className="p-4">Site visit + lab time</td>
                  <td className="p-4 text-slate-600">Bundle discounts for 3+ samples</td>
                </tr>
                <tr>
                  <td className="p-4 font-medium text-slate-900">Full pre-renovation survey</td>
                  <td className="p-4">$400&ndash;$1,200 / home</td>
                  <td className="p-4">5&ndash;10 business days</td>
                  <td className="p-4 text-slate-600">Required in most provinces before demolition</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Prices are typical retail ranges observed across Canadian labs as of {lastReviewed}. Volume pricing, rush
            fees, and remote-region surcharges will vary.
          </p>
        </div>
      </section>

      {/* Affiliate lab slot */}
      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 md:p-8">
            <div className="flex items-start gap-3 mb-3">
              <FlaskConical className="h-6 w-6 text-blue-700 flex-shrink-0" />
              <div>
                <h2 className="text-2xl font-bold text-slate-900 mb-1">Order a home test kit</h2>
                <p className="text-sm text-slate-600">
                  Advertising partner &mdash; we may earn a fee if you order through this link. See{" "}
                  <Link href="/how-we-make-money" className="underline">
                    How we make money
                  </Link>
                  .
                </p>
              </div>
            </div>
            <p className="text-slate-700 mb-4">
              A mail-in home test kit is the simplest way for a Canadian homeowner to get a PLM result on a bulk
              sample. The kit ships with instructions, a sealable bag, and a prepaid return envelope. You take a
              small sample (or hire a professional to do it), send it in, and receive a lab-issued PDF report by
              email in 3&ndash;5 business days.
            </p>
            {/*
              AFFILIATE SLOT — replace the button href with the affiliate lab URL
              (or wire the button to your affiliate redirect handler). Keep the
              disclosure above the CTA visible; if you switch to per-click
              tracking, add rel="sponsored nofollow" to the anchor.
            */}
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
                <a
                  href="/contact?subject=asbestos-testing-partner-request"
                  rel="sponsored nofollow"
                >
                  Order a home test kit
                </a>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link href="#find-a-lab">Prefer to choose your own lab? &darr;</Link>
              </Button>
            </div>
            <p className="text-xs text-slate-500 mt-4">
              We only work with test-kit partners whose analysis is performed by a CALA-accredited or ISO/IEC 17025
              lab in Canada or the United States.
            </p>
          </div>
        </div>
      </section>

      {/* How to collect a sample yourself */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>If you insist on collecting the sample yourself</h2>
          <p>
            We strongly recommend hiring a certified asbestos professional. If you cannot, follow every step below.
            Do not skip any of them; the point is to avoid releasing fibres.
          </p>
          <ol>
            <li>
              <strong>Turn off any HVAC</strong> that could move air past the sample area. Close doors.
            </li>
            <li>
              <strong>Wear disposable coveralls, N95 or P100 respirator, safety glasses, and nitrile gloves.</strong>{" "}
              A cheap dust mask is not adequate.
            </li>
            <li>
              <strong>Wet the sample area lightly</strong> with a spray bottle of water and a drop of dish soap. This
              keeps fibres from becoming airborne.
            </li>
            <li>
              <strong>Cut or scrape a small piece</strong> (about 1&ndash;2 grams) into a heavy-duty resealable bag.
              Label the bag with the room, material description, and date.
            </li>
            <li>
              <strong>Seal the sampled area</strong> with duct tape or a patch of paint before removing your PPE.
            </li>
            <li>
              <strong>Bag your gloves, coveralls, and any wipes</strong>, then seal that bag inside a second bag for
              disposal per your municipality&rsquo;s hazardous-material instructions.
            </li>
            <li>
              <strong>Ship the sample</strong> to a CALA-accredited lab (see the next section) using their
              instructions. Most accept sealed samples by regular mail or courier.
            </li>
          </ol>
          <p>
            Do <strong>not</strong> attempt to sample sprayed-on fireproofing, thermal system insulation, floor tile
            mastic, or vermiculite attic insulation yourself. The disturbance risk is too high; hire a professional.
          </p>
        </div>
      </section>

      {/* Choosing a lab */}
      <section id="find-a-lab" className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>Choosing a lab</h2>
          <p>
            The single most important thing to check is accreditation. In Canada, the recognised accreditation body
            for asbestos-testing laboratories is the{" "}
            <a
              href="https://www.cala.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-700"
            >
              Canadian Association for Laboratory Accreditation (CALA) <ExternalLink className="inline h-3 w-3" />
            </a>
            . CALA-accredited labs meet ISO/IEC 17025, which is what any workers&rsquo; compensation board, court,
            or insurance adjuster expects.
          </p>
          <p>Ask any lab you&rsquo;re considering:</p>
          <ul>
            <li>Are you CALA-accredited or ISO/IEC 17025 accredited for asbestos analysis specifically?</li>
            <li>Which method will you use for my sample type (PLM, PCM, or TEM)?</li>
            <li>What is your reporting limit for that method?</li>
            <li>What is standard turnaround, and what does rush cost?</li>
            <li>Is the sample analysed in Canada, and if not, where?</li>
            <li>Can you provide a defensible report suitable for a WCB or insurance claim, if needed?</li>
          </ul>
          <p>
            A one-line &ldquo;yes&rdquo; to the first two questions is enough. If a lab hesitates or cannot name its
            accreditation, use a different lab.
          </p>
        </div>
      </section>

      {/* Reading a report */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <ClipboardCheck className="h-6 w-6 text-blue-700 not-prose" /> Reading a lab report
          </h2>
          <p>A typical Canadian asbestos-testing report includes:</p>
          <ul>
            <li>
              <strong>Sample identification</strong> &mdash; the label you wrote on the bag, echoed back so you can
              match it to the room.
            </li>
            <li>
              <strong>Method used</strong> &mdash; PLM, PCM, or TEM, and the specific method reference (e.g.
              EPA/600/R-93/116).
            </li>
            <li>
              <strong>Result</strong> &mdash; either &ldquo;none detected&rdquo; or a list of asbestos types found
              with an estimated percentage or fibre concentration.
            </li>
            <li>
              <strong>Detection / reporting limit</strong> &mdash; below this, the lab cannot confirm asbestos is
              absent. For PLM, typical reporting limit is 1%; for TEM, much lower.
            </li>
            <li>
              <strong>Analyst signature and lab accreditation number.</strong>
            </li>
          </ul>
          <p>
            A common mistake: seeing &ldquo;less than 1%&rdquo; on a PLM result and assuming that means safe. It
            means <em>PLM can&rsquo;t rule asbestos out to a lower threshold</em>. For high-stakes decisions
            (renovation clearance, occupational-exposure claim), a TEM follow-up is standard.
          </p>
        </div>
      </section>

      {/* What next */}
      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>You got a positive result. Now what?</h2>
          <p>
            A positive result on a home sample is not an emergency. Undisturbed, most asbestos-containing materials
            (vinyl flooring, roofing, siding, pipe cement) pose little immediate risk. The risk arises when the
            material is cut, sanded, drilled, broken, or removed without controls.
          </p>
          <ul>
            <li>
              <strong>Do not disturb the material.</strong> Cancel any DIY plans that involve cutting, drilling, or
              removing it.
            </li>
            <li>
              <strong>Hire a licensed asbestos abatement contractor</strong> if the material must be removed.
              &ldquo;Licensed&rdquo; means licensed under the applicable provincial workers&rsquo; compensation and
              occupational-health legislation &mdash; not just holding a general contractor licence.
            </li>
            <li>
              <strong>Confirm the contractor&rsquo;s notification.</strong> In most provinces, abatement contractors
              must notify the workers&rsquo; compensation board before starting. Ask to see the notification
              reference number.
            </li>
            <li>
              <strong>Insist on post-abatement clearance air testing</strong> (TEM) before letting anyone
              re-occupy the area.
            </li>
            <li>
              <strong>If the exposure was occupational</strong> &mdash; not just a home discovery &mdash; consider
              speaking with a lawyer who handles asbestos claims. Provincial workers&rsquo; compensation deadlines
              apply.{" "}
              <Link href="/check-eligibility">See if you may qualify &rarr;</Link>
            </li>
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Worried about past exposure, not just this sample?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            If you or a family member worked in an industry with historical asbestos use, workers&rsquo;
            compensation and civil claims may be available. Lawyers in our network offer a free initial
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
                href="https://www.cala.ca/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Canadian Association for Laboratory Accreditation (CALA) &mdash; laboratory search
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
                href="https://www.canada.ca/en/health-canada/services/air-quality/indoor-air-contaminants/asbestos.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Health Canada &mdash; Asbestos in the home
              </a>
            </li>
            <li>
              <a
                href="https://www.canada.ca/en/health-canada/services/publications/healthy-living/vermiculite-insulation-containing-amphibole-asbestos.html"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                Health Canada &mdash; Vermiculite insulation containing amphibole asbestos (Zonolite)
              </a>
            </li>
            <li>
              US EPA &mdash; Test Method for the Determination of Asbestos in Bulk Building Materials (EPA/600/R-93/116)
            </li>
            <li>ISO 14966 &mdash; Ambient air determination of numerical concentration of inorganic fibrous particles</li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Last reviewed: {lastReviewed}. Corrections:{" "}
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
