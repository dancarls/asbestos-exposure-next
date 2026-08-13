"use client"

import { motion } from "framer-motion"
import {
  ArrowRight,
  Clock,
  Stethoscope,
  Activity,
  Heart,
  TreesIcon as Lungs,
  AlertCircle,
  Users,
  TrendingUp,
  Shield,
  DollarSign,
  FileText,
  Phone,
  CheckCircle,
  XCircle,
  Star,
  Building,
  Wrench,
  HardHat,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { PageHero } from "@/components/page-hero"
import Head from "next/head"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

export default function AsbestosisPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Asbestosis - Chronic Lung Disease from Asbestos Exposure",
    description:
      "Learn about asbestosis, how asbestos exposure causes this lung disease, treatment options, and financial assistance available.",
    medicalAudience: {
      "@type": "MedicalAudience",
      audienceType: "patient",
    },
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
      "@id": "https://asbestosexposure.ca/asbestosis",
    },
    about: {
      "@type": "MedicalCondition",
      name: "Asbestosis",
      description:
        "A chronic lung disease caused by inhaling asbestos fibers, leading to lung scarring and breathing difficulties",
      code: {
        "@type": "MedicalCode",
        code: "J61",
        codingSystem: "ICD-10",
      },
      cause: {
        "@type": "MedicalCause",
        name: "Asbestos fiber inhalation",
      },
      riskFactor: [
        "Occupational asbestos exposure",
        "Duration of exposure",
        "Intensity of exposure",
        "Type of asbestos fibers",
      ],
      possibleTreatment: [
        {
          "@type": "MedicalTherapy",
          name: "Oxygen therapy",
        },
        {
          "@type": "MedicalTherapy",
          name: "Pulmonary rehabilitation",
        },
        {
          "@type": "MedicalTherapy",
          name: "Bronchodilators",
        },
      ],
      signOrSymptom: [
        "Shortness of breath",
        "Persistent dry cough",
        "Chest pain and tightness",
        "Finger clubbing",
        "Fatigue",
      ],
    },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: "https://asbestosexposure.ca",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Health Risks",
          item: "https://asbestosexposure.ca/health-risks",
        },
        {
          "@type": "ListItem",
          position: 3,
          name: "Asbestosis",
          item: "https://asbestosexposure.ca/asbestosis",
        },
      ],
    },
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Asbestosis - Chronic Lung Disease from Asbestos Exposure | AsbestosExposure.ca</title>
        <meta
          name="description"
          content="Learn about asbestosis, how asbestos exposure causes this lung disease, treatment options, and financial assistance available."
        />
        <meta
          name="keywords"
          content="asbestosis, asbestos exposure, asbestosis symptoms, asbestosis treatment, lung scarring asbestos, asbestos lung disease, asbestosis diagnosis, asbestosis compensation, VA benefits asbestosis, asbestos workers compensation, asbestosis prognosis, occupational lung disease"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Breadcrumb Navigation */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <nav className="text-sm text-gray-600">
            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>
            <span className="mx-2">›</span>
            <Link href="/health-risks" className="hover:text-blue-600">
              Health Risks
            </Link>
            <span className="mx-2">›</span>
            <span className="text-gray-900 font-medium">Asbestosis</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <PageHero
        title="Asbestosis: what it is, symptoms, and how Canadians get compensation"
        subtitle="Asbestosis (pronounced as-bes-TOH-sis) is a chronic scarring lung disease caused by inhaling asbestos fibres over time. Plain-language Canadian information — not medical advice."
        backgroundImage="/images/asbestosis-hero.png"
        icon={<Lungs className="h-8 w-8" />}
        iconText="Chronic asbestos-caused lung fibrosis"
        className="bg-gradient-to-br from-slate-800 to-blue-800"
      />

      {/* Definitional lead — targets "asbestosis meaning" and "asbestosis" queries. */}
      <section className="py-10">
        <div className="max-w-3xl mx-auto px-4">
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-slate-900 mb-2">
              Asbestosis, in one sentence
            </h2>
            <p className="text-lg text-slate-800">
              <strong>Asbestosis is a chronic (long-term) lung disease caused by inhaling asbestos fibres, in which
              the fibres scar the lung tissue (pulmonary fibrosis) and gradually reduce the lungs&rsquo; ability to
              transfer oxygen into the blood.</strong>
            </p>
            <p className="text-sm text-slate-700 mt-3">
              It is <em>not</em> a cancer &mdash; unlike mesothelioma or asbestos-related lung cancer. It develops
              10&ndash;50 years after exposure, typically in people who worked around asbestos for years. There is
              no cure; treatment focuses on symptoms and preventing further damage. In Canada, asbestosis is
              recognised as an occupational disease in every province.
            </p>
            <p className="text-xs text-slate-500 mt-3">
              Source: Canadian Centre for Occupational Health &amp; Safety (CCOHS); Canadian Cancer Society; IARC
              Monograph 100C. See full source list at bottom of page.
            </p>
          </div>

          <div className="mt-6 grid sm:grid-cols-2 gap-4 text-sm">
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 mb-1">Also called</div>
              <div className="text-slate-800">
                Pulmonary asbestosis, asbestos lung, asbestos-related pulmonary fibrosis
              </div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 mb-1">ICD-10 code</div>
              <div className="text-slate-800">J61 &mdash; Pneumoconiosis due to asbestos and other mineral fibres</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 mb-1">Typical latency</div>
              <div className="text-slate-800">10&ndash;50 years after first significant exposure</div>
            </div>
            <div className="border border-slate-200 rounded p-4">
              <div className="text-xs uppercase text-slate-500 mb-1">Cancer?</div>
              <div className="text-slate-800">
                No &mdash; asbestosis is not a cancer, but the same exposure raises the risk of lung cancer and
                mesothelioma
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Canadian WCB presumptive coverage table */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="max-w-4xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">
            Is asbestosis covered by workers&rsquo; compensation in Canada?
          </h2>
          <p className="text-slate-700 mb-6 max-w-3xl">
            Yes, in every province. Asbestosis is a recognised occupational disease under every Canadian workers&rsquo;
            compensation board&rsquo;s schedule. Most boards apply a &ldquo;presumption&rdquo; when a worker with a
            confirmed asbestosis diagnosis had a qualifying history of asbestos exposure at work &mdash; meaning the
            board treats the disease as work-related unless there is clear evidence otherwise.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm bg-white border border-slate-200 rounded-lg overflow-hidden">
              <thead className="bg-slate-100 text-slate-900">
                <tr>
                  <th className="p-3 font-semibold">Province</th>
                  <th className="p-3 font-semibold">Board</th>
                  <th className="p-3 font-semibold">Recognises asbestosis as occupational disease</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-slate-700">
                <tr>
                  <td className="p-3 font-medium text-slate-900">British Columbia</td>
                  <td className="p-3">WorkSafeBC</td>
                  <td className="p-3">Yes &mdash; Schedule B / RSCM policies</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Alberta</td>
                  <td className="p-3">WCB Alberta</td>
                  <td className="p-3">Yes &mdash; Occupational Disease Schedule</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Saskatchewan</td>
                  <td className="p-3">WCB Saskatchewan</td>
                  <td className="p-3">Yes &mdash; Occupational Disease Coverage</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Manitoba</td>
                  <td className="p-3">WCB Manitoba</td>
                  <td className="p-3">Yes</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Ontario</td>
                  <td className="p-3">WSIB</td>
                  <td className="p-3">Yes &mdash; Operational Policy 23-02-01 (asbestos)</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Quebec</td>
                  <td className="p-3">CNESST</td>
                  <td className="p-3">Yes &mdash; Loi sur les maladies professionnelles</td>
                </tr>
                <tr>
                  <td className="p-3 font-medium text-slate-900">Atlantic provinces</td>
                  <td className="p-3">WorkSafeNB / WCB NS / WCB PEI / WorkplaceNL</td>
                  <td className="p-3">Yes &mdash; each board&rsquo;s occupational disease schedule</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-slate-600 mt-3">
            Coverage rules and exact policy wording change over time. See{" "}
            <Link href="/compensation" className="underline">
              our compensation page
            </Link>{" "}
            for direct links to each board.
          </p>
        </div>
      </section>

      {/* Key Statistics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              { number: "125 million", label: "People worldwide exposed to asbestos at work", icon: Users },
              { number: "20%", label: "Of exposed workers develop asbestos-related disease", icon: TrendingUp },
              { number: "1.3 million", label: "Construction workers currently at risk in the US", icon: Building },
              { number: "10-40 years", label: "Latency period before symptoms appear", icon: Clock },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-orange-600" />
                    <div className="text-3xl font-bold text-orange-900 mb-2">{stat.number}</div>
                    <p className="text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* The Hidden Truth */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">The Hidden Truth About Asbestosis</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Asbestosis is a chronic lung disease caused by inhaling asbestos fibers. Prolonged exposure to these
              fibers can cause lung tissue scarring and shortness of breath. Think of it as your lungs slowly turning
              into scar tissue, making every breath a struggle.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/asbestosis-lung-scarring.jpg"
                alt="Asbestos fibers causing lung scarring"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="space-y-6">
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                  <div className="flex items-center mb-3">
                    <AlertCircle className="h-6 w-6 text-red-500 mr-3" />
                    <h3 className="text-lg font-semibold text-red-800">Progressive and Irreversible</h3>
                  </div>
                  <p className="text-red-700">
                    What makes asbestosis particularly devastating is its progressive nature. Once the damage to your
                    lungs occurs, it is not reversible. The scarring continues to worsen over time, even after exposure
                    to asbestos has stopped.
                  </p>
                </div>
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <div className="flex items-center mb-3">
                    <Clock className="h-6 w-6 text-blue-500 mr-3" />
                    <h3 className="text-lg font-semibold text-blue-800">Decades-Long Latency</h3>
                  </div>
                  <p className="text-blue-700">
                    Workers who breathed in asbestos fibers decades ago are only now experiencing the consequences of
                    that exposure. Symptoms typically don't appear until 10-40 years after initial exposure.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* The Science Behind the Damage */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">The Science Behind the Damage</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding how asbestos fibers cause irreversible lung damage helps explain why this disease is so
              devastating
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-red-600">1</span>
                  </div>
                  <CardTitle className="text-xl text-gray-900">Fiber Inhalation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    When asbestos fibers are inhaled, they become lodged within your alveoli — the tiny sacs inside your
                    lungs where oxygen is exchanged for carbon dioxide in your blood.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-orange-600">2</span>
                  </div>
                  <CardTitle className="text-xl text-gray-900">Chronic Irritation</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    The sharp, straight microscopic fibers irritate and scar lung tissue. Their shape makes it difficult
                    for the body to dislodge and expel them, causing ongoing inflammation.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-gray-600">3</span>
                  </div>
                  <CardTitle className="text-xl text-gray-900">Progressive Scarring</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    This scarring process, known as fibrosis, progressively reduces your lung capacity and makes
                    breathing increasingly difficult. The lungs become stiff and less efficient.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Understanding Asbestos */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Understanding Asbestos: The Root Cause
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Asbestos is a group of six natural mineral fibers known for their strength and fire-resistant properties
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900">What Exactly is Asbestos?</h3>
              <p className="text-gray-600 mb-6">
                Because of their unique qualities, the manufacturing and building industries used asbestos extensively
                throughout the 20th century. Asbestos fibers may be white, blue, brown, gray or green, with white
                asbestos fibers (chrysotile) being the most widely used worldwide.
              </p>
              <div className="space-y-4">
                <h4 className="text-lg font-semibold text-gray-900">Common Industrial Uses:</h4>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Strengthen cement and plastics",
                    "Provide insulation",
                    "Fireproof buildings and vehicles",
                    "Absorb sound",
                    "Create friction products",
                    "Brake linings and clutch facings",
                  ].map((use, index) => (
                    <div key={index} className="flex items-center">
                      <CheckCircle className="h-4 w-4 text-green-500 mr-2 flex-shrink-0" />
                      <span className="text-gray-700 text-sm">{use}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/asbestos-mineral-fibers.jpg"
                alt="Asbestos mineral fibers under microscope"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          <motion.div
            className="mt-16 bg-yellow-50 border-l-4 border-yellow-500 p-8 rounded-r-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Clock className="h-6 w-6 text-yellow-600 mr-3" />
              <h3 className="text-xl font-bold text-yellow-800">The Timeline of Exposure</h3>
            </div>
            <p className="text-yellow-700">
              Most people with asbestosis acquired it on the job before the federal government began regulating the use
              of asbestos and asbestos products in the 1970s. However, the effects of long-term exposure to asbestos
              typically don't show up until 10-40 years after initial exposure. This incredibly long latency period
              means that people exposed in the 1970s and 1980s are only now developing symptoms.
            </p>
          </motion.div>
        </div>
      </section>

      {/* High-Risk Occupations */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Who's at Risk? Understanding Occupational Exposure
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The risk of asbestosis is generally related to the amount and duration of exposure to asbestos. Certain
              occupations faced particularly high exposure levels.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: "Construction & Building Trades",
                icon: Building,
                jobs: [
                  "Insulators and pipefitters",
                  "Carpenters and electricians",
                  "Roofers and drywall workers",
                  "Demolition crews",
                ],
                color: "blue",
              },
              {
                title: "Industrial Workers",
                icon: Wrench,
                jobs: [
                  "Shipyard workers",
                  "Boilermakers and furnace workers",
                  "Factory workers",
                  "Auto brake mechanics",
                ],
                color: "green",
              },
              {
                title: "Military Personnel",
                icon: Shield,
                jobs: [
                  "Navy personnel (ships)",
                  "Veterans in shipyards",
                  "Military construction workers",
                  "Equipment maintenance",
                ],
                color: "red",
              },
              {
                title: "Other High-Risk Jobs",
                icon: HardHat,
                jobs: [
                  "Mining and milling workers",
                  "Maintenance workers",
                  "Firefighters and first responders",
                  "Power plant workers",
                ],
                color: "orange",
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
                  <CardHeader className="text-center">
                    <category.icon className={`h-12 w-12 mx-auto mb-4 text-${category.color}-600`} />
                    <CardTitle className="text-lg text-gray-900">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2">
                      {category.jobs.map((job, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <div
                            className={`w-2 h-2 bg-${category.color}-500 rounded-full mr-3 mt-2 flex-shrink-0`}
                          ></div>
                          {job}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 bg-red-50 border border-red-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-xl font-bold text-red-800">Secondary Exposure: The Family Connection</h3>
            </div>
            <p className="text-red-700">
              One of the most heartbreaking aspects of asbestos exposure is secondary exposure. Secondhand exposure is
              possible for household members of exposed workers, as asbestos fibers may be carried home on clothing.
              Workers unknowingly brought these deadly fibers home on their clothes, skin, and hair, exposing their
              families to the same risks.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Recognizing Warning Signs */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Recognizing the Warning Signs</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The first symptom of asbestosis is having trouble breathing, especially when you're working hard or
              exercising. In most patients, symptoms develop within 20 to 30 years after asbestos exposure.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <Badge className="bg-yellow-100 text-yellow-800 mr-3">Early Stage</Badge>
                    <CardTitle className="text-xl text-gray-900">Early Symptoms</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">
                    Many of these symptoms are also present with other lung conditions, which can complicate diagnosis.
                  </p>
                  <div className="space-y-4">
                    {[
                      "Persistent dry cough",
                      "Shortness of breath, especially during physical activity",
                      "Chest pain and tightness",
                      "Unexplained fatigue",
                      "Crackling sound when inhaling",
                    ].map((symptom, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-3 h-3 bg-yellow-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{symptom}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card className="h-full">
                <CardHeader>
                  <div className="flex items-center mb-4">
                    <Badge variant="destructive" className="mr-3">
                      Advanced Stage
                    </Badge>
                    <CardTitle className="text-xl text-gray-900">Progressive Symptoms</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-6">As the disease advances, symptoms become more severe:</p>
                  <div className="space-y-4">
                    {[
                      "Clubbing of fingers and toes (fingertips spread out and become rounder)",
                      "Severe shortness of breath even at rest",
                      "Unexplained weight loss",
                      "Difficulty swallowing",
                      "Swelling in the face or neck",
                    ].map((symptom, index) => (
                      <div key={index} className="flex items-center">
                        <div className="w-3 h-3 bg-red-500 rounded-full mr-3"></div>
                        <span className="text-gray-700">{symptom}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          <motion.div
            className="mt-12 bg-blue-50 border-l-4 border-blue-500 p-8 rounded-r-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Stethoscope className="h-6 w-6 text-blue-600 mr-3" />
              <h3 className="text-xl font-bold text-blue-800">The Importance of Early Detection</h3>
            </div>
            <p className="text-blue-700 mb-4">
              Because symptoms often mimic other respiratory conditions, it's crucial to inform your doctor about any
              past asbestos exposure. Be prepared to provide:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Your complete work history",
                "The nature of work performed",
                "Products you were in contact with",
                "Whether you wore protective equipment",
                "Duration and intensity of exposure",
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-blue-600 mr-2" />
                  <span className="text-blue-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Getting Diagnosed */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Getting Diagnosed: What to Expect</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Asbestosis is usually diagnosed by a careful medical history, exposure history and chest X-ray or CT scan
              that shows scarring of the lung tissues.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                step: "1",
                title: "Physical Examination",
                description:
                  "Your doctor will listen to your lungs with a stethoscope, checking for crackling sounds characteristic of asbestosis",
                icon: Stethoscope,
              },
              {
                step: "2",
                title: "Chest X-ray",
                description: "Creates images showing lung scarring and pleural plaques",
                icon: Activity,
              },
              {
                step: "3",
                title: "CT Scan",
                description: "Provides detailed cross-sectional images to detect early-stage scarring",
                icon: Activity,
              },
              {
                step: "4",
                title: "Pulmonary Function Tests",
                description:
                  "Measure lung capacity and breathing efficiency, including forced vital capacity (FVC) and forced expiratory volume (FEV1)",
                icon: Lungs,
              },
              {
                step: "5",
                title: "Arterial Blood Gas Analysis",
                description: "Checks oxygen and carbon dioxide levels in your blood",
                icon: Heart,
              },
              {
                step: "6",
                title: "Exposure History Review",
                description: "Detailed review of work history and potential asbestos exposure sources",
                icon: FileText,
              },
            ].map((test, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                      <test.icon className="h-8 w-8 text-blue-600" />
                    </div>
                    <div className="flex items-center justify-center mb-2">
                      <Badge className="bg-blue-100 text-blue-800 mr-2">Step {test.step}</Badge>
                    </div>
                    <CardTitle className="text-lg text-gray-900">{test.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{test.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="mt-16 bg-green-50 border border-green-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-green-800 mb-4">Understanding Your Diagnosis</h3>
            <p className="text-green-700 mb-4">The severity of asbestosis depends on several factors:</p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-green-800 mb-2">Exposure Factors:</h4>
                <ul className="space-y-1 text-green-700">
                  <li>• Duration and intensity of asbestos exposure</li>
                  <li>• Time since exposure began</li>
                  <li>• Type of asbestos fibers encountered</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-800 mb-2">Health Factors:</h4>
                <ul className="space-y-1 text-green-700">
                  <li>• Overall lung function</li>
                  <li>• Presence of complications</li>
                  <li>• Individual health status</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Treatment Options */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Treatment Options: Managing Life with Asbestosis
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              While there's no cure for asbestosis, various treatments can help manage symptoms and improve quality of
              life. Treatment focuses on slowing progression and preventing complications.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg mb-8">
                <div className="flex items-center mb-3">
                  <XCircle className="h-6 w-6 text-red-500 mr-3" />
                  <h3 className="text-lg font-semibold text-red-800">The Reality of Treatment</h3>
                </div>
                <p className="text-red-700">
                  There's no treatment to reverse the effects of asbestos on the alveoli. However, the asbestosis
                  treatment market has grown significantly as a result of developments in medical technology, greatly
                  enhancing patient outcomes.
                </p>
              </div>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Treatment Market Growth</span>
                    <span className="text-sm text-gray-600">$1.2B → $2.4B by 2032</span>
                  </div>
                  <Progress value={75} className="h-3" />
                  <p className="text-xs text-gray-500 mt-1">8.0% CAGR growth rate</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/asbestosis-treatment-facility.jpg"
                alt="Asbestosis treatment facility"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Oxygen Therapy",
                description:
                  "Oxygen may be prescribed to help you get more air into your lungs. Particularly important for patients with hypoxemia (low blood oxygen levels).",
                icon: Heart,
                color: "blue",
              },
              {
                title: "Medications",
                description:
                  "Bronchodilators to open airways, mucolytics to thin mucus, pain relievers, and sometimes corticosteroids to reduce inflammation.",
                icon: Activity,
                color: "green",
              },
              {
                title: "Pulmonary Rehabilitation",
                description:
                  "Educational and exercise components including breathing techniques, physical activity habits, and education to improve overall health.",
                icon: Lungs,
                color: "purple",
              },
              {
                title: "Novel Drug Therapies",
                description:
                  "Emerging treatments targeting specific fibrotic processes and advanced respiratory support technologies.",
                icon: TrendingUp,
                color: "orange",
              },
              {
                title: "Surgical Options",
                description:
                  "For severe cases: thoracentesis to drain fluid, pleurodesis to prevent buildup, and lung transplant as a last resort.",
                icon: Stethoscope,
                color: "red",
              },
              {
                title: "Lifestyle Management",
                description:
                  "Smoking cessation, avoiding further exposure, staying healthy with vaccinations and proper nutrition.",
                icon: Shield,
                color: "teal",
              },
            ].map((treatment, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="h-full hover:shadow-lg transition-shadow">
                  <CardHeader className="text-center">
                    <treatment.icon className={`h-12 w-12 mx-auto mb-4 text-${treatment.color}-600`} />
                    <CardTitle className="text-lg text-gray-900">{treatment.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-600 text-sm">{treatment.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Financial Assistance */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Financial Assistance and Legal Options
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              If you've been diagnosed with asbestosis due to workplace exposure, substantial financial assistance is
              available. Companies that exposed workers knew about the dangers but often hid this information.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                title: "VA Benefits",
                amount: "$175 - $3,831/month",
                description: "Tax-free monthly compensation for veterans",
                icon: Shield,
                color: "blue",
              },
              {
                title: "Workers' Compensation",
                amount: "Medical + Wages",
                description: "Coverage for medical expenses and lost wages",
                icon: Users,
                color: "green",
              },
              {
                title: "Asbestos Trust Funds",
                amount: "$30+ Billion Available",
                description: "Compensation from bankrupt asbestos companies",
                icon: DollarSign,
                color: "yellow",
              },
              {
                title: "Legal Claims",
                amount: "Hundreds of Thousands",
                description: "Personal injury lawsuits against manufacturers",
                icon: FileText,
                color: "red",
              },
            ].map((option, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <option.icon className={`h-12 w-12 mx-auto mb-4 text-${option.color}-600`} />
                    <CardTitle className="text-lg text-gray-900">{option.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className={`text-2xl font-bold text-${option.color}-600 mb-2`}>{option.amount}</div>
                    <p className="text-gray-600 text-sm">{option.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-blue-50 border border-blue-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-blue-800 mb-6">VA Benefits for Veterans</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-blue-800 mb-4">Disability Ratings for Asbestosis:</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700">0% - 30% Rating</span>
                    <span className="text-blue-600 font-semibold">$175 - $524/month</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700">40% - 60% Rating</span>
                    <span className="text-blue-600 font-semibold">$755 - $1,361/month</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700">70% - 100% Rating</span>
                    <span className="text-blue-600 font-semibold">$1,716 - $3,831/month</span>
                  </div>
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-blue-800 mb-4">Additional VA Benefits:</h4>
                <ul className="space-y-2 text-blue-700">
                  <li>• Free or low-cost medical care at VA facilities</li>
                  <li>• Travel reimbursement for treatment</li>
                  <li>• Aid and Attendance benefits for severe cases</li>
                  <li>• Dependency and Indemnity Compensation for families</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Global Impact */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">The Global Impact and Future Outlook</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Globally, asbestos exposure remains a critical public health issue affecting millions worldwide
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              { number: "125 million", label: "People worldwide still exposed to asbestos at work", icon: Users },
              { number: "90,000", label: "People die annually from asbestos-related diseases", icon: TrendingUp },
              { number: "USD 2.4B", label: "Projected treatment market size by 2032", icon: DollarSign },
            ].map((stat, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-red-600" />
                    <div className="text-3xl font-bold text-red-900 mb-2">{stat.number}</div>
                    <p className="text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          <motion.div
            className="bg-green-50 border-l-4 border-green-500 p-8 rounded-r-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Shield className="h-6 w-6 text-green-600 mr-3" />
              <h3 className="text-xl font-bold text-green-800">Prevention Remains Key</h3>
            </div>
            <p className="text-green-700 mb-4">
              While treatment options continue to improve, prevention is still the best approach:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                "Strict workplace safety regulations",
                "Proper asbestos abatement procedures",
                "Personal protective equipment for at-risk workers",
                "Regular health monitoring for exposed individuals",
              ].map((item, index) => (
                <div key={index} className="flex items-center">
                  <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                  <span className="text-green-700 text-sm">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Taking Action */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Taking Action: Your Next Steps</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Whether you've been exposed, diagnosed, or are supporting a loved one, here are your next steps
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "If You've Been Exposed",
                icon: Stethoscope,
                color: "blue",
                steps: [
                  "See a pulmonologist experienced with asbestos-related diseases",
                  "Document everything: work history, medical records, exposure details",
                  "Get regular monitoring - early detection improves outcomes",
                  "Know your rights - explore all available benefits and compensation",
                ],
              },
              {
                title: "For Current Workers",
                icon: HardHat,
                color: "orange",
                steps: [
                  "Follow all safety protocols strictly",
                  "Use provided protective equipment",
                  "Report unsafe conditions immediately",
                  "Get regular health screenings",
                ],
              },
              {
                title: "Supporting Loved Ones",
                icon: Heart,
                color: "red",
                steps: [
                  "Learn about the disease",
                  "Help them navigate treatment options",
                  "Assist with benefit applications",
                  "Provide emotional support",
                ],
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
                  <CardHeader className="text-center">
                    <category.icon className={`h-12 w-12 mx-auto mb-4 text-${category.color}-600`} />
                    <CardTitle className="text-lg text-gray-900">{category.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {category.steps.map((step, idx) => (
                        <li key={idx} className="flex items-start text-sm text-gray-600">
                          <div
                            className={`w-2 h-2 bg-${category.color}-500 rounded-full mr-3 mt-2 flex-shrink-0`}
                          ></div>
                          {step}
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

      {/* Hope Despite Diagnosis */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Hope Despite the Diagnosis</h2>
              <div className="space-y-4 text-gray-700">
                <p>
                  While asbestosis is a serious, progressive disease without a cure, it's not a death sentence. Many
                  people live for years with proper management and support.
                </p>
                <p>
                  The life expectancy of an asbestosis patient is about 10 years after diagnosis on average, but this
                  varies greatly based on several factors.
                </p>
              </div>
              <div className="mt-8 space-y-4">
                <h3 className="text-xl font-semibold text-gray-900">Factors Affecting Prognosis:</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    "Disease severity at diagnosis",
                    "Overall health status",
                    "Access to quality medical care",
                    "Adherence to treatment plans",
                  ].map((factor, index) => (
                    <div key={index} className="flex items-center">
                      <Star className="h-4 w-4 text-yellow-500 mr-2" />
                      <span className="text-gray-700 text-sm">{factor}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/hope-and-medical-research.jpg"
                alt="Hope and medical research"
                width={600}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Conditions */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              Learn More About Asbestos-Related Conditions
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding all asbestos-related diseases can help you recognize symptoms and seek appropriate care
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Mesothelioma",
                description: "A rare and aggressive cancer affecting the lining of lungs, abdomen, or heart",
                severity: "Critical",
                link: "/mesothelioma",
              },
              {
                title: "Lung Cancer",
                description: "Asbestos exposure significantly increases lung cancer risk, especially with smoking",
                severity: "Critical",
                link: "/lung-cancer",
              },
              {
                title: "Pleural Disease",
                description: "Non-cancerous conditions affecting the pleura including plaques and thickening",
                severity: "Moderate",
                link: "/health-risks",
              },
            ].map((condition, index) => (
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
                    <div className="flex justify-between items-start mb-2">
                      <CardTitle className="text-xl text-gray-900">{condition.title}</CardTitle>
                      <Badge variant={condition.severity === "Critical" ? "destructive" : "secondary"}>
                        {condition.severity}
                      </Badge>
                    </div>
                    <p className="text-gray-600">{condition.description}</p>
                  </CardHeader>
                  <CardContent>
                    <Button asChild className="w-full bg-white text-blue-600 border border-blue-600 hover:bg-blue-50">
                      <Link href={condition.link}>Learn More</Link>
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-r from-orange-900 to-orange-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Knowledge is Power - Take Action Today</h2>
            <p className="text-xl mb-8 text-orange-100 max-w-3xl mx-auto">
              Understanding asbestosis and its connection to asbestos exposure is the first step in taking control of
              your health and securing the support you deserve. Don't let asbestosis define your life.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8 py-4 text-lg"
              >
                <Link href="/check-eligibility">
                  <ArrowRight className="mr-2 h-5 w-5" />
                  See if you may qualify
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                className="bg-white text-orange-900 hover:bg-gray-100 border-2 border-white px-8 py-4 text-lg font-semibold"
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Free initial consultation
                </Link>
              </Button>
            </div>
            <p className="text-sm text-orange-200 mt-6">
              Lawyers in our network typically offer a free initial consultation. Confirm fees directly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
