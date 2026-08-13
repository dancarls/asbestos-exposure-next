import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Users, ScrollText, MapPin } from "lucide-react"

export const metadata: Metadata = {
  title: "AsbestosExposure.ca — Canadian asbestos, mesothelioma, and workers’ compensation information",
  description:
    "Independent Canadian information about asbestos-related disease and how workers’ compensation and civil claims work in Canada. We are not a law firm. We help you find an independent, licensed Canadian lawyer.",
  alternates: { canonical: "https://www.asbestosexposure.ca/" },
  openGraph: {
    url: "https://www.asbestosexposure.ca/",
    title: "AsbestosExposure.ca — Canadian asbestos and mesothelioma information",
    description:
      "Independent Canadian information about asbestos, mesothelioma, and how claims work in Canada. Not a law firm.",
    type: "website",
  },
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-r from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-sm md:text-base uppercase tracking-wide text-blue-200 mb-3">
              Independent Canadian information resource
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Asbestos exposure, disease, and compensation in&nbsp;Canada &mdash; explained plainly.
            </h1>
            <p className="text-lg md:text-xl mb-6 text-blue-50">
              If you or a family member has been diagnosed with an asbestos-related disease, this site explains what
              you may be entitled to under Canadian workers&rsquo; compensation and civil law, and can connect you with
              an independent Canadian lawyer who handles these claims.
            </p>
            <p className="text-sm md:text-base mb-8 text-blue-100">
              We are not a law firm. We do not provide legal advice.{" "}
              <Link href="/disclaimer" className="underline hover:text-white">
                Read our full disclaimer &rarr;
              </Link>
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
                <Link href="/check-eligibility">See if you may qualify &mdash; 2 minutes</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-700 bg-transparent"
                asChild
              >
                <Link href="/compensation">What compensation is available</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Trust bar */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-700">
            <li className="flex items-start gap-3">
              <ShieldCheck className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Sourced from Canadian government and medical bodies</span>
            </li>
            <li className="flex items-start gap-3">
              <Users className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Independent &mdash; not a law firm, not a lead broker</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Canadian-specific: WSIB, WorkSafeBC, WCB and beyond</span>
            </li>
            <li className="flex items-start gap-3">
              <ScrollText className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
              <span>Every page dated; every source linked</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Health conditions */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Asbestos-related diseases</h2>
            <p className="text-lg text-gray-600">
              Asbestos exposure can cause several distinct diseases, typically 10 to 50 years after the exposure
              occurred. Each page below summarises what the condition is, how it is diagnosed, and how Canadian
              workers&rsquo; compensation and civil claims typically treat it.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Mesothelioma</CardTitle>
                <CardDescription>
                  A rare cancer of the lining of the lungs, abdomen, or heart, almost exclusively caused by asbestos.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/mesothelioma">Read more</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Lung cancer</CardTitle>
                <CardDescription>
                  Asbestos exposure meaningfully increases lung-cancer risk, especially in smokers.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/lung-cancer">Read more</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Asbestosis</CardTitle>
                <CardDescription>
                  A chronic lung disease from inhaling asbestos fibres, causing scarring and breathing difficulty.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/asbestosis">Read more</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Pleural disease</CardTitle>
                <CardDescription>
                  Thickening, plaques, and effusions of the pleura &mdash; often the earliest visible sign of exposure.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/pleural-disease">Read more</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Laryngeal cancer</CardTitle>
                <CardDescription>
                  Recognised by IARC as caused by asbestos exposure; often overlooked in claims.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/laryngeal-cancer">Read more</Link>
                </Button>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Ovarian cancer</CardTitle>
                <CardDescription>
                  Emerging occupational-exposure link recognised by IARC and health agencies.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" asChild>
                  <Link href="/ovarian-cancer">Read more</Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* What we do / don't do */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">What we do</h3>
              <ul className="space-y-2 text-slate-700">
                <li>&#10003; Explain how workers&rsquo; compensation for occupational disease works in every province</li>
                <li>&#10003; Explain what asbestos trust funds are and how they pay out</li>
                <li>&#10003; Help you find an independent Canadian lawyer who handles these claims</li>
                <li>&#10003; Cite our sources on every page</li>
              </ul>
            </div>
            <div className="bg-white rounded-lg border border-slate-200 p-6">
              <h3 className="text-xl font-semibold text-slate-900 mb-3">What we don&rsquo;t do</h3>
              <ul className="space-y-2 text-slate-700">
                <li>&#10007; We are not a law firm and do not provide legal advice</li>
                <li>&#10007; We do not represent you or handle your claim</li>
                <li>&#10007; We do not promise or predict compensation amounts</li>
                <li>&#10007; We do not provide medical advice</li>
              </ul>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-6 max-w-3xl">
            We are paid by advertising from independent Canadian law firms and asbestos-testing services. That does
            not change what a claimant pays. <Link href="/how-we-make-money" className="underline">How we make money &rarr;</Link>
          </p>
        </div>
      </section>

      {/* Provincial compensation callout */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-8">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Your province matters more than you think
            </h2>
            <p className="text-lg text-gray-600">
              In Canada, most asbestos-disease compensation flows through provincial workers&rsquo; compensation
              boards, each with different rules, benefit schedules, and deadlines. Some claims also involve trust
              funds set up by bankrupt asbestos manufacturers, or civil claims against employers or product
              manufacturers.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 text-sm">
            {[
              { p: "British Columbia", b: "WorkSafeBC" },
              { p: "Alberta", b: "WCB Alberta" },
              { p: "Saskatchewan", b: "WCB Saskatchewan" },
              { p: "Manitoba", b: "WCB Manitoba" },
              { p: "Ontario", b: "WSIB" },
              { p: "Quebec", b: "CNESST" },
              { p: "New Brunswick", b: "WorkSafeNB" },
              { p: "Nova Scotia", b: "WCB Nova Scotia" },
              { p: "PEI", b: "WCB PEI" },
              { p: "Newfoundland & Labrador", b: "WorkplaceNL" },
            ].map((row) => (
              <div key={row.p} className="bg-slate-50 border border-slate-200 rounded p-3">
                <div className="font-medium text-slate-900">{row.p}</div>
                <div className="text-slate-600">{row.b}</div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <Button asChild variant="outline">
              <Link href="/compensation">See how compensation works in your province</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Deadlines apply to asbestos claims</h2>
          <p className="text-lg mb-6 max-w-3xl mx-auto">
            Provincial workers&rsquo; compensation boards and civil courts each have limitation periods. If you or a
            family member has been diagnosed, don&rsquo;t wait to look into your options.
          </p>
          <p className="text-blue-100 mb-8 max-w-2xl mx-auto text-sm">
            Lawyers in our network typically offer a free initial consultation. Confirm all fee terms directly with
            any lawyer you retain.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
