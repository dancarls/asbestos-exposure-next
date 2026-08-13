import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Ovarian cancer and asbestos exposure — AsbestosExposure.ca",
  description:
    "IARC recognises asbestos as a cause of ovarian cancer. Plain-language Canadian information about the exposure link, diagnosis, and compensation options.",
  alternates: { canonical: "https://www.asbestosexposure.ca/ovarian-cancer" },
}

/**
 * Ovarian cancer page.
 *
 * NOTE: the previous file in this location was a corrupted / truncated
 * AI-generated stub that would not compile (the source repo was itself
 * broken). This is a clean, sourced replacement pending a full medical
 * review — see /editorial-policy.
 */
export default function OvarianCancerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Ovarian cancer and asbestos exposure",
    description:
      "How occupational asbestos exposure is linked to ovarian cancer, how it is recognised in Canada, and what compensation options exist.",
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: new Date().toISOString().slice(0, 10),
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Ovarian cancer and asbestos"
        subtitle="IARC classifies asbestos as a Group 1 carcinogen for ovarian cancer. Here's how the link is recognised and what compensation options exist."
        backgroundImage="/images/ovarian-cancer-hero.png"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
      />

      <section className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-4xl mx-auto px-4 flex gap-3 items-start">
          <AlertCircle className="h-5 w-5 text-amber-800 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900">
            This page is a plain-language summary and is not medical advice. See a physician about symptoms,
            imaging, or a diagnosis. Sources are listed at the bottom.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>The asbestos&ndash;ovarian-cancer link</h2>
          <p>
            In the 2012 update to Monograph 100C, the International Agency for Research on Cancer (IARC) classified
            asbestos as a Group 1 carcinogen for ovarian cancer &mdash; that is, there is sufficient evidence that
            occupational exposure to asbestos causes ovarian cancer in humans. The classification has been reaffirmed
            in subsequent reviews.
          </p>
          <p>
            The link is under-recognised in day-to-day clinical practice compared with mesothelioma and lung cancer.
            Women who worked in industries with historical asbestos use &mdash; textile mills, insulation, munitions,
            some manufacturing and construction trades &mdash; may not have their occupational history considered when
            an ovarian cancer diagnosis is made.
          </p>

          <h2>Latency and diagnosis</h2>
          <p>
            As with other asbestos-related cancers, latency is long &mdash; typically decades after first exposure.
            Symptoms of ovarian cancer are non-specific (bloating, pelvic or abdominal pain, urinary changes,
            appetite loss) and are commonly attributed to more benign conditions. Diagnosis usually involves imaging
            (ultrasound, CT), the CA-125 blood test, and confirmation by biopsy.
          </p>

          <h2>Occupational and secondary exposure</h2>
          <p>
            Recognised routes of exposure that have been linked to increased ovarian-cancer risk include:
          </p>
          <ul>
            <li>Direct occupational asbestos exposure in manufacturing, insulation, textiles, and construction.</li>
            <li>Talc contaminated with asbestos (a historical issue in some cosmetic and industrial-grade talcs).</li>
            <li>Secondary (para-occupational) exposure &mdash; e.g., laundering asbestos-contaminated work clothes
              of a family member.</li>
          </ul>
        </div>
      </section>

      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Compensation options in Canada</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Workers&rsquo; compensation</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-2">
                <p>
                  Ovarian cancer is not automatically presumptive in every province in the way mesothelioma is, but
                  workers&rsquo; compensation boards can and do accept claims when occupational exposure is
                  documented and the medical evidence supports causation.
                </p>
                <Link href="/compensation" className="text-blue-700 underline text-sm">
                  See how your provincial board handles this &rarr;
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trust funds and civil claims</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-2">
                <p>
                  Some asbestos trust funds have schedules that cover asbestos-related ovarian cancer with adequate
                  documentation. Civil claims against product manufacturers &mdash; including asbestos-contaminated
                  talc manufacturers &mdash; may be available depending on the province and exposure history.
                </p>
                <Link href="/compensation" className="text-blue-700 underline text-sm">
                  Read about trust funds and civil claims &rarr;
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Diagnosed with ovarian cancer?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            If you or a family member had potential asbestos or asbestos-contaminated talc exposure, a lawyer who
            handles these claims can help you understand your options. We are not a law firm.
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
              <a href="https://publications.iarc.fr/Book-And-Report-Series/Iarc-Monographs-On-The-Identification-Of-Carcinogenic-Hazards-To-Humans/A-Review-Of-Human-Carcinogens-Part-C-Arsenic-Metals-Fibres-And-Dusts-2012" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                IARC Monograph 100C &mdash; Asbestos (2012)
              </a>
            </li>
            <li>
              <a href="https://cancer.ca/en/cancer-information/cancer-types/ovarian" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                Canadian Cancer Society &mdash; Ovarian cancer
              </a>
            </li>
            <li>
              <a href="https://www.ccohs.ca/oshanswers/diseases/asbestos_effects.html" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                CCOHS &mdash; Asbestos: Health effects
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Last reviewed: {new Date().toISOString().slice(0, 10)}. Not yet reviewed by a Canadian
            occupational-health or oncology professional; see our <Link href="/editorial-policy" className="underline">editorial policy</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
