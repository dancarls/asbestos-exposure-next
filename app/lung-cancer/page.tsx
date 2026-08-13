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
  TreesIcon as Lungs,
  Target,
  Cigarette,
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

export default function LungCancerPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalCondition",
    name: "Lung Cancer",
    alternateName: ["Asbestos-Related Lung Cancer", "Bronchogenic Carcinoma"],
    description:
      "Lung cancer caused by asbestos exposure, with significantly increased risk especially when combined with smoking",
    code: {
      "@type": "MedicalCode",
      code: "C78.9",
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
        name: "Radon Exposure",
      },
    ],
    riskFactor: [
      "Occupational asbestos exposure",
      "Smoking tobacco",
      "Secondhand smoke exposure",
      "Family history of lung cancer",
      "Previous radiation therapy",
      "Air pollution exposure",
    ],
    symptom: [
      "Persistent cough",
      "Coughing up blood",
      "Shortness of breath",
      "Chest pain",
      "Hoarseness",
      "Weight loss",
      "Fatigue",
    ],
    bodyLocation: {
      "@type": "BodySystem",
      name: "Lungs",
    },
    stage: [
      "Stage 0 - In situ",
      "Stage 1 - Localized",
      "Stage 2 - Regional",
      "Stage 3 - Advanced regional",
      "Stage 4 - Distant metastasis",
    ],
    treatment: ["Surgery", "Radiation therapy", "Chemotherapy", "Targeted therapy", "Immunotherapy", "Palliative care"],
    possibleTreatment: [
      {
        "@type": "MedicalTherapy",
        name: "Lobectomy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Pneumonectomy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Radiation Therapy",
      },
      {
        "@type": "MedicalTherapy",
        name: "Chemotherapy",
      },
    ],
    epidemiology: {
      "@type": "MedicalCondition",
      name: "Lung Cancer Epidemiology",
      description:
        "Leading cause of cancer death worldwide, with 5-year survival rate of 25% overall, 63% for localized disease",
    },
    associatedAnatomy: {
      "@type": "AnatomicalStructure",
      name: "Lungs",
      alternateName: "Pulmonary System",
    },
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Lung Cancer and Asbestos Exposure - Symptoms, Treatment & Legal Support</title>
        <meta
          name="description"
          content="Discover how asbestos exposure causes lung cancer, learn about symptoms, treatment options, and legal compensation available for victims."
        />
        <meta
          name="keywords"
          content="lung cancer, asbestos exposure, lung cancer causes, asbestos lung cancer, lung cancer symptoms, lung cancer treatment, asbestos compensation, lung cancer lawsuit, bronchogenic carcinoma, asbestos diseases"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Hero Section */}
      <PageHero
        title="Lung Cancer & Asbestos Exposure"
        subtitle="Understanding the deadly connection between asbestos exposure and lung cancer"
        backgroundImage="/images/lung-cancer-hero.jpg"
        icon={<Lungs className="h-8 w-8" />}
        iconText="50-90x higher risk with asbestos + smoking"
        className="bg-gradient-to-br from-red-900 to-red-700"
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
              { number: "234,580", label: "New lung cancer cases in 2024", icon: TrendingUp },
              { number: "50-90x", label: "Higher risk with asbestos + smoking", icon: AlertCircle },
              { number: "25%", label: "Overall 5-year survival rate", icon: Heart },
              { number: "63%", label: "Survival rate when caught early", icon: Target },
            ].map((stat, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center p-6 h-full border-0 shadow-lg hover:shadow-xl transition-shadow">
                  <CardContent className="pt-6">
                    <stat.icon className="h-12 w-12 mx-auto mb-4 text-red-600" />
                    <div className="text-3xl font-bold text-red-900 mb-2">{stat.number}</div>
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
            <Alert className="mb-8 border-red-200 bg-red-50">
              <AlertCircle className="h-4 w-4 text-red-600" />
              <AlertTitle className="text-red-800">The Deadly Combination</AlertTitle>
              <AlertDescription className="text-red-700">
                Lung cancer is the leading cause of cancer death worldwide. In 2024, an estimated 234,580 people will be
                diagnosed with lung cancer in the United States. Asbestos exposure significantly increases this risk,
                especially when combined with smoking.
              </AlertDescription>
            </Alert>

            <div className="prose prose-lg max-w-none">
              <p className="text-xl text-gray-700 leading-relaxed mb-6">
                For decades, millions of workers unknowingly inhaled deadly asbestos fibers in shipyards, construction
                sites, manufacturing plants, and other industrial settings. These microscopic fibers, once lodged in the
                lungs, can trigger a cascade of cellular damage that eventually leads to cancer development—often
                decades after the initial exposure.
              </p>
              <p className="text-lg text-gray-600">
                This comprehensive guide will explore the scientifically-proven connection between asbestos exposure and
                lung cancer, help you recognize the warning signs, understand treatment options, and learn about the
                legal and financial support available to those affected by this preventable disease.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Understanding Lung Cancer */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Understanding Lung Cancer</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Lung cancer occurs when cells in the lungs grow uncontrollably, forming tumors that can spread to other
              parts of the body
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold mb-6 text-gray-900">What is Lung Cancer?</h3>
              <div className="space-y-4 text-gray-700">
                <p>
                  Lung cancer begins when cells in the lungs change and grow uncontrollably to form a mass called a
                  tumor. Lung cancer can start anywhere in the lungs and affect any part of the respiratory system.
                </p>
                <p>
                  There are two main types of lung cancer: non-small cell lung cancer (NSCLC), which accounts for about
                  85% of cases, and small cell lung cancer (SCLC), which makes up about 15% of cases.
                </p>
                <p>
                  Asbestos exposure can cause both types of lung cancer, with the risk significantly increased when
                  combined with smoking tobacco.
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
                src="/images/lung-anatomy.jpg"
                alt="Lung anatomy showing respiratory system"
                width={500}
                height={300}
                className="rounded-lg shadow-lg"
              />
            </motion.div>
          </div>

          {/* Types of Lung Cancer */}
          <motion.div
            className="grid md:grid-cols-2 gap-8 mb-16"
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
          >
            <motion.div variants={fadeInUp}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Non-Small Cell Lung Cancer (NSCLC)</CardTitle>
                  <div className="text-3xl font-bold text-blue-600">85%</div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Progress value={85} className="h-3" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">Subtypes:</h4>
                      <ul className="text-sm text-gray-600 mt-1 space-y-1">
                        <li>• Adenocarcinoma (40% of all lung cancers)</li>
                        <li>• Squamous cell carcinoma (25-30%)</li>
                        <li>• Large cell carcinoma (10-15%)</li>
                      </ul>
                    </div>
                    <p className="text-sm text-gray-600">
                      Generally grows and spreads more slowly than SCLC. More likely to be found before it has spread.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp}>
              <Card className="h-full">
                <CardHeader>
                  <CardTitle className="text-xl text-gray-900">Small Cell Lung Cancer (SCLC)</CardTitle>
                  <div className="text-3xl font-bold text-red-600">15%</div>
                </CardHeader>
                <CardContent>
                  <div className="mb-4">
                    <Progress value={15} className="h-3" />
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="font-semibold text-gray-800">Characteristics:</h4>
                      <ul className="text-sm text-gray-600 mt-1 space-y-1">
                        <li>• Grows and spreads quickly</li>
                        <li>• Strongly linked to smoking</li>
                        <li>• Often found after it has spread</li>
                      </ul>
                    </div>
                    <p className="text-sm text-gray-600">
                      More aggressive than NSCLC but often responds better to chemotherapy and radiation therapy.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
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
                    <CheckCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      In 2024, an estimated 234,580 adults will be diagnosed with lung cancer in the United States
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Lung cancer accounts for about 12.9% of all new cancer diagnoses</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Most people diagnosed with lung cancer are 65 or older; the average age at diagnosis is about 70
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-red-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>Lung cancer is the leading cause of cancer death for both men and women</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-gray-800">Survival Rates</h4>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Localized Lung Cancer (5-year survival)</span>
                      <span className="text-sm text-gray-600">63%</span>
                    </div>
                    <Progress value={63} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Regional Spread</span>
                      <span className="text-sm text-gray-600">37%</span>
                    </div>
                    <Progress value={37} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Distant Metastasis</span>
                      <span className="text-sm text-gray-600">8%</span>
                    </div>
                    <Progress value={8} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Overall 5-year survival</span>
                      <span className="text-sm text-gray-600">25%</span>
                    </div>
                    <Progress value={25} className="h-2" />
                  </div>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Early detection significantly improves survival rates, but only 23% of lung cancers are diagnosed at
                  an early stage.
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
              The Scientific Connection: How Asbestos Causes Lung Cancer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Extensive research confirms that asbestos exposure significantly increases lung cancer risk, especially
              when combined with smoking
            </p>
          </motion.div>

          {/* Established Medical Evidence */}
          <motion.div
            className="bg-red-50 rounded-lg p-8 mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-6 text-red-900">Established Medical Evidence</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-semibold mb-4 text-red-800">Key Research Findings</h4>
                <ul className="space-y-3 text-red-700">
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Asbestos exposure alone increases lung cancer risk by 5-10 times compared to non-exposed
                      individuals
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      The combination of asbestos exposure and smoking increases lung cancer risk by 50-90 times
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Target className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      All types of asbestos fibers (chrysotile, amosite, crocidolite) are carcinogenic to humans
                    </span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="text-lg font-semibold mb-4 text-red-800">International Recognition</h4>
                <ul className="space-y-3 text-red-700">
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      The International Agency for Research on Cancer (IARC) classifies all forms of asbestos as Group 1
                      carcinogens
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      The World Health Organization estimates that 125 million people worldwide are exposed to asbestos
                      at work
                    </span>
                  </li>
                  <li className="flex items-start">
                    <Shield className="h-5 w-5 text-red-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      Studies show a clear dose-response relationship: higher exposure levels lead to higher cancer risk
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
              <h3 className="text-2xl font-bold mb-6 text-gray-900">How Asbestos Damages the Lungs</h3>
              <div className="space-y-6">
                <div className="bg-blue-50 border-l-4 border-blue-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-blue-800 mb-2">1. Fiber Inhalation</h4>
                  <p className="text-blue-700">
                    Microscopic asbestos fibers are inhaled and penetrate deep into lung tissue, where they become
                    permanently lodged.
                  </p>
                </div>
                <div className="bg-orange-50 border-l-4 border-orange-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-orange-800 mb-2">2. Chronic Inflammation</h4>
                  <p className="text-orange-700">
                    The body's immune system attempts to remove the fibers, causing ongoing inflammation and cellular
                    damage.
                  </p>
                </div>
                <div className="bg-red-50 border-l-4 border-red-500 p-6 rounded-r-lg">
                  <h4 className="font-semibold text-red-800 mb-2">3. DNA Damage and Cancer</h4>
                  <p className="text-red-700">
                    Over decades, this chronic damage leads to DNA mutations and eventually malignant tumor formation.
                  </p>
                </div>
              </div>
            </div>
            <div>
              <Image
                src="/images/asbestos-lung-damage.jpg"
                alt="How asbestos fibers damage lung tissue"
                width={500}
                height={400}
                className="rounded-lg shadow-lg"
              />
            </div>
          </motion.div>

          {/* Synergistic Effect with Smoking */}
          <motion.div
            className="mt-16 bg-yellow-50 border border-yellow-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center mb-4">
              <Cigarette className="h-6 w-6 text-yellow-600 mr-3" />
              <h3 className="text-xl font-bold text-yellow-800">The Deadly Synergy: Asbestos + Smoking</h3>
            </div>
            <p className="text-yellow-700 mb-6">
              The combination of asbestos exposure and smoking creates a synergistic effect that dramatically multiplies
              lung cancer risk beyond what either factor would cause alone.
            </p>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-600 mb-2">5-10x</div>
                <p className="text-sm text-yellow-700">Risk from asbestos exposure alone</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-orange-600 mb-2">10-20x</div>
                <p className="text-sm text-orange-700">Risk from smoking alone</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600 mb-2">50-90x</div>
                <p className="text-sm text-red-700">Risk from asbestos + smoking combined</p>
              </div>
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
              Certain occupations faced particularly high levels of asbestos exposure, significantly increasing lung
              cancer risk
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
              Family members of asbestos workers also face increased lung cancer risk through secondary exposure.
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
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Recognizing Lung Cancer Symptoms</h2>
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
                        symptom: "Persistent Cough",
                        description:
                          "A cough that doesn't go away or gets worse over time, especially if you've never smoked",
                        severity: "Early Sign",
                        color: "yellow",
                      },
                      {
                        symptom: "Coughing Up Blood",
                        description: "Blood in sputum or phlegm, even small amounts",
                        severity: "Serious",
                        color: "red",
                      },
                      {
                        symptom: "Shortness of Breath",
                        description: "Difficulty breathing or becoming easily winded during normal activities",
                        severity: "Progressive",
                        color: "orange",
                      },
                      {
                        symptom: "Chest Pain",
                        description: "Pain in the chest, shoulder, or back that may worsen with breathing or coughing",
                        severity: "Common",
                        color: "orange",
                      },
                      {
                        symptom: "Hoarseness",
                        description: "Voice changes that persist for more than two weeks",
                        severity: "Concerning",
                        color: "orange",
                      },
                      {
                        symptom: "Unexplained Weight Loss",
                        description: "Losing weight without trying, often accompanied by loss of appetite",
                        severity: "Advanced",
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
                    src="/images/lung-cancer-symptoms.jpg"
                    alt="Lung cancer symptoms illustration"
                    width={500}
                    height={600}
                    className="rounded-lg shadow-lg"
                  />
                  <Alert className="mt-6 border-blue-200 bg-blue-50">
                    <Stethoscope className="h-4 w-4 text-blue-600" />
                    <AlertTitle className="text-blue-800">When to See a Doctor</AlertTitle>
                    <AlertDescription className="text-blue-700">
                      If you have a history of asbestos exposure and experience any of these symptoms, especially a
                      persistent cough or shortness of breath, see a doctor immediately. Early detection can
                      significantly improve treatment outcomes.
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
                      "Doctor reviews symptoms, smoking history, asbestos exposure, and performs physical examination",
                    icon: Stethoscope,
                  },
                  {
                    step: "2",
                    title: "Chest X-ray",
                    description: "Initial imaging to look for abnormal masses or nodules in the lungs",
                    icon: Activity,
                  },
                  {
                    step: "3",
                    title: "CT Scan",
                    description: "Detailed cross-sectional images to better characterize lung abnormalities",
                    icon: Target,
                  },
                  {
                    step: "4",
                    title: "Sputum Cytology",
                    description: "Examination of coughed-up mucus under a microscope to look for cancer cells",
                    icon: FileText,
                  },
                  {
                    step: "5",
                    title: "Tissue Biopsy",
                    description:
                      "Removal of tissue sample for definitive diagnosis through bronchoscopy, needle biopsy, or surgery",
                    icon: Target,
                  },
                  {
                    step: "6",
                    title: "Staging Tests",
                    description: "PET scan, MRI, bone scan, and other tests to determine cancer stage and spread",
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
                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <test.icon className="h-8 w-8 text-red-600" />
                        </div>
                        <div className="flex items-center justify-center mb-2">
                          <span className="bg-red-100 text-red-800 px-3 py-1 rounded-full text-sm font-semibold mr-2">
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
                    Lung cancer staging helps determine the extent of cancer spread and guides treatment decisions. The
                    TNM system evaluates tumor size (T), lymph node involvement (N), and metastasis (M).
                  </p>
                </motion.div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {[
                    {
                      stage: "Stage I",
                      name: "Early Stage",
                      survival: "68-92%",
                      description: "Cancer is only in the lungs and hasn't spread to lymph nodes",
                      color: "green",
                    },
                    {
                      stage: "Stage II",
                      name: "Local Spread",
                      survival: "53-60%",
                      description: "Cancer has spread to nearby lymph nodes or chest wall",
                      color: "yellow",
                    },
                    {
                      stage: "Stage III",
                      name: "Regional Spread",
                      survival: "13-36%",
                      description: "Cancer has spread to lymph nodes in the center of the chest",
                      color: "orange",
                    },
                    {
                      stage: "Stage IV",
                      name: "Advanced",
                      survival: "0-10%",
                      description: "Cancer has spread to both lungs or other parts of the body",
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
                            className={`text-3xl font-bold mb-2 ${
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
                  <h4 className="text-lg font-semibold text-blue-800 mb-4">Important Notes on Survival Rates</h4>
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Factors Affecting Survival</h5>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Cancer type (NSCLC vs SCLC)</li>
                        <li>• Overall health and age</li>
                        <li>• Response to treatment</li>
                        <li>• Genetic factors</li>
                      </ul>
                    </div>
                    <div>
                      <h5 className="font-semibold text-blue-800 mb-2">Treatment Advances</h5>
                      <ul className="text-blue-700 text-sm space-y-1">
                        <li>• Targeted therapy options</li>
                        <li>• Immunotherapy breakthroughs</li>
                        <li>• Precision medicine approaches</li>
                        <li>• Improved surgical techniques</li>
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
              Treatment depends on cancer type, stage, and patient factors. Modern approaches offer hope even for
              advanced cases.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Surgery",
                description: "Surgical removal of cancerous tissue, the preferred treatment for early-stage cancer",
                procedures: [
                  "Lobectomy (remove lobe)",
                  "Pneumonectomy (remove lung)",
                  "Wedge resection",
                  "Sleeve resection",
                ],
                icon: Target,
                color: "blue",
              },
              {
                title: "Radiation Therapy",
                description: "High-energy beams target cancer cells while preserving healthy tissue",
                procedures: [
                  "External beam radiation",
                  "Stereotactic body radiation",
                  "Proton therapy",
                  "Brachytherapy",
                ],
                icon: Activity,
                color: "green",
              },
              {
                title: "Chemotherapy",
                description: "Systemic treatment using drugs to destroy cancer cells throughout the body",
                procedures: [
                  "Adjuvant chemotherapy",
                  "Neoadjuvant chemotherapy",
                  "Concurrent chemoradiation",
                  "Palliative chemotherapy",
                ],
                icon: Heart,
                color: "purple",
              },
              {
                title: "Targeted Therapy",
                description: "Drugs that target specific cancer cell features to block growth and spread",
                procedures: ["EGFR inhibitors", "ALK inhibitors", "KRAS inhibitors", "Angiogenesis inhibitors"],
                icon: Target,
                color: "orange",
              },
              {
                title: "Immunotherapy",
                description: "Treatments that help your immune system fight cancer more effectively",
                procedures: ["PD-1/PD-L1 inhibitors", "CTLA-4 inhibitors", "CAR-T cell therapy", "Cancer vaccines"],
                icon: Shield,
                color: "teal",
              },
              {
                title: "Supportive Care",
                description: "Comprehensive care to manage symptoms and improve quality of life",
                procedures: ["Pain management", "Nutritional support", "Respiratory therapy", "Psychological support"],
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
                      <strong>Primary Treatment:</strong> Surgery (lobectomy or pneumonectomy)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Alternative:</strong> Stereotactic body radiation therapy (SBRT) for inoperable cases
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Adjuvant:</strong> Chemotherapy may be recommended after surgery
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
                      <strong>Stage III:</strong> Combination chemoradiation or surgery with chemotherapy
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Stage IV:</strong> Systemic therapy (chemotherapy, targeted therapy, immunotherapy)
                    </span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-orange-500 mr-3 mt-0.5 flex-shrink-0" />
                    <span>
                      <strong>Palliative:</strong> Treatments to control symptoms and improve quality of life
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
              If your lung cancer was caused by asbestos exposure, significant financial assistance may be available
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
            className="bg-red-50 border border-red-200 rounded-lg p-8"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl font-bold text-red-800 mb-6">Why Legal Action Matters</h3>
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h4 className="font-semibold text-red-800 mb-4">Corporate Responsibility</h4>
                <ul className="space-y-2 text-red-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Many companies knew about asbestos dangers but failed to warn workers</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Internal documents show decades of cover-ups and suppressed research</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Workers were exposed without proper safety equipment or warnings</span>
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold text-red-800 mb-4">Available Compensation</h4>
                <ul className="space-y-2 text-red-700">
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Medical expenses and ongoing treatment costs</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Lost wages and reduced earning capacity</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Pain and suffering compensation</span>
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-4 w-4 text-red-600 mr-2 mt-0.5 flex-shrink-0" />
                    <span>Support for family members affected by secondary exposure</span>
                  </li>
                </ul>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 bg-gradient-to-r from-red-900 to-red-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Take Action Today</h2>
            <p className="text-xl mb-8 text-red-100 max-w-3xl mx-auto">
              If you've been diagnosed with lung cancer and have a history of asbestos exposure, you may be entitled to
              significant compensation. Provincial deadlines apply — talk to a lawyer sooner rather than later.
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
                className="bg-white text-red-900 hover:bg-gray-100 border-2 border-white px-8 py-4 text-lg font-semibold"
              >
                <Link href="/contact">
                  <Phone className="mr-2 h-5 w-5" />
                  Free initial consultation
                </Link>
              </Button>
            </div>
            <p className="text-sm text-red-200 mt-6">
              Lawyers in our network typically offer a free initial consultation. Confirm fees directly.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
