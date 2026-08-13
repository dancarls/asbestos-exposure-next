"use client"

import { motion } from "framer-motion"
import { AlertCircle, Clock, Stethoscope, Activity, Heart, ArrowRight, HardHat, Star, Phone } from "lucide-react"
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

export default function HealthRisksPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: "Asbestos Health Risks - Diseases and Symptoms",
    description:
      "Understanding the serious health conditions caused by asbestos exposure including mesothelioma, lung cancer, asbestosis, and other diseases.",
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
      "@id": "https://asbestosexposure.ca/health-risks",
    },
    about: [
      {
        "@type": "MedicalCondition",
        name: "Mesothelioma",
        description: "A rare and aggressive cancer caused by asbestos exposure",
      },
      {
        "@type": "MedicalCondition",
        name: "Asbestosis",
        description: "A chronic lung disease caused by asbestos fiber inhalation",
      },
      {
        "@type": "MedicalCondition",
        name: "Lung Cancer",
        description: "Cancer of the lungs linked to asbestos exposure",
      },
    ],
  }

  return (
    <div className="min-h-screen">
      <Head>
        <title>Asbestos Health Risks - Diseases and Symptoms | AsbestosExposure.ca</title>
        <meta
          name="description"
          content="Understanding the serious health conditions caused by asbestos exposure including mesothelioma, lung cancer, asbestosis, and other diseases."
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </Head>

      {/* Hero Section */}
      <PageHero
        title="Asbestos Health Risks"
        subtitle="Understanding the serious health conditions caused by asbestos exposure"
        backgroundImage="/images/health-risks-hero.jpg"
        icon={<AlertCircle className="h-8 w-8" />}
        iconText="Early detection and medical care are crucial"
        className="bg-gradient-to-br from-red-900 to-red-700"
      />

      {/* Latency Period */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="max-w-4xl mx-auto text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">The Silent Danger</h2>
            <p className="text-xl text-gray-600 mb-8">
              Asbestos-related diseases have a long latency period, meaning symptoms may not appear for 20-50 years
              after initial exposure.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full">
                <CardHeader>
                  <Clock className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <CardTitle>Exposure Period</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Initial exposure to asbestos fibers, often in workplace settings over months or years.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full">
                <CardHeader>
                  <Activity className="h-12 w-12 mx-auto mb-4 text-yellow-600" />
                  <CardTitle>Latency Period</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    20-50 years of no symptoms while asbestos fibers cause cellular damage in the body.
                  </p>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div variants={fadeInUp} initial="initial" whileInView="animate" viewport={{ once: true }}>
              <Card className="text-center h-full">
                <CardHeader>
                  <Stethoscope className="h-12 w-12 mx-auto mb-4 text-red-600" />
                  <CardTitle>Disease Onset</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">
                    Symptoms finally appear, often when the disease is already in advanced stages.
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Major Diseases */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-900">Asbestos-Related Diseases</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Six primary diseases are directly linked to asbestos exposure, each with serious health implications
            </p>
          </motion.div>

          <div className="space-y-12">
            {/* Mesothelioma */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <div className="flex items-center mb-4">
                  <Badge variant="destructive" className="mr-3">
                    Most Serious
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Mesothelioma</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  A rare and aggressive cancer that affects the lining of the lungs (pleural), abdomen (peritoneal), or
                  heart (pericardial). Almost exclusively caused by asbestos exposure, this devastating disease develops
                  when microscopic asbestos fibers become lodged in the mesothelium, causing inflammation and cellular
                  damage over decades. The disease has three main types: pleural mesothelioma affecting the lung lining,
                  peritoneal mesothelioma in the abdominal cavity, and the rare pericardial mesothelioma around the
                  heart. Due to its aggressive nature and late-stage diagnosis, treatment options are limited and focus
                  primarily on palliative care to improve quality of life.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">5-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">10-20%</span>
                    </div>
                    <Progress value={15} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Common Symptoms:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Chest pain</li>
                        <li>• Shortness of breath</li>
                        <li>• Persistent cough</li>
                        <li>• Fatigue</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Latency Period:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• 20-50 years</li>
                        <li>• Average: 35 years</li>
                        <li>• Can be longer</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                      <Link href="/mesothelioma">Learn More About Mesothelioma</Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Image
                  src="/images/mesothelioma-medical.jpg"
                  alt="Mesothelioma medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </motion.div>

            {/* Lung Cancer */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="order-2 lg:order-1">
                <Image
                  src="/images/lung-cancer-medical.jpg"
                  alt="Lung cancer medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-4">
                  <Badge variant="destructive" className="mr-3">
                    High Risk
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Lung Cancer</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Asbestos exposure significantly increases the risk of lung cancer, especially when combined with
                  smoking, creating a synergistic effect that multiplies the danger. When asbestos fibers are inhaled,
                  they penetrate deep into lung tissue where they cause chronic inflammation and DNA damage to healthy
                  cells. This cellular damage accumulates over time, eventually leading to malignant tumor formation.
                  The combination of asbestos exposure and smoking increases lung cancer risk by 50-90 times compared to
                  non-exposed individuals. Lung cancer from asbestos exposure can affect any part of the lungs and often
                  presents with symptoms similar to other respiratory conditions, making early detection challenging.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">5-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">15-25%</span>
                    </div>
                    <Progress value={20} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Common Symptoms:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Persistent cough</li>
                        <li>• Chest pain</li>
                        <li>• Weight loss</li>
                        <li>• Breathing difficulties</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Risk Factors:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Asbestos + smoking</li>
                        <li>• Heavy exposure</li>
                        <li>• Long exposure period</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3">
                      <Link href="/lung-cancer">
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Complete Lung Cancer Guide
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Asbestosis */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <div className="flex items-center mb-4">
                  <Badge className="mr-3 bg-orange-500">Progressive</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Asbestosis</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  A chronic lung disease caused by scarring of lung tissue from asbestos fibers that become permanently
                  embedded in the lungs. When inhaled, these microscopic fibers trigger an inflammatory response as the
                  body attempts to remove them, but the fibers are too durable to be eliminated naturally. Over time,
                  this chronic inflammation leads to progressive scarring (fibrosis) of lung tissue, reducing the lungs'
                  ability to expand and contract effectively. The condition worsens gradually over years or decades,
                  even after exposure has ended, as existing scar tissue continues to spread. Advanced asbestosis can
                  lead to respiratory failure, heart problems, and significantly reduced life expectancy.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">Progression Rate</span>
                      <span className="text-sm text-gray-600">Slow but steady</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Common Symptoms:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Shortness of breath</li>
                        <li>• Dry cough</li>
                        <li>• Chest tightness</li>
                        <li>• Finger clubbing</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Characteristics:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Non-cancerous</li>
                        <li>• Progressive scarring</li>
                        <li>• No cure available</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3">
                      <Link href="/asbestosis">
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Complete Asbestosis Guide
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Image
                  src="/images/asbestosis-lung.jpg"
                  alt="Asbestosis lung scarring illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </motion.div>

            {/* Pleural Diseases */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="order-2 lg:order-1">
                <Image
                  src="/images/pleural-disease-medical.jpg"
                  alt="Pleural disease medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-4">
                  <Badge className="mr-3 bg-blue-500">Common</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Pleural Diseases</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Various non-cancerous conditions affecting the pleura (the thin membrane surrounding the lungs)
                  including pleural plaques, pleural effusion, pleural thickening, and pleural fibrosis. These
                  conditions develop when asbestos fibers penetrate the pleural space, causing inflammation and scarring
                  of the delicate membrane tissue. While not immediately life-threatening like cancer, pleural diseases
                  can significantly impact breathing capacity, lung function, and overall quality of life. Pleural
                  plaques are the most common asbestos-related condition, appearing as calcified deposits on the pleural
                  surface. These conditions often serve as early indicators of asbestos exposure and may increase the
                  risk of developing more serious asbestos-related diseases later.
                </p>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <strong>Types of Pleural Disease:</strong>
                      <ul className="mt-2 space-y-2 text-gray-600">
                        <li>
                          • <strong>Pleural Plaques:</strong> Calcified deposits on lung lining, usually benign but
                          indicate exposure
                        </li>
                        <li>
                          • <strong>Pleural Effusion:</strong> Fluid buildup around lungs causing breathing difficulties
                        </li>
                        <li>
                          • <strong>Pleural Thickening:</strong> Scarring and thickening of lung lining reducing lung
                          capacity
                        </li>
                        <li>
                          • <strong>Pleural Fibrosis:</strong> Extensive scarring causing severe breathing impairment
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Ovarian Cancer */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <div className="flex items-center mb-4">
                  <Badge variant="destructive" className="mr-3">
                    Critical
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Ovarian Cancer</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Recent scientific studies have established a definitive link between asbestos exposure and ovarian
                  cancer in women. Asbestos fibers can reach the ovaries through the reproductive tract or via the
                  lymphatic system after being inhaled or ingested. These microscopic fibers cause chronic inflammation
                  and cellular damage in ovarian tissue, leading to malignant tumor development. Women who worked in
                  asbestos-containing environments or lived with asbestos workers face increased risk. The latency
                  period between exposure and cancer development typically ranges from 20-40 years, making it difficult
                  to initially connect the disease to past asbestos exposure.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">5-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">30-50%</span>
                    </div>
                    <Progress value={40} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Common Symptoms:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Abdominal bloating</li>
                        <li>• Pelvic pain</li>
                        <li>• Difficulty eating</li>
                        <li>• Frequent urination</li>
                        <li>• Fatigue</li>
                        <li>• Back pain</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Risk Factors:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Direct workplace exposure</li>
                        <li>• Secondary exposure</li>
                        <li>• Family history</li>
                        <li>• Age over 50</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3">
                      <Link href="/ovarian-cancer">
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Complete Ovarian Cancer Guide
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Image
                  src="/images/ovarian-cancer-medical.jpg"
                  alt="Ovarian cancer medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </motion.div>

            {/* Laryngeal Cancer */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="order-2 lg:order-1">
                <Image
                  src="/images/laryngeal-cancer-medical.jpg"
                  alt="Laryngeal cancer medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
              <div className="order-1 lg:order-2">
                <div className="flex items-center mb-4">
                  <Badge variant="destructive" className="mr-3">
                    High Risk
                  </Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Laryngeal Cancer</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Cancer of the larynx (voice box) has been directly linked to asbestos exposure through inhalation of
                  toxic fibers that settle in the throat and vocal cord area. The larynx contains the vocal cords and
                  plays a crucial role in breathing, speaking, and swallowing. When asbestos fibers are inhaled, they
                  can become lodged in the laryngeal tissue, causing chronic irritation and inflammation that eventually
                  leads to cellular mutations and cancer development. This type of cancer particularly affects
                  individuals who worked in high-exposure environments such as construction, shipbuilding, and
                  manufacturing. The combination of asbestos exposure and smoking dramatically increases the risk of
                  developing laryngeal cancer.
                </p>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-sm font-medium">5-Year Survival Rate</span>
                      <span className="text-sm text-gray-600">60-80%</span>
                    </div>
                    <Progress value={70} className="h-2" />
                  </div>
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <strong>Common Symptoms:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Persistent hoarseness</li>
                        <li>• Chronic sore throat</li>
                        <li>• Difficulty swallowing</li>
                        <li>• Ear pain</li>
                        <li>• Persistent cough</li>
                        <li>• Breathing difficulties</li>
                      </ul>
                    </div>
                    <div>
                      <strong>Risk Factors:</strong>
                      <ul className="mt-2 space-y-1 text-gray-600">
                        <li>• Asbestos + smoking</li>
                        <li>• Heavy exposure</li>
                        <li>• Male gender</li>
                        <li>• Age over 55</li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3">
                      <Link href="/laryngeal-cancer">
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Complete Laryngeal Cancer Guide
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Pleural Disease */}
            <motion.div
              className="grid lg:grid-cols-2 gap-12 items-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div>
                <div className="flex items-center mb-4">
                  <Badge className="mr-3 bg-blue-500">Common</Badge>
                  <h3 className="text-2xl font-bold text-gray-900">Pleural Disease</h3>
                </div>
                <p className="text-gray-600 mb-6">
                  Various non-cancerous conditions affecting the pleura (the thin membrane surrounding the lungs)
                  including pleural plaques, pleural effusion, pleural thickening, and pleural fibrosis. These
                  conditions develop when asbestos fibers penetrate the pleural space, causing inflammation and scarring
                  of the delicate membrane tissue. While not immediately life-threatening like cancer, pleural diseases
                  can significantly impact breathing capacity, lung function, and overall quality of life. Pleural
                  plaques are the most common asbestos-related condition, appearing as calcified deposits on the pleural
                  surface. These conditions often serve as early indicators of asbestos exposure and may increase the
                  risk of developing more serious asbestos-related diseases later.
                </p>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 text-sm">
                    <div>
                      <strong>Types of Pleural Disease:</strong>
                      <ul className="mt-2 space-y-2 text-gray-600">
                        <li>
                          • <strong>Pleural Plaques:</strong> Calcified deposits on lung lining, usually benign but
                          indicate exposure
                        </li>
                        <li>
                          • <strong>Pleural Effusion:</strong> Fluid buildup around lungs causing breathing difficulties
                        </li>
                        <li>
                          • <strong>Pleural Thickening:</strong> Scarring and thickening of lung lining reducing lung
                          capacity
                        </li>
                        <li>
                          • <strong>Pleural Fibrosis:</strong> Extensive scarring causing severe breathing impairment
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="mt-6">
                    <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3">
                      <Link href="/pleural-disease">
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Complete Pleural Disease Guide
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
              <div>
                <Image
                  src="/images/pleural-disease-medical.jpg"
                  alt="Pleural disease medical illustration"
                  width={500}
                  height={300}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </motion.div>
          </div>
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
