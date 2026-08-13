"use client"

import { motion } from "framer-motion"
import { AlertTriangle, Building, Factory, Ship, Wrench, School, Home } from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PageHero } from "@/components/page-hero"
import Head from "next/head"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export default function AboutAsbestosPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: "Understanding Asbestos - Uses, Risks, and History in Canada",
    description:
      "Learn about asbestos, its uses in Canada, and why it poses serious health risks. Comprehensive guide to asbestos exposure sources and timeline.",
    author: {
      "@type": "Organization",
      name: "AsbestosExposure.ca",
    },
    publisher: {
      "@type": "Organization",
      name: "AsbestosExposure.ca",
      logo: {
        "@type": "ImageObject",
        url: "https://asbestosexposure.ca/logo.png",
      },
    },
    datePublished: "2024-01-01",
    dateModified: "2024-01-01",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://asbestosexposure.ca/about-asbestos",
    },
    about: [
      {
        "@type": "Thing",
        name: "Asbestos",
        description: "A group of naturally occurring fibrous minerals used in construction and manufacturing",
      },
      {
        "@type": "Thing",
        name: "Asbestos Exposure",
        description: "Health risks from inhaling or ingesting asbestos fibers",
      },
    ],
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Understanding Asbestos - Uses, Risks, and History in Canada | AsbestosExposure.ca</title>
        <meta
          name="description"
          content="Learn about asbestos, its uses in Canada, and why it poses serious health risks. Comprehensive guide to asbestos exposure sources and timeline."
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Hero Section */}
      <PageHero
        title="Understanding Asbestos"
        subtitle="Learn about asbestos, its uses in Canada, and why it poses serious health risks"
        backgroundImage="/images/asbestos-hero.jpg"
        icon={<AlertTriangle className="h-8 w-8" />}
        iconText="Critical Health Information for Canadians"
        className="bg-gradient-to-br from-gray-900 to-gray-700"
      />

      {/* What is Asbestos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">What is Asbestos?</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  Asbestos is a group of naturally occurring fibrous minerals that were widely used in construction and
                  manufacturing due to their heat resistance, strength, and insulating properties.
                </p>
                <p>
                  These microscopic fibers, when disturbed, become airborne and can be inhaled or ingested, leading to
                  serious health complications decades later.
                </p>
                <p>
                  There are six types of asbestos minerals, with chrysotile (white asbestos), amosite (brown asbestos),
                  and crocidolite (blue asbestos) being the most commonly used in commercial applications.
                </p>
              </div>
              <div className="mt-8">
                <Badge variant="destructive" className="text-sm">
                  All types of asbestos are carcinogenic
                </Badge>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/asbestos-fibers.jpg"
                alt="Asbestos mineral fibers under microscope"
                width={500}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Asbestos in Canada */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Asbestos Use in Canada</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Canada was one of the world's largest asbestos producers and consumers, with widespread use continuing
              well into the 1980s and beyond.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Factory className="h-6 w-6 mr-2 text-blue-600" />
                    Mining Era
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Canada operated major asbestos mines in Quebec from the 1870s to 2011, producing millions of tons of
                    asbestos for domestic and international use.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Building className="h-6 w-6 mr-2 text-blue-600" />
                    Construction Boom
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Post-WWII construction boom saw extensive use of asbestos in buildings, schools, hospitals, and
                    residential homes across Canada.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <AlertTriangle className="h-6 w-6 mr-2 text-red-600" />
                    Regulation Timeline
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Partial bans began in the 1970s, with comprehensive bans not implemented until 2018, leaving
                    millions of Canadians exposed.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* Timeline */}
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8 text-center text-gray-900">Canadian Asbestos Timeline</h3>
            <div className="space-y-6">
              {[
                { year: "1870s", event: "First asbestos mines opened in Quebec" },
                { year: "1920s-1970s", event: "Peak production and use across all industries" },
                { year: "1973", event: "First partial restrictions on asbestos use" },
                { year: "1980s", event: "Major health risks become widely known" },
                { year: "2018", event: "Comprehensive ban on asbestos use implemented" },
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <div className="w-20 text-blue-600 font-bold">{item.year}</div>
                  <div className="w-4 h-4 bg-blue-600 rounded-full mx-4"></div>
                  <div className="flex-1 text-gray-700">{item.event}</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Common Uses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Where Asbestos Was Used</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Asbestos was used in thousands of products and applications across multiple industries
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Building,
                title: "Construction Materials",
                items: ["Insulation", "Roofing materials", "Floor tiles", "Cement products", "Drywall compounds"],
              },
              {
                icon: Ship,
                title: "Maritime Industry",
                items: ["Ship insulation", "Boiler rooms", "Engine rooms", "Pipe insulation", "Gaskets and seals"],
              },
              {
                icon: Factory,
                title: "Manufacturing",
                items: ["Brake pads", "Clutch plates", "Gaskets", "Heat shields", "Industrial equipment"],
              },
              {
                icon: Wrench,
                title: "Automotive",
                items: ["Brake linings", "Clutch facings", "Gaskets", "Heat shields", "Undercoating"],
              },
              {
                icon: School,
                title: "Public Buildings",
                items: [
                  "School insulation",
                  "Hospital materials",
                  "Government buildings",
                  "Ceiling tiles",
                  "HVAC systems",
                ],
              },
              {
                icon: Home,
                title: "Residential",
                items: ["Home insulation", "Vinyl flooring", "Popcorn ceilings", "Siding materials", "Furnace ducts"],
              },
            ].map((category, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <category.icon className="h-6 w-6 mr-2 text-blue-600" />
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.items.map((item, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Were You Exposed to Asbestos?</h2>
            <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
              If you worked in any of these industries or lived in buildings with asbestos materials, you may be at risk
              for asbestos-related diseases.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold">
                <Link href="/health-risks">Learn About Health Risks</Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white text-blue-900 hover:bg-gray-100 border-2 border-white px-8 py-4 text-lg font-semibold"
              >
                <Link href="/compensation">Check Compensation Options</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
