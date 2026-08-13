import Link from "next/link"
import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarClock } from "lucide-react"

export const metadata: Metadata = {
  title: "News &amp; guides — AsbestosExposure.ca",
  description:
    "Original Canadian-specific guides to asbestos exposure, workers' compensation, and mesothelioma claims. New guides are added as they are researched and reviewed.",
  alternates: { canonical: "https://www.asbestosexposure.ca/blog" },
}

/**
 * Blog / editorial index.
 *
 * The previous version contained fabricated "success story" case studies with
 * invented settlement figures and made-up authors. Those have been removed in
 * their entirety. This page now lists only the topics we plan to publish, with
 * an honest "coming soon" state until real, sourced, and reviewed pieces exist.
 */
const plannedGuides = [
  {
    slug: "provincial/wsib-asbestos-claim",
    title: "Filing an asbestos-disease claim with WSIB (Ontario)",
    description:
      "Step-by-step: the actual WSIB Form 6 and Form 7, the occupational-disease policy that applies, deadlines, and how appeals work.",
    status: "In research",
  },
  {
    slug: "provincial/worksafebc-asbestos-claim",
    title: "Filing an asbestos-disease claim with WorkSafeBC",
    description:
      "How WorkSafeBC handles occupational-disease claims for asbestosis, mesothelioma, and lung cancer — including presumptive coverage.",
    status: "In research",
  },
  {
    slug: "identifying-asbestos-canadian-homes",
    title: "Identifying asbestos in older Canadian homes",
    description:
      "Which building materials contained asbestos in Canada, by decade. What to do before renovating. Safe-work guidance from CCOHS.",
    status: "In research",
  },
  {
    slug: "veterans/caf-asbestos-benefits",
    title: "Veterans Affairs Canada and asbestos exposure",
    description:
      "How CAF service-related asbestos exposure is treated by VAC, including disability benefits and rehabilitation services.",
    status: "In research",
  },
  {
    slug: "occupations/bc-shipyards",
    title: "Asbestos in BC shipyards: Burrard, Yarrows, and Victoria drydocks",
    description:
      "History, occupational-exposure evidence, and what workers and family members should know about compensation options today.",
    status: "In research",
  },
  {
    slug: "occupations/quebec-asbestos-mines",
    title: "Quebec asbestos mines: Thetford Mines and Val-des-Sources",
    description:
      "The workers and communities affected by Quebec's mining and milling operations, and how compensation programs treat them.",
    status: "In research",
  },
]

export default function BlogPage() {
  return (
    <div className="min-h-screen">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">News &amp; guides</h1>
          <p className="text-lg md:text-xl text-blue-100 mb-4">
            Canadian-specific guides to asbestos exposure, workers&rsquo; compensation, and mesothelioma claims.
          </p>
          <p className="text-sm text-blue-200">
            Every published guide is dated, sourced, and reviewed. We do not publish invented case studies or
            testimonials. See our{" "}
            <Link href="/editorial-policy" className="underline hover:text-white">
              editorial policy
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="flex items-center gap-3 mb-4">
            <CalendarClock className="h-6 w-6 text-blue-700" />
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">In progress</h2>
          </div>
          <p className="text-slate-700 mb-8 max-w-3xl">
            These guides are being researched, sourced, and reviewed. They will appear here as they are completed.
            If you have a specific question we could answer, email us at{" "}
            <a href="mailto:info@asbestosexposure.ca" className="underline text-blue-700">
              info@asbestosexposure.ca
            </a>
            .
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {plannedGuides.map((post) => (
              <Card key={post.slug} className="opacity-90">
                <CardHeader>
                  <div className="flex items-center justify-between mb-2">
                    <span className="inline-block text-xs px-2 py-1 rounded bg-amber-100 text-amber-800 border border-amber-200">
                      {post.status}
                    </span>
                  </div>
                  <CardTitle className="text-lg">{post.title}</CardTitle>
                  <CardDescription>{post.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button variant="outline" size="sm" disabled>
                    Coming soon
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-blue-700 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Talk to an independent Canadian lawyer</h2>
          <p className="text-lg text-blue-100 mb-6">
            If you or a family member has been diagnosed with an asbestos-related disease, don&rsquo;t wait for our
            next guide &mdash; provincial deadlines apply.
          </p>
          <Button size="lg" className="bg-white text-blue-700 hover:bg-gray-100" asChild>
            <Link href="/check-eligibility">See if you may qualify</Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
