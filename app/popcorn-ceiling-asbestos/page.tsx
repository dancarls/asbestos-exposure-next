import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/page-hero"
import { ArticleMeta } from "@/components/article-meta"
import { Home, AlertTriangle } from "lucide-react"

const LAST_REVIEWED = "2026-08-10"

export const metadata: Metadata = {
  title: "Popcorn Ceiling Asbestos in Canada: Identification, Testing, and Removal",
  description:
    "Popcorn (stipple/textured) ceilings installed in Canadian homes from the 1950s through the mid-1980s may contain chrysotile asbestos. How to identify them, test safely, and what removal typically costs.",
  alternates: { canonical: "https://www.asbestosexposure.ca/popcorn-ceiling-asbestos" },
}

export default function PopcornCeilingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Popcorn Ceiling Asbestos in Canada: Identification, Testing, and Removal",
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: LAST_REVIEWED,
    mainEntityOfPage: "https://www.asbestosexposure.ca/popcorn-ceiling-asbestos",
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Popcorn ceilings and asbestos in Canada"
        subtitle="If your Canadian home has a sprayed textured (&ldquo;popcorn&rdquo; or &ldquo;stipple&rdquo;) ceiling installed before the mid-1980s, there is a real chance it contains chrysotile asbestos. Here's how to test it safely and what your options are."
        icon={<Home className="h-8 w-8" />}
        iconText="Canadian homeowner guide"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
        backgroundImage="/images/asbestos-construction-site.png"
      />

      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <p className="text-lg text-slate-800">
              <strong>Short version:</strong> Popcorn ceilings applied in Canadian homes from the 1950s to the
              mid-1980s often contain chrysotile asbestos. Ceilings sprayed after 1985 are much less likely to
              contain it, but not impossible. The only way to know is to test a small sample before you scrape,
              sand, or otherwise disturb the ceiling.
            </p>
          </div>
          <ArticleMeta lastReviewed={LAST_REVIEWED} />
        </div>
      </section>

      <section className="py-8">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What is a popcorn ceiling?</h2>
          <p>
            Popcorn ceilings &mdash; also called stipple, cottage cheese, acoustic, or textured ceilings &mdash; are
            ceilings finished with a sprayed-on textured coating that gives a bumpy, granular appearance. The
            texture was fashionable in Canadian residential construction for about three decades because it hid
            drywall seams, absorbed sound, and was fast to apply.
          </p>
          <p>The problem: the same era used asbestos, chiefly chrysotile, as a fibrous filler in the spray mix.</p>

          <h2>Was your ceiling installed in the asbestos era?</h2>
          <p>Rough dating guidance for Canadian homes:</p>
          <ul>
            <li>
              <strong>Pre-1985:</strong> assume asbestos is possible until tested.
            </li>
            <li>
              <strong>1985&ndash;1990:</strong> less common but still occurs; test before disturbing.
            </li>
            <li>
              <strong>Post-1990:</strong> unlikely to contain asbestos in Canada, but not impossible &mdash;
              inventories of asbestos-containing spray were sold and installed for years after crocidolite was
              banned. If in doubt, test.
            </li>
            <li>
              <strong>Post-2000:</strong> essentially not a concern for asbestos, though popcorn ceilings applied in
              this era are usually cosmetic re-textures rather than original construction.
            </li>
          </ul>

          <h2>Why disturbance is the problem</h2>
          <p>
            Intact popcorn ceilings release very few fibres. When someone scrapes, sands, drills, or attempts to
            paint over damaged texture, the coating breaks down and can release chrysotile fibres into the air of
            the living space. Because ceilings are overhead and coatings crumble easily, the fibre-release potential
            per square metre is notably higher than for many other asbestos-containing materials.
          </p>

          <h2>How to test safely</h2>
          <p>
            The DIY protocol for collecting a bulk sample of textured ceiling coating is:
          </p>
          <ol>
            <li>Close all doors and shut down HVAC in the area.</li>
            <li>
              Wear disposable coveralls, an N95 or P100 respirator, safety glasses, and nitrile gloves. A dust mask
              is not adequate.
            </li>
            <li>
              Cover the floor beneath the sample site with plastic sheeting and mist the ceiling area lightly with
              soapy water in a spray bottle to keep fibres from becoming airborne.
            </li>
            <li>
              Using a small putty knife, scrape approximately a teaspoon of coating (about 2&ndash;3 grams) into a
              heavy-duty resealable bag. Label the bag with the room and date.
            </li>
            <li>Seal the sampled spot with a dab of paint or spackle to prevent later disturbance.</li>
            <li>Bag your PPE and the sheeting for hazardous-material disposal per your municipality&rsquo;s rules.</li>
            <li>
              Ship the sample to a CALA-accredited Canadian laboratory. PLM results typically arrive in 1&ndash;3
              business days at $25&ndash;$50 per sample. See our <Link href="/asbestos-testing">testing guide</Link>.
            </li>
          </ol>
          <p>
            If you are not comfortable following every step precisely, hire a certified asbestos professional to
            collect the sample. Typical Canadian charge is $75&ndash;$200 including lab.
          </p>
        </div>
      </section>

      {/* Options if positive */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2 className="flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-700 not-prose" /> Options if the test comes back positive
          </h2>
          <p>You have three legitimate paths. The right choice depends on your budget, plans, and tolerance.</p>

          <h3>1. Leave it in place (best for most homeowners)</h3>
          <p>
            An intact, painted popcorn ceiling that is not going to be disturbed releases very few fibres. Do not
            scrape it, do not sand it, do not drill into it without controls, and do not attempt to paint over
            damaged sections yourself. This option costs nothing and is what Health Canada guidance generally
            supports for undisturbed materials.
          </p>

          <h3>2. Encapsulate (cover it over)</h3>
          <p>
            A licensed drywall contractor can install a new drywall layer or ceiling covering below the existing
            popcorn without disturbing it. Typical Canadian cost for an average bedroom or living room:
            $1,500&ndash;$4,000+. This is much cheaper than removal, hides the popcorn, and does not require
            provincial abatement notification (though a licensed contractor is still recommended).
          </p>

          <h3>3. Professional abatement removal</h3>
          <p>
            A provincially-licensed asbestos abatement contractor removes the coating under controlled conditions
            with air scrubbers, negative-pressure containment, and post-work TEM clearance testing. Typical
            Canadian cost for popcorn removal:
          </p>
          <ul>
            <li>Small room (100&ndash;150 sq ft ceiling): $1,500&ndash;$3,000</li>
            <li>Average living room / bedroom (200&ndash;300 sq ft): $2,500&ndash;$5,000</li>
            <li>Whole house (2,000 sq ft ceiling): $8,000&ndash;$25,000+</li>
          </ul>
          <p>
            Prices vary widely by province, access, and whether painting is included. Get at least three quotes.
          </p>

          <h3>Do NOT try to remove it yourself</h3>
          <p>
            Every province&rsquo;s workplace-safety authority treats DIY popcorn removal from a known
            asbestos-containing ceiling as prohibited work. Beyond the legal issue, DIY removal predictably
            contaminates the entire home &mdash; walls, floors, HVAC, furniture &mdash; and then costs several
            times more to remediate than a professional removal would have.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Not sure if your ceiling contains asbestos?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Read our full guide to Canadian asbestos testing &mdash; how to sample safely, which labs to use, and
            how to read the report.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/asbestos-testing">Read the testing guide</Link>
          </Button>
        </div>
      </section>

      <section className="py-12 bg-white border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 text-sm text-slate-700">
          <h3 className="text-base font-semibold text-slate-900 mb-3">Sources</h3>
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
                href="https://www.worksafebc.com/en/health-safety/hazards-exposures/asbestos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-700 hover:underline"
              >
                WorkSafeBC &mdash; Asbestos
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
