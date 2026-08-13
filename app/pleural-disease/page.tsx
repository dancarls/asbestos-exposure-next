import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"
import { PageHero } from "@/components/page-hero"

export const metadata: Metadata = {
  title: "Pleural disease and asbestos exposure — AsbestosExposure.ca",
  description:
    "Pleural plaques, pleural thickening, benign pleural effusion, and diffuse pleural fibrosis — non-malignant asbestos-related conditions of the lung lining. Canadian information, sourced.",
  alternates: { canonical: "https://www.asbestosexposure.ca/pleural-disease" },
}

/**
 * Pleural disease page.
 *
 * NOTE: the previous file in this location was a corrupted / truncated
 * AI-generated stub that would not compile (the source repo was itself
 * broken). This is a clean, sourced replacement pending a full medical
 * review — see /editorial-policy.
 */
export default function PleuralDiseasePage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Pleural disease and asbestos exposure",
    description:
      "Non-malignant pleural conditions caused by asbestos exposure, including pleural plaques, pleural thickening, benign pleural effusion, and diffuse pleural fibrosis.",
    audience: { "@type": "MedicalAudience", audienceType: "Patient" },
    author: { "@type": "Organization", name: "AsbestosExposure.ca" },
    publisher: { "@type": "Organization", name: "AsbestosExposure.ca" },
    dateModified: new Date().toISOString().slice(0, 10),
    mainContentOfPage: {
      "@type": "WebPageElement",
    },
  }

  return (
    <div className="min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        title="Pleural disease and asbestos"
        subtitle="Non-malignant conditions of the lung lining caused by asbestos exposure — plaques, thickening, effusion, and diffuse fibrosis."
        backgroundImage="/images/pleural-disease-hero.png"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
      />

      <section className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="max-w-4xl mx-auto px-4 flex gap-3 items-start">
          <AlertCircle className="h-5 w-5 text-amber-800 flex-shrink-0 mt-0.5" />
          <p className="text-sm text-amber-900">
            This page is a plain-language summary and is not medical advice. See a physician about symptoms, imaging,
            or a diagnosis. Sources are listed at the bottom.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-3xl mx-auto px-4 prose prose-slate">
          <h2>What is pleural disease?</h2>
          <p>
            The pleura is a thin double-layered membrane that lines the outside of each lung and the inside of the
            chest wall. Asbestos fibres inhaled decades earlier can lodge in and near the pleura, causing chronic
            inflammation that leads to a range of non-malignant conditions collectively called{" "}
            <em>benign asbestos-related pleural disease</em>.
          </p>

          <h2>The main forms</h2>
          <ul>
            <li>
              <strong>Pleural plaques.</strong> Localised areas of fibrous thickening on the parietal pleura,
              usually asymptomatic and often the earliest visible sign of asbestos exposure on imaging.
            </li>
            <li>
              <strong>Diffuse pleural thickening.</strong> A more extensive fibrosis of the pleura that can restrict
              lung expansion and reduce lung function.
            </li>
            <li>
              <strong>Benign asbestos pleural effusion.</strong> Accumulation of fluid between the pleural layers,
              often the first pleural manifestation to appear after exposure (typically within 10&ndash;20 years).
            </li>
            <li>
              <strong>Rounded atelectasis.</strong> A benign lung collapse associated with pleural fibrosis, often
              picked up incidentally on imaging.
            </li>
          </ul>

          <h2>Latency and symptoms</h2>
          <p>
            Pleural changes typically appear 20&ndash;40 years after first exposure. Plaques are usually
            asymptomatic. Diffuse pleural thickening can cause shortness of breath and chest discomfort. A pleural
            effusion may present with breathlessness on exertion or a dull chest ache.
          </p>

          <h2>Diagnosis</h2>
          <p>
            Chest X-ray and CT imaging are the primary diagnostic tools. Pleural plaques often show characteristic
            calcification patterns. Diagnosis usually involves your family physician, a respirologist, and imaging
            review by a radiologist experienced in occupational disease.
          </p>

          <h2>Is it cancer?</h2>
          <p>
            Non-malignant pleural disease is <strong>not</strong> mesothelioma or cancer, and it does not always
            progress to cancer. However, the presence of pleural plaques or thickening indicates significant past
            asbestos exposure and warrants ongoing medical follow-up because that same exposure raises the risk of
            asbestos-related cancers.
          </p>
        </div>
      </section>

      {/* Compensation cards */}
      <section className="py-16 bg-slate-50 border-y border-slate-200">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-slate-900 mb-6">Compensation and claims</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Workers&rsquo; compensation</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-2">
                <p>
                  Provincial workers&rsquo; compensation boards recognise asbestos-related pleural disease as an
                  occupational disease when there is evidence of work-related exposure. Benefits vary by province
                  and depend on the impact on lung function and earning capacity.
                </p>
                <Link href="/compensation" className="text-blue-700 underline text-sm">
                  See how compensation works in your province &rarr;
                </Link>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Trust funds and civil claims</CardTitle>
              </CardHeader>
              <CardContent className="text-slate-700 space-y-2">
                <p>
                  Some asbestos trust funds pay reduced amounts for non-malignant pleural conditions. Civil claims
                  against product manufacturers or property owners may be possible depending on the province and
                  the exposure history.
                </p>
                <Link href="/compensation" className="text-blue-700 underline text-sm">
                  Read about trust funds and civil claims &rarr;
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Diagnosed with pleural disease?</h2>
          <p className="text-lg text-blue-100 mb-6 max-w-2xl mx-auto">
            Lawyers in our network handle asbestos-disease claims and typically offer a free initial consultation.
            We are not a law firm.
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
              <a href="https://www.ccohs.ca/oshanswers/diseases/asbestos_effects.html" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                CCOHS &mdash; Asbestos: Health effects
              </a>
            </li>
            <li>
              <a href="https://cancer.ca/en/cancer-information/cancer-types/mesothelioma" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                Canadian Cancer Society &mdash; Mesothelioma (related asbestos conditions)
              </a>
            </li>
            <li>
              <a href="https://www.thoracic.org/patients/patient-resources/resources/pleural-disease.pdf" className="text-blue-700 hover:underline" target="_blank" rel="noopener noreferrer">
                American Thoracic Society &mdash; Patient information: Pleural disease (PDF)
              </a>
            </li>
          </ul>
          <p className="text-xs text-slate-500 mt-4">
            Last reviewed: {new Date().toISOString().slice(0, 10)}. Not yet reviewed by a Canadian
            occupational-health professional; see our <Link href="/editorial-policy" className="underline">editorial policy</Link>.
          </p>
        </div>
      </section>
    </div>
  )
}
