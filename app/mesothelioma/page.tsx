"use client"

import { motion } from "framer-motion"
import {
  AlertCircle,
  ArrowRight,
  CheckCircle,
  Clock,
  FileText,
  Heart,
  Phone,
  Shield,
  Stethoscope,
  TrendingUp,
  Users,
  Activity,
  TreesIcon as Lungs,
  Target,
  DollarSign,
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

export default function MesotheliomaPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name: "Mesothelioma",
    alternateName: ["Malignant Mesothelioma", "Asbestos Cancer"],
    description:
      "A rare and aggressive cancer caused almost exclusively by asbestos exposure, affecting the lining of the lungs, abdomen, or heart",
    code: {
      "@type": "MedicalCode",
      code: "C45",
      codingSystem: "ICD-10",
    },
    cause: [
      {
        "@type": "MedicalCause",
        name: "Asbestos Exposure",
      },
    ],
    riskFactor: [
      "Occupational asbestos exposure",
      "Environmental asbestos exposure",
      "Secondary asbestos exposure",
      "Living near asbestos mines",
      "Military service exposure",
    ],
    symptom: [
      "Shortness of breath",
      "Chest pain",
      "Persistent cough",
      "Fatigue",
      "Weight loss",
      "Abdominal pain",
      "Abdominal swelling",
    ],
    bodyLocation: [
      {
        "@type": "BodySystem",
        name: "Pleura",
      },
      {
        "@type": "BodySystem",
        name: "Peritoneum",
      },
      {
        "@type": "BodySystem",
        name: "Pericardium",
      },
    ],
    stage: [
      "Stage 1 - Localized",
      "Stage 2 - Advanced localized",
      "Stage 3 - Regional spread",
      "Stage 4 - Distant metastasis",
    ],
    treatment: ["Surgery", "Chemotherapy", "Radiation therapy", "Immunotherapy", "Palliative care", "Clinical trials"],
    possibleTreatment: [
      {
        "@type": "MedicalTherapy",
        name: "Extrapleural Pneumonectomy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Pleurectomy with Decortication",
      },
      {
        "@type": "MedicalTherapy",
        name: "Chemotherapy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Radiation Therapy",
      },
    ],
    epidemiology: {
      "@type": "MedicalCondition",
      name: "Mesothelioma Epidemiology",
      description: "Approximately 3,000 new cases diagnosed annually in the US, with median survival of 12-21 months",
    },
    associatedAnatomy: {
      "@type": "AnatomicalStructure",
      name: "Mesothelium",
      alternateName: "Protective lining of internal organs",
    },
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Mesothelioma Cancer - Causes, Symptoms, Treatment & Legal Support</title>
        <meta
          name="description"
          content="Learn about mesothelioma, a rare cancer caused by asbestos exposure. Discover symptoms, treatment options, and legal compensation available."
        />
        <meta
          name="keywords"
          content="mesothelioma, asbestos cancer, mesothelioma symptoms, mesothelioma treatment, asbestos exposure, mesothelioma lawsuit, pleural mesothelioma, peritoneal mesothelioma, asbestos compensation, mesothelioma prognosis"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Hero Section */}
      <PageHero
        title="Mesothelioma: The Asbestos Cancer"
        subtitle="Understanding this rare and aggressive cancer caused almost exclusively by asbestos exposure"
        backgroundImage="/images/mesothelioma-hero.jpg"
        icon={<Lungs className="h-8 w-8" />}
        iconText="99% caused by asbestos exposure"
        className="bg-gradient-to-br from-purple-900 to-purple-700"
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
              { number: "3,000", label: "New cases annually in the US", icon: TrendingUp },
              { number: "99%", label: "Caused by asbestos exposure", icon: AlertCircle },
              { number: "12-21", label: "Median survival (months)", icon: Clock },
              { number: "20-50", label: "Years latency period", icon: Heart },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                    <div className="text-3xl font-bold text-purple-900 mb-2">{stat.number}</div>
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
            <Alert className="mb-8 border-purple-200 bg-purple-50">
              <AlertCircle className="h-4 w-4 text-purple-600" />
              <AlertTitle className="text-purple-800">The Most Aggressive Asbestos-Related Disease</AlertTitle>
              <AlertDescription className="text-purple-700">
                Mesothelioma is a rare and aggressive cancer that develops in the thin layer of tissue that covers most
                of your internal organs (mesothelium). Nearly 99% of all mesothelioma cases are directly linked to
                asbestos exposure.
              </AlertDescription>
            </Alert>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                For decades, millions of workers unknowingly inhaled deadly asbestos fibers in shipyards, construction
                sites, manufacturing plants, and other industrial settings. These microscopic fibers, once lodged in the
                mesothelium, can trigger a cascade of cellular damage that eventually leads to this devastating
                cancer—often decades after the initial exposure.
              </p>
              <p className="text-lg text-gray-600">
                This comprehensive guide will explore the connection between asbestos exposure and mesothelioma, help
                you recognize the warning signs, understand treatment options, and learn about the legal and financial
                support available to those affected by this preventable disease.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Understanding Mesothelioma */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Understanding Mesothelioma</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Mesothelioma affects the mesothelium, a protective lining that covers most of your internal organs
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900">What is Mesothelioma?</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Mesothelioma is a type of cancer that occurs in the thin layer of tissue that covers the majority of
                  your internal organs (mesothelium). The mesothelium produces a lubricating fluid that allows organs to
                  move against each other.
                </p>
                <p>
                  When asbestos fibers are inhaled or ingested, they can become lodged in the mesothelium, causing
                  inflammation and scarring that can eventually lead to cancer. The disease has a very long latency
                  period, typically 20-50 years between exposure and diagnosis.
                </p>
                <p>
                  Mesothelioma is an aggressive cancer with a poor prognosis, but early detection and treatment can help
                  improve outcomes and quality of life.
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
                src="/images/mesothelium-anatomy.jpg"
                alt="Mesothelium anatomy showing protective lining"
                width={500}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          {/* Types of Mesothelioma */}
          <motion.div
            className="grid md:grid-cols-3 gap-8 mb-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            {[
              {
                title: "Pleural Mesothelioma",
                percentage: "75%",
                description: "Affects the lining of the lungs (pleura)",
                symptoms: ["Chest pain", "Shortness of breath", "Persistent cough", "Fatigue"],
                color: "bg-blue-500",
              },
              {
                title: "Peritoneal Mesothelioma",
                percentage: "20%",
                description: "Affects the lining of the abdomen (peritoneum)",
                symptoms: ["Abdominal pain", "Abdominal swelling", "Nausea", "Weight loss"],
                color: "bg-green-500",
              },
              {
                title: "Pericardial Mesothelioma",
                percentage: "1%",
                description: "Affects the lining of the heart (pericardium)",
                symptoms: ["Chest pain", "Heart palpitations", "Difficulty breathing", "Fatigue"],
                color: "bg-red-500",
              },
            ].map((type, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full">
                  <CardHeader>
                    <CardTitle className="text-lg text-gray-900">{type.title}</CardTitle>
                    <div className="text-3xl font-bold text-purple-600">{type.percentage}</div>
                  </CardHeader>
                  <CardContent>
                    <div className="mb-4">
                      <Progress value={Number.parseInt(type.percentage)} className="h-3" />
                    </div>
                    <p className="text-gray-600 text-sm mb-4">{type.description}</p>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Common Symptoms:</h4>
                      <ul className="space-y-1">
                        {type.symptoms.map((symptom, idx) => (
                          <li key={idx} className="flex items-center text-sm text-gray-600">
                            <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                            {symptom}
                          </li>
                        ))}
                      </ul>
                    </div>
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
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Current Statistics and Prognosis</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Incidence and Demographics</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Approximately 3,000 new cases are diagnosed annually in the United States</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Men are affected 3-5 times more often than women due to occupational exposure</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Most patients are diagnosed between ages 65-75</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Nearly 99% of cases are linked to asbestos exposure</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Survival Rates</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">1-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">73%</span>
                    </div>
                    <Progress value={73} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">3-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">23%</span>
                    </div>
                    <Progress value={23} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">5-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">12%</span>
                    </div>
                    <Progress value={12} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Median Survival</span>
                      <span className="text-sm text-gray-600">12-21 months</span>
                    </div>
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Survival rates vary significantly based on cancer stage, cell type, and treatment response.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Asbestos Connection */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">
              The Asbestos Connection: How Exposure Causes Mesothelioma
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Understanding how asbestos fibers cause this devastating cancer decades after initial exposure
            </p>
          </motion.div>

          {/* Biological Mechanism */}
          <motion.div
            className="grid lg:grid-cols-2 gap-12 items-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div>
              <h3 className="text-2xl font-bold mb-6 text-gray-900">How Asbestos Causes Mesothelioma</h3>
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">1. Fiber Inhalation/Ingestion</h4>
                  <p className="text-blue-700">
                    Microscopic asbestos fibers are inhaled or ingested and travel to the mesothelium, where they become
                    permanently lodged.
                  </p>
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">2. Chronic Inflammation</h4>
                  <p className="text-orange-700">
                    The body's immune system attempts to remove the fibers, causing ongoing inflammation and cellular
                    damage to the mesothelium.
                  </p>
                </div>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-red-800 mb-2">3. DNA Damage and Cancer</h4>
                  <p className="text-red-700">
                    Over decades, this chronic damage leads to DNA mutations and eventually malignant tumor formation in
                    the mesothelium.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/images/asbestos-mesothelioma-process.jpg"
                alt="How asbestos fibers cause mesothelioma"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </motion.div>

          {/* Latency Period */}
          <motion.div
            className="bg-purple-50 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-purple-900">The Long Latency Period</h3>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center">
                <Clock className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <div className="text-3xl font-bold text-purple-600 mb-2">20-50</div>
                <p className="text-purple-700">Years between exposure and diagnosis</p>
              </div>
              <div className="text-center">
                <TrendingUp className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <div className="text-3xl font-bold text-purple-600 mb-2">35</div>
                <p className="text-purple-700">Average latency period (years)</p>
              </div>
              <div className="text-center">
                <AlertCircle className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <div className="text-3xl font-bold text-purple-600 mb-2">70</div>
                <p className="text-purple-700">Average age at diagnosis</p>
              </div>
            </div>
            <p className="text-purple-700 mt-6 text-center">
              This long latency period means that people exposed to asbestos decades ago are only now being diagnosed
              with mesothelioma.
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
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">High-Risk Occupations</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Certain occupations faced particularly high levels of asbestos exposure, significantly increasing
              mesothelioma risk
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Shipyard Workers",
                riskLevel: "Extremely High",
                description: "Ships contained extensive asbestos insulation in boiler rooms, engine rooms, and pipes",
                examples: ["Boilermakers", "Pipe fitters", "Welders", "Ship maintenance workers"],
                color: "red",
              },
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
              Family members of asbestos workers also face increased mesothelioma risk through secondary exposure.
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Recognizing Mesothelioma Symptoms</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Early detection is crucial for improving treatment outcomes and quality of life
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
                        symptom: "Shortness of Breath",
                        description:
                          "Difficulty breathing or becoming easily winded during normal activities, often the first symptom",
                        severity: "Early Sign",
                        color: "yellow",
                      },
                      {
                        symptom: "Chest Pain",
                        description: "Pain in the chest, shoulder, or back that may worsen with breathing or coughing",
                        severity: "Common",
                        color: "orange",
                      },
                      {
                        symptom: "Persistent Cough",
                        description: "A dry cough that doesn't go away and may worsen over time",
                        severity: "Progressive",
                        color: "orange",
                      },
                      {
                        symptom: "Fatigue",
                        description: "Extreme tiredness and weakness that doesn't improve with rest",
                        severity: "Common",
                        color: "orange",
                      },
                      {
                        symptom: "Unexplained Weight Loss",
                        description: "Losing weight without trying, often accompanied by loss of appetite",
                        severity: "Advanced",
                        color: "red",
                      },
                      {
                        symptom: "Abdominal Symptoms",
                        description: "For peritoneal mesothelioma: abdominal pain, swelling, and digestive issues",
                        severity: "Type-Specific",
                        color: "red",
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
                    src="/images/mesothelioma-symptoms.jpg"
                    alt="Mesothelioma symptoms illustration"
                    width={500}
                    height={600}
                    className="rounded-lg shadow-lg"
                  />
                  <Alert className="mt-6 border-blue-200 bg-blue-50">
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">When to See a Doctor</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      If you have a history of asbestos exposure and experience any of these symptoms, especially
                      shortness of breath or chest pain, see a doctor immediately. Early detection can significantly
                      improve treatment outcomes.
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
                    title: "Medical History & Physical Exam",
                    description:
                      "Doctor reviews symptoms, asbestos exposure history, and performs physical examination",
                    icon: Stethoscope,
                  },
                  {
                    step: "2",
                    title: "Imaging Studies",
                    description: "Chest X-ray, CT scan, or MRI to look for abnormal thickening or fluid buildup",
                    icon: Activity,
                  },
                  {
                    step: "3",
                    title: "Blood Tests",
                    description: "Biomarker tests that may indicate mesothelioma, though not definitive",
                    icon: Target,
                  },
                  {
                    step: "4",
                    title: "Tissue Biopsy",
                    description:
                      "Removal of tissue sample for definitive diagnosis through thoracoscopy or other procedures",
                    icon: FileText,
                  },
                  {
                    step: "5",
                    title: "Pathology Review",
                    description: "Microscopic examination of tissue to confirm mesothelioma and determine cell type",
                    icon: Target,
                  },
                  {
                    step: "6",
                    title: "Staging Tests",
                    description: "Additional imaging and tests to determine cancer stage and treatment planning",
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
                        <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <test.icon className="h-8 w-8 text-purple-600" />
                        </div>
                        <div className="flex items-center justify-center mb-2">
                          <span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-semibold mr-2">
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
                    Mesothelioma staging helps determine the extent of cancer spread and guides treatment decisions. The
                    TNM system evaluates tumor size (T), lymph node involvement (N), and metastasis (M).
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      stage: "Stage I",
                      name: "Localized",
                      survival: "21 months",
                      description: "Cancer is confined to the lining of one side of the chest or abdomen",
                      color: "green",
                    },
                    {
                      stage: "Stage II",
                      name: "Advanced Localized",
                      survival: "19 months",
                      description: "Cancer has spread to nearby structures but remains on one side",
                      color: "yellow",
                    },
                    {
                      stage: "Stage III",
                      name: "Regional Spread",
                      survival: "16 months",
                      description: "Cancer has spread to lymph nodes or other nearby structures",
                      color: "orange",
                    },
                    {
                      stage: "Stage IV",
                      name: "Advanced",
                      survival: "12 months",
                      description: "Cancer has spread to distant organs or the other side of the body",
                      color: "red",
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
                                  : stage.color === "orange"
                                    ? "bg-orange-100"
                                    : "bg-red-100"
                            }`}
                          >
                            <span
                              className={`text-2xl font-bold ${
                                stage.color === "green"
                                  ? "text-green-600"
                                  : stage.color === "yellow"
                                    ? "text-yellow-600"
                                    : stage.color === "orange"
                                      ? "text-orange-600"
                                      : "text-red-600"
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
                            className={`text-2xl font-bold mb-2 ${
                              stage.color === "green"
                                ? "text-green-600"
                                : stage.color === "yellow"
                                  ? "text-yellow-600"
                                  : stage.color === "orange"
                                    ? "text-orange-600"
                                    : "text-red-600"
                            }`}
                          >
                            {stage.survival}
                          </div>
                          <p className="text-sm text-gray-500 mb-4">Median survival</p>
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
                  <h4 className="text-lg font-semibold text-blue-800 mb-4">Important Notes on Prognosis</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Factors Affecting Survival</h5>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Cancer stage at diagnosis</li>
                        <li>• Cell type (epithelioid has better prognosis)</li>
                        <li>• Overall health and age</li>
                        <li>• Response to treatment</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Treatment Advances</h5>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Multimodal treatment approaches</li>
                        <li>• Immunotherapy breakthroughs</li>
                        <li>• Heated chemotherapy (HIPEC)</li>
                        <li>• Clinical trial opportunities</li>
                      </ul>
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
              While mesothelioma is aggressive, multimodal treatment approaches can help extend life and improve quality
              of life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Surgery",
                description: "Surgical removal of cancerous tissue, often combined with other treatments",
                procedures: [
                  "Extrapleural pneumonectomy",
                  "Pleurectomy with decortication",
                  "Cytoreductive surgery",
                  "Palliative procedures",
                ],
                icon: Target,
                color: "blue",
              },
              {
                title: "Chemotherapy",
                description: "Systemic treatment using drugs to destroy cancer cells throughout the body",
                procedures: [
                  "Pemetrexed + Cisplatin",
                  "Heated chemotherapy (HIPEC)",
                  "Intrapleural chemotherapy",
                  "Palliative chemotherapy",
                ],
                icon: Heart,
                color: "green",
              },
              {
                title: "Radiation Therapy",
                description: "High-energy beams target cancer cells while preserving healthy tissue",
                procedures: [
                  "External beam radiation",
                  "Intensity-modulated radiation",
                  "Proton therapy",
                  "Palliative radiation",
                ],
                icon: Activity,
                color: "purple",
              },
              {
                title: "Immunotherapy",
                description: "Treatments that help your immune system fight cancer more effectively",
                procedures: [
                  "Checkpoint inhibitors",
                  "CAR-T cell therapy",
                  "Cancer vaccines",
                  "Combination immunotherapy",
                ],
                icon: Shield,
                color: "orange",
              },
              {
                title: "Clinical Trials",
                description: "Access to cutting-edge experimental treatments and therapies",
                procedures: [
                  "Novel drug combinations",
                  "Gene therapy",
                  "Targeted therapy",
                  "Innovative surgical techniques",
                ],
                icon: Target,
                color: "teal",
              },
              {
                title: "Palliative Care",
                description: "Comprehensive care to manage symptoms and improve quality of life",
                procedures: ["Pain management", "Breathing support", "Nutritional support", "Psychological support"],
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

          {/* Multimodal Treatment */}
          <motion.div
            className="mt-16 bg-white rounded-lg p-8 shadow-lg"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-gray-900">Multimodal Treatment Approach</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Early Stage Treatment</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Trimodal Therapy:</strong> Surgery + chemotherapy + radiation therapy
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Heated Chemotherapy:</strong> HIPEC during surgery for peritoneal mesothelioma
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-purple-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Clinical Trials:</strong> Access to experimental treatments
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Advanced Stage Treatment</h4>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Systemic Therapy:</strong> Chemotherapy and immunotherapy combinations
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Palliative Procedures:</strong> Treatments to control symptoms and improve quality of life
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Supportive Care:</strong> Comprehensive symptom management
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
              If your mesothelioma was caused by asbestos exposure, significant financial assistance may be available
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
                title: "Legal Settlements",
                amount: "$1M+ Average",
                description: "Personal injury lawsuits against manufacturers",
                icon: DollarSign,
                color: "green",
              },
              {
                title: "Workers' Compensation",
                amount: "Medical + Wages",
                description: "Coverage for workplace-related cancer",
                icon: Users,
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
            className="bg-purple-50 border border-purple-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-purple-800 mb-6">Why Legal Action Matters</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-purple-800 mb-4">Corporate Responsibility</h4>
                <ul className="space-y-2 text-purple-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Many companies knew about asbestos dangers but failed to warn workers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Internal documents show decades of cover-ups and suppressed research</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Workers were exposed without proper safety equipment or warnings</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-purple-800 mb-4">Available Compensation</h4>
                <ul className="space-y-2 text-purple-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Medical expenses and ongoing treatment costs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Lost wages and reduced earning capacity</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Pain and suffering compensation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-purple-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Support for family members affected by secondary exposure</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-purple-900 to-purple-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Take Action Today</h2>
            <p className="text-xl mb-8 text-purple-100 max-w-3xl mx-auto">
              If you've been diagnosed with mesothelioma, you may be eligible for compensation under provincial workers' compensation, asbestos trust funds, or civil claims. Don't
              wait—legal time limits apply and and if you're considering a claim, sooner is better than later.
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
                className="bg-white text-purple-900 hover:bg-gray-100 border-2 border-white px-8 py-4 text-lg font-semibold"
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Free initial consultation
                </Link>
              </Button>
            </div>
            <p className="text-sm text-purple-200 mt-6">
              Lawyers in our network typically offer a free initial consultation. Confirm fees directly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
