"use client"

import { motion } from "framer-motion"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  FileText,
  Heart,
  Phone,
  Shield,
  Stethoscope,
  TrendingUp,
  Users,
  Activity,
  Mic,
  ThumbsUpIcon as Throat,
  Target,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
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

export default function LaryngealCancerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name: "Laryngeal Cancer",
    alternateName: ["Voice Box Cancer", "Throat Cancer", "Asbestos-Related Laryngeal Cancer"],
    description:
      "Laryngeal cancer caused by asbestos exposure, affecting the voice box and increasing cancer risk by approximately 40% in exposed individuals",
    code: {
      "@type": "MedicalCode",
      code: "C32",
      codingSystem: "ICD-10",
    },
    cause: [
      {
        "@type": "MedicalCause",
        name: "Asbestos Exposure",
      },
      {
        "@type": "MedicalCause",
        name: "Tobacco Smoking",
      },
      {
        "@type": "MedicalCause",
        name: "Alcohol Consumption",
      },
    ],
    riskFactor: [
      "Occupational asbestos exposure",
      "Construction work exposure",
      "Shipyard work exposure",
      "Manufacturing exposure",
      "Secondary asbestos exposure",
      "Smoking tobacco",
      "Heavy alcohol consumption",
    ],
    symptom: [
      "Persistent hoarseness",
      "Voice changes",
      "Sore throat that doesn't improve",
      "Difficulty swallowing",
      "Persistent cough",
      "Breathing difficulties",
      "Ear pain",
    ],
    bodyLocation: {
      "@type": "BodySystem",
      name: "Larynx",
    },
    stage: [
      "Stage 0 - In situ",
      "Stage 1 - Localized",
      "Stage 2 - Local spread",
      "Stage 3 - Regional spread",
      "Stage 4 - Distant spread",
    ],
    treatment: [
      "Surgery",
      "Radiation therapy",
      "Chemotherapy",
      "Targeted therapy",
      "Speech therapy",
      "Voice rehabilitation",
    ],
    possibleTreatment: [
      {
        "@type": "MedicalTherapy",
        name: "Partial Laryngectomy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Total Laryngectomy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Radiation Therapy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Chemoradiation",
      },
    ],
    epidemiology: {
      "@type": "MedicalCondition",
      name: "Laryngeal Cancer Epidemiology",
      description:
        "13,020 new cases expected in 2025 in the US, with 5-year survival rate of 79.3% for localized disease",
    },
    associatedAnatomy: {
      "@type": "AnatomicalStructure",
      name: "Larynx",
      alternateName: "Voice Box",
    },
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Laryngeal Cancer and Asbestos Exposure - Symptoms, Treatment & Legal Support</title>
        <meta
          name="description"
          content="Discover how asbestos exposure causes laryngeal cancer, learn about symptoms, treatment options, and legal compensation available for victims."
        />
        <meta
          name="keywords"
          content="laryngeal cancer, asbestos exposure, laryngeal cancer causes, asbestos laryngeal cancer, throat cancer, voice box cancer, laryngeal cancer symptoms, laryngeal cancer treatment, asbestos compensation, laryngeal cancer lawsuit, head neck cancer, asbestos diseases"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Hero Section */}
      <PageHero
        title="Laryngeal Cancer & Asbestos Exposure"
        subtitle="Understanding the connection between asbestos exposure and voice box cancer"
        backgroundImage="/images/laryngeal-cancer-hero.jpg"
        icon={<Throat className="h-8 w-8" />}
        iconText="40% increased risk from asbestos exposure"
        className="bg-gradient-to-br from-green-900 to-green-700"
      />

      {/* Critical Statistics */}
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
              { number: "13,020", label: "New cases expected in 2025", icon: TrendingUp },
              { number: "40%", label: "Increased risk from asbestos exposure", icon: AlertCircle },
              { number: "79.3%", label: "5-year survival rate (localized)", icon: Heart },
              { number: "5x", label: "Higher risk in men than women", icon: Users },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-green-600" />
                    <div className="text-3xl font-bold text-green-900 mb-2">{stat.number}</div>
                    <p className="text-gray-600">{stat.label}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <Alert className="mb-8 border-green-200 bg-green-50">
              <AlertCircle className="h-4 w-4 text-green-600" />
              <AlertTitle className="text-green-800">The Hidden Danger to Your Voice Box</AlertTitle>
              <AlertDescription className="text-green-700">
                Every year, approximately 13,020 people in the United States are diagnosed with laryngeal cancer.
                Scientific evidence reveals that asbestos exposure significantly increases the risk by approximately
                40%.
              </AlertDescription>
            </Alert>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                For decades, millions of workers unknowingly inhaled deadly asbestos fibers in shipyards, construction
                sites, manufacturing plants, and other industrial settings. These microscopic fibers, once lodged in the
                larynx, can trigger a cascade of cellular damage that eventually leads to cancer development—often
                decades after the initial exposure.
              </p>
              <p className="text-lg text-gray-600">
                This comprehensive guide will explore the scientifically-proven connection between asbestos exposure and
                laryngeal cancer, help you recognize the warning signs, understand treatment options, and learn about
                the legal and financial support available to those affected by this preventable disease.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Understanding Laryngeal Cancer */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Understanding Laryngeal Cancer</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Laryngeal cancer affects your larynx, part of your throat that helps you speak, breathe and swallow
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900">What is Laryngeal Cancer?</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  The larynx, commonly known as the voice box or Adam's apple, is above the trachea and below the
                  pharynx. It contains your vocal cords, which vibrate and make sound when air is directed against them.
                </p>
                <p>
                  Most laryngeal cancers form in squamous cells, the thin, flat cells lining the inside of the larynx.
                  Laryngeal cancer is a type of head and neck cancer that accounts for one-third of all head and neck
                  cancers.
                </p>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/images/larynx-anatomy.jpg"
                alt="Larynx anatomy showing voice box structure"
                width={500}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          {/* Anatomy of the Larynx */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                title: "Supraglottis (Upper Part)",
                percentage: "35%",
                description: "More than one in three laryngeal cancers start here",
                color: "bg-red-500",
              },
              {
                title: "Glottis (Middle Part)",
                percentage: "60%",
                description: "More than half of laryngeal cancers start here, where your vocal cords are located",
                color: "bg-orange-500",
              },
              {
                title: "Subglottis (Lower Part)",
                percentage: "5%",
                description: "About 5% of laryngeal cancers start in this lower section",
                color: "bg-yellow-500",
              },
            ].map((part, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-900">{part.title}</CardTitle>
                    <div className="text-3xl font-bold text-green-600">{part.percentage}</div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <Progress value={Number.parseInt(part.percentage)} className="h-3" />
                    </div>
                    <p className="text-gray-600 text-sm">{part.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>

          {/* Current Statistics */}
          <motion.div
            className="bg-white rounded-lg p-8 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Current Statistics and Survival Rates</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Incidence and Demographics</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      In 2025, it is estimated that there will be 13,020 new cases of laryngeal cancer and an estimated
                      3,910 people will die of this disease
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Most people diagnosed with laryngeal cancer are 55 or older; the average age of people diagnosed
                      is about 66
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Men are about five times more likely to develop this cancer, possibly because smoking and heavy
                      alcohol consumption happen more among this group
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Laryngeal cancer represents 0.6% of all new cancer cases in the U.S.</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Survival Rates</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Localized Laryngeal Cancer (5-year survival)</span>
                      <span className="text-sm text-gray-600">79.3%</span>
                    </div>
                    <Progress value={79.3} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Stage 1 Glottic Cancer</span>
                      <span className="text-sm text-gray-600">84%</span>
                    </div>
                    <Progress value={84} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Local Stage Diagnosis Rate</span>
                      <span className="text-sm text-gray-600">48.9%</span>
                    </div>
                    <Progress value={48.9} className="h-2" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Early-stage laryngeal cancer is usually highly curable with surgical or radiation monotherapy, often
                  preserving the larynx.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Scientific Connection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              The Scientific Connection: How Asbestos Causes Laryngeal Cancer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Extensive research confirms that asbestos exposure increases laryngeal cancer risk by approximately 40%
            </p>
          </motion.div>

          {/* Established Medical Evidence */}
          <motion.div
            className="bg-green-50 rounded-lg p-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-green-900">Established Medical Evidence</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-green-800">Key Research Findings</h4>
                <ul className="space-y-3 text-green-700">
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      A 2006 report sponsored by the National Institutes of Health confirmed the connection between
                      asbestos and laryngeal cancer
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Research shows asbestos exposure increases the risk of laryngeal cancer around 40%, with highly
                      exposed workers having more than double the chance
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      A significant 2016 meta-analysis revealed significantly increased SMR for laryngeal cancer (SMR =
                      1.69, 95% CI = 1.45-1.97) when subjects were exposed to asbestos
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-green-800">International Recognition</h4>
                <ul className="space-y-3 text-green-700">
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      EPA officials in March 2024 announced "a ban of ongoing uses of chrysotile asbestos to protect
                      people from lung cancer, mesothelioma, ovarian cancer, laryngeal cancer"
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      A comprehensive analysis published in March 2024 reported that asbestos fibers "have local
                      carcinogenic effects on target organs (lungs, larynx, ovaries)"
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Researchers discovered in 2021 that 50% of workers with a history of occupational asbestos
                      exposure had asbestos fibers near their tumor sites
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>

          {/* Biological Mechanism */}
          <motion.div
            className="grid lg:grid-cols-2 gap-12 items-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">How Asbestos Damages the Larynx</h3>
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">1. Fiber Inhalation</h4>
                  <p className="text-blue-700">
                    When asbestos fibers are inhaled, they can become lodged in the laryngeal tissue, causing chronic
                    irritation and inflammation.
                  </p>
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">2. Cellular Damage</h4>
                  <p className="text-orange-700">
                    The sharp, durable fibers cause ongoing cellular damage and DNA mutations in laryngeal tissue over
                    decades.
                  </p>
                </div>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-red-800 mb-2">3. Cancer Development</h4>
                  <p className="text-red-700">
                    Eventually, this chronic damage leads to malignant tumor formation in the voice box, often 20-40
                    years after initial exposure.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/images/asbestos-larynx-damage.jpg"
                alt="How asbestos fibers damage the larynx"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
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
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">High-Risk Occupations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Certain occupations faced particularly high levels of asbestos exposure, significantly increasing
              laryngeal cancer risk
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Construction Workers",
                riskLevel: "Very High",
                description:
                  "Exposed to asbestos in insulation, roofing materials, floor tiles, and building materials",
                examples: [
                  "Insulators and pipefitters",
                  "Roofers and drywall workers",
                  "Carpenters and electricians",
                  "Demolition crews",
                ],
                color: "red",
              },
              {
                title: "Shipyard Workers",
                riskLevel: "Extremely High",
                description: "Ships contained extensive asbestos insulation in boiler rooms, engine rooms, and pipes",
                examples: ["Boilermakers", "Pipe fitters", "Welders", "Ship maintenance workers"],
                color: "red",
              },
              {
                title: "Manufacturing Workers",
                riskLevel: "High",
                description: "Worked with asbestos-containing products in various manufacturing processes",
                examples: ["Brake mechanics", "Gasket manufacturers", "Textile workers", "Chemical plant workers"],
                color: "orange",
              },
              {
                title: "Power Plant Workers",
                riskLevel: "High",
                description: "Exposed to asbestos in turbines, boilers, and electrical equipment insulation",
                examples: ["Turbine operators", "Maintenance technicians", "Electricians", "Boiler operators"],
                color: "orange",
              },
              {
                title: "Military Personnel",
                riskLevel: "High",
                description: "Veterans exposed in ships, barracks, and military equipment",
                examples: ["Navy personnel", "Coast Guard members", "Army engineers", "Air Force mechanics"],
                color: "orange",
              },
              {
                title: "Railroad Workers",
                riskLevel: "Moderate",
                description: "Exposed to asbestos in locomotive insulation and brake systems",
                examples: ["Locomotive engineers", "Brake mechanics", "Car repairmen", "Track maintenance"],
                color: "yellow",
              },
            ].map((occupation, index) => (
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
                      <CardTitle className="text-lg text-gray-900">{occupation.title}</CardTitle>
                      <span
                        className={`px-2 py-1 text-xs font-semibold rounded ${
                          occupation.color === "red"
                            ? "bg-red-100 text-red-800"
                            : occupation.color === "orange"
                              ? "bg-orange-100 text-orange-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {occupation.riskLevel}
                      </span>
                    </div>
                    <CardDescription className="text-sm">{occupation.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-gray-800 mb-2">Common Job Titles:</h4>
                    <ul className="space-y-1">
                      {occupation.examples.map((example, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div
                            className={`w-2 h-2 rounded-full mr-3 ${
                              occupation.color === "red"
                                ? "bg-red-500"
                                : occupation.color === "orange"
                                  ? "bg-orange-500"
                                  : "bg-yellow-500"
                            }`}
                          ></div>
                          {example}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Secondary Exposure */}
          <motion.div
            className="mt-16 bg-red-50 border border-red-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Heart className="h-6 w-6 text-red-600 mr-3" />
              <h3 className="text-xl font-bold text-red-800">Secondary Exposure: The Family Connection</h3>
            </div>
            <p className="text-red-700 mb-4">
              Family members of asbestos workers also face increased laryngeal cancer risk through secondary exposure.
              Workers unknowingly brought deadly asbestos fibers home on their clothing, skin, and hair, exposing their
              loved ones to the same health risks.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold text-red-800 mb-2">At-Risk Family Members:</h4>
                <ul className="space-y-1 text-red-700">
                  <li>• Spouses who handled work clothes</li>
                  <li>• Children who hugged parents after work</li>
                  <li>• Family members in shared living spaces</li>
                  <li>• Anyone exposed to contaminated vehicles</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-800 mb-2">Common Exposure Scenarios:</h4>
                <ul className="space-y-1 text-red-700">
                  <li>• Washing asbestos-contaminated work clothes</li>
                  <li>• Living near asbestos worksites</li>
                  <li>• Sharing vehicles with exposed workers</li>
                  <li>• Home renovation with asbestos materials</li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Symptoms and Diagnosis */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Recognizing Laryngeal Cancer Symptoms</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Early detection significantly improves treatment outcomes and survival rates
            </p>
          </motion.div>

          <Tabs defaultValue="symptoms" className="max-w-6xl mx-auto">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="symptoms">Symptoms</TabsTrigger>
              <TabsTrigger value="diagnosis">Diagnosis</TabsTrigger>
              <TabsTrigger value="staging">Staging</TabsTrigger>
            </TabsList>

            <TabsContent value="symptoms" className="mt-8">
              <div className="grid lg:grid-cols-2 gap-12">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Common Warning Signs</h3>
                  <div className="space-y-6">
                    {[
                      {
                        symptom: "Persistent Hoarseness",
                        description:
                          "Voice changes that last more than two weeks, especially hoarseness or a raspy voice",
                        severity: "Early Sign",
                        color: "yellow",
                      },
                      {
                        symptom: "Chronic Sore Throat",
                        description: "Throat pain that doesn't improve with treatment or persists for weeks",
                        severity: "Common",
                        color: "orange",
                      },
                      {
                        symptom: "Difficulty Swallowing",
                        description: "Pain or difficulty when swallowing food or liquids (dysphagia)",
                        severity: "Progressive",
                        color: "red",
                      },
                      {
                        symptom: "Persistent Cough",
                        description: "Chronic cough that may produce blood or doesn't respond to treatment",
                        severity: "Concerning",
                        color: "red",
                      },
                      {
                        symptom: "Breathing Difficulties",
                        description: "Shortness of breath or noisy breathing (stridor)",
                        severity: "Advanced",
                        color: "red",
                      },
                      {
                        symptom: "Ear Pain",
                        description: "Persistent ear pain, especially on one side",
                        severity: "Referred Pain",
                        color: "orange",
                      },
                    ].map((item, index) => (
                      <div
                        key={index}
                        className={`border-l-4 p-4 rounded-r-lg ${
                          item.color === "yellow"
                            ? "border-yellow-500 bg-yellow-50"
                            : item.color === "orange"
                              ? "border-orange-500 bg-orange-50"
                              : "border-red-500 bg-red-50"
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <h4
                            className={`font-semibold ${
                              item.color === "yellow"
                                ? "text-yellow-800"
                                : item.color === "orange"
                                  ? "text-orange-800"
                                  : "text-red-800"
                            }`}
                          >
                            {item.symptom}
                          </h4>
                          <span
                            className={`px-2 py-1 text-xs font-semibold rounded ${
                              item.color === "yellow"
                                ? "bg-yellow-200 text-yellow-800"
                                : item.color === "orange"
                                  ? "bg-orange-200 text-orange-800"
                                  : "bg-red-200 text-red-800"
                            }`}
                          >
                            {item.severity}
                          </span>
                        </div>
                        <p
                          className={`text-sm ${
                            item.color === "yellow"
                              ? "text-yellow-700"
                              : item.color === "orange"
                                ? "text-orange-700"
                                : "text-red-700"
                          }`}
                        >
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <Image
                    src="/images/laryngeal-cancer-symptoms.jpg"
                    alt="Laryngeal cancer symptoms illustration"
                    width={500}
                    height={600}
                    className="rounded-lg shadow-lg"
                  />
                  <Alert className="mt-6 border-blue-200 bg-blue-50">
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">When to See a Doctor</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      If you have a history of asbestos exposure and experience any of these symptoms for more than two
                      weeks, see an ENT specialist immediately. Early detection significantly improves treatment
                      outcomes.
                    </AlertDescription>
                  </Alert>
                </motion.div>
              </div>
            </TabsContent>

            <TabsContent value="diagnosis" className="mt-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                  {
                    step: "1",
                    title: "Physical Examination",
                    description:
                      "ENT specialist examines your throat, neck, and lymph nodes for abnormalities or swelling",
                    icon: Stethoscope,
                  },
                  {
                    step: "2",
                    title: "Laryngoscopy",
                    description:
                      "Direct or indirect examination of the larynx using a flexible scope to visualize the voice box",
                    icon: Activity,
                  },
                  {
                    step: "3",
                    title: "Imaging Studies",
                    description: "CT scans, MRI, or PET scans to determine tumor size, location, and spread",
                    icon: Target,
                  },
                  {
                    step: "4",
                    title: "Biopsy",
                    description: "Tissue sample taken during laryngoscopy for definitive cancer diagnosis and staging",
                    icon: FileText,
                  },
                  {
                    step: "5",
                    title: "Additional Tests",
                    description: "Blood tests, chest X-rays, and other studies to assess overall health",
                    icon: Heart,
                  },
                  {
                    step: "6",
                    title: "Staging Workup",
                    description: "Comprehensive evaluation to determine cancer stage and treatment planning",
                    icon: CheckCircle,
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
                        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <test.icon className="h-8 w-8 text-green-600" />
                        </div>
                        <div className="flex items-center justify-center mb-2">
                          <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-semibold mr-2">
                            Step {test.step}
                          </span>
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
            </TabsContent>

            <TabsContent value="staging" className="mt-8">
              <div className="space-y-8">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h3 className="text-2xl font-bold mb-6 text-gray-900">Cancer Staging System</h3>
                  <p className="text-gray-600 mb-8">
                    Laryngeal cancer staging helps determine the extent of cancer spread and guides treatment decisions.
                    The TNM system evaluates tumor size (T), lymph node involvement (N), and metastasis (M).
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      stage: "Stage 0",
                      name: "Carcinoma in Situ",
                      survival: "95%+",
                      description: "Abnormal cells found only in the lining of the larynx",
                      color: "green",
                    },
                    {
                      stage: "Stage I",
                      name: "Early Stage",
                      survival: "84%",
                      description: "Cancer is only in one part of the larynx and vocal cords can move normally",
                      color: "green",
                    },
                    {
                      stage: "Stage II",
                      name: "Local Spread",
                      survival: "70%",
                      description: "Cancer has spread to nearby areas but hasn't spread to lymph nodes",
                      color: "yellow",
                    },
                    {
                      stage: "Stage III",
                      name: "Regional Spread",
                      survival: "55%",
                      description: "Cancer has spread to lymph nodes or other parts of the larynx",
                      color: "orange",
                    },
                  ].map((stage, index) => (
                    <motion.div
                      key={index}
                      variants={fadeInUp}
                      initial="initial"
                      whileInView="animate"
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card className="h-full">
                        <CardHeader className="text-center">
                          <div
                            className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 ${
                              stage.color === "green"
                                ? "bg-green-100"
                                : stage.color === "yellow"
                                  ? "bg-yellow-100"
                                  : "bg-orange-100"
                            }`}
                          >
                            <span
                              className={`text-2xl font-bold ${
                                stage.color === "green"
                                  ? "text-green-600"
                                  : stage.color === "yellow"
                                    ? "text-yellow-600"
                                    : "text-orange-600"
                              }`}
                            >
                              {stage.stage.split(" ")[1]}
                            </span>
                          </div>
                          <CardTitle className="text-lg text-gray-900">{stage.stage}</CardTitle>
                          <CardDescription className="font-semibold">{stage.name}</CardDescription>
                        </CardHeader>
                        <CardContent className="text-center">
                          <div
                            className={`text-3xl font-bold mb-2 ${
                              stage.color === "green"
                                ? "text-green-600"
                                : stage.color === "yellow"
                                  ? "text-yellow-600"
                                  : "text-orange-600"
                            }`}
                          >
                            {stage.survival}
                          </div>
                          <p className="text-sm text-gray-500 mb-4">5-year survival rate</p>
                          <p className="text-sm text-gray-600">{stage.description}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>

                <motion.div
                  className="bg-blue-50 border border-blue-200 rounded-lg p-6"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h4 className="text-lg font-semibold text-blue-800 mb-4">Stage IV Laryngeal Cancer</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Stage IVA (Moderately Advanced)</h5>
                      <p className="text-blue-700 text-sm mb-2">
                        Cancer has spread through cartilage or to tissues/organs near the larynx
                      </p>
                      <p className="text-blue-600 font-semibold">5-year survival: ~45%</p>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Stage IVB & IVC (Advanced)</h5>
                      <p className="text-blue-700 text-sm mb-2">
                        Cancer has spread to distant lymph nodes or other parts of the body
                      </p>
                      <p className="text-blue-600 font-semibold">5-year survival: ~25-35%</p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Treatment Options */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Treatment Options</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Treatment depends on cancer stage, location, and patient factors. Early-stage cancers often preserve the
              voice box.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Surgery",
                description: "Surgical removal of cancerous tissue, ranging from partial to total laryngectomy",
                procedures: ["Endoscopic resection", "Partial laryngectomy", "Total laryngectomy", "Neck dissection"],
                icon: Target,
                color: "blue",
              },
              {
                title: "Radiation Therapy",
                description: "High-energy beams target cancer cells while preserving healthy tissue",
                procedures: [
                  "External beam radiation",
                  "Intensity-modulated radiation",
                  "Stereotactic radiation",
                  "Brachytherapy",
                ],
                icon: Activity,
                color: "green",
              },
              {
                title: "Chemotherapy",
                description: "Systemic treatment using drugs to destroy cancer cells throughout the body",
                procedures: [
                  "Induction chemotherapy",
                  "Concurrent chemoradiation",
                  "Adjuvant chemotherapy",
                  "Palliative chemotherapy",
                ],
                icon: Heart,
                color: "purple",
              },
              {
                title: "Targeted Therapy",
                description: "Drugs that target specific cancer cell features to block growth and spread",
                procedures: ["EGFR inhibitors", "Monoclonal antibodies", "Immunotherapy", "Precision medicine"],
                icon: Target,
                color: "orange",
              },
              {
                title: "Voice Rehabilitation",
                description: "Specialized therapy to restore communication after laryngeal cancer treatment",
                procedures: ["Speech therapy", "Voice prosthesis", "Electrolarynx training", "Esophageal speech"],
                icon: Mic,
                color: "teal",
              },
              {
                title: "Supportive Care",
                description: "Comprehensive care to manage symptoms and improve quality of life",
                procedures: ["Pain management", "Nutritional support", "Swallowing therapy", "Psychological support"],
                icon: Heart,
                color: "pink",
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
                    <CardDescription className="text-sm">{treatment.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <h4 className="font-semibold text-gray-800 mb-2">Treatment Options:</h4>
                    <ul className="space-y-1">
                      {treatment.procedures.map((procedure, idx) => (
                        <li key={idx} className="flex items-center text-sm text-gray-600">
                          <div className={`w-2 h-2 bg-${treatment.color}-500 rounded-full mr-3 flex-shrink-0`}></div>
                          {procedure}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Treatment by Stage */}
          <motion.div
            className="mt-16 bg-white rounded-lg p-8 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Treatment Approaches by Stage</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Early Stage (I-II)</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Primary Goal:</strong> Cure while preserving voice and swallowing function
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Options:</strong> Radiation therapy alone or endoscopic surgery
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Outcomes:</strong> 80-90% cure rates with voice preservation
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Advanced Stage (III-IV)</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Primary Goal:</strong> Cure with organ preservation when possible
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Options:</strong> Chemoradiation, surgery + radiation, or total laryngectomy
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Outcomes:</strong> 50-70% cure rates, voice rehabilitation often needed
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Legal and Financial Support */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Legal and Financial Support</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              If your laryngeal cancer was caused by asbestos exposure, significant financial assistance may be
              available
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              {
                title: "Asbestos Trust Funds",
                amount: "$30+ Billion Available",
                description: "Compensation from bankrupt asbestos companies",
                icon: Shield,
                color: "blue",
              },
              {
                title: "Workers' Compensation",
                amount: "Medical + Wages",
                description: "Coverage for workplace-related cancer",
                icon: Users,
                color: "green",
              },
              {
                title: "Legal Claims",
                amount: "Significant Awards",
                description: "Personal injury lawsuits against manufacturers",
                icon: FileText,
                color: "purple",
              },
              {
                title: "Veterans' Benefits",
                amount: "Special Programs",
                description: "Enhanced benefits for military exposure",
                icon: Shield,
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
            className="bg-green-50 border border-green-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-green-800 mb-6">Why Legal Action Matters</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-green-800 mb-4">Corporate Responsibility</h4>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Many companies knew about asbestos dangers but failed to warn workers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Internal documents show decades of cover-ups and suppressed research</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Workers were exposed without proper safety equipment or warnings</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-green-800 mb-4">Available Compensation</h4>
                <ul className="space-y-2 text-green-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Medical expenses and ongoing treatment costs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Lost wages and reduced earning capacity</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Pain and suffering compensation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Support for family members affected by secondary exposure</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-green-900 to-green-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Take Action Today</h2>
            <p className="text-xl mb-8 text-green-100 max-w-3xl mx-auto">
              If you've been diagnosed with laryngeal cancer and have a history of asbestos exposure, you may be
              may be eligible for compensation under provincial workers' compensation, asbestos trust funds, or civil claims. Provincial deadlines apply — talk to a lawyer sooner rather than later.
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
                className="bg-white text-green-900 hover:bg-gray-100 border-2 border-white px-8 py-4 text-lg font-semibold"
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Free initial consultation
                </Link>
              </Button>
            </div>
            <p className="text-sm text-green-200 mt-6">
              Lawyers in our network typically offer a free initial consultation. Confirm fees directly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
