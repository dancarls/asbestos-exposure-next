"use client"

import type React from "react"

import { useState } from "react"
import { motion } from "framer-motion"
import { CheckCircle, ArrowRight, Phone, Mail, FileText, Clock, Shield, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { PageHero } from "@/components/page-hero"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
}

export default function CheckEligibilityClient() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    province: "",
    exposureType: "",
    workplaces: [] as string[],
    exposurePeriod: "",
    healthCondition: "",
    diagnosed: "",
    symptoms: [] as string[],
    additionalInfo: "",
    // Honeypot — humans never fill this in; bots often do.
    company: "",
    // PIPEDA-required consent to share info with a partner law firm.
    consentShare: false,
    // Consent timestamp captured on submit so we have a record.
    consentAt: "" as string,
  })

  const [currentStep, setCurrentStep] = useState(1)
  const [submitState, setSubmitState] = useState<"idle" | "submitting" | "success" | "error">("idle")
  const [submitError, setSubmitError] = useState<string | null>(null)
  const totalSteps = 4

  const handleInputChange = (field: string, value: string | string[] | boolean) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (field: string, value: string, checked: boolean) => {
    setFormData((prev) => ({
      ...prev,
      [field]: checked
        ? [...(prev[field as keyof typeof prev] as string[]), value]
        : (prev[field as keyof typeof prev] as string[]).filter((item) => item !== value),
    }))
  }

  const nextStep = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    // PIPEDA: block submission until the reader has actively opted in.
    if (!formData.consentShare) {
      setSubmitError(
        "Please confirm you consent to sharing your information with a lawyer in our network before submitting.",
      )
      return
    }

    setSubmitState("submitting")
    setSubmitError(null)

    try {
      const res = await fetch("/api/eligibility", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          consentAt: new Date().toISOString(),
          submittedAt: new Date().toISOString(),
        }),
      })
      if (!res.ok) {
        const j = await res.json().catch(() => ({}))
        throw new Error(j.error ?? "Submission failed. Please try again or email info@asbestosexposure.ca.")
      }
      setSubmitState("success")
    } catch (err) {
      setSubmitState("error")
      setSubmitError(err instanceof Error ? err.message : "Unexpected error.")
    }
  }

  return (
    <div className="min-h-screen">
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container mx-auto px-4">
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="/">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Check Eligibility</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </div>

      {/* Hero Section */}
      <PageHero
        title="See if you may qualify for compensation"
        subtitle="A short questionnaire that helps us match you with an independent Canadian lawyer who handles asbestos and mesothelioma claims. Not a legal-eligibility decision."
        backgroundImage="/placeholder.svg?height=400&width=1200&text=Eligibility+Assessment"
      />

      {/* Honest framing bar */}
      <div className="bg-amber-50 border-b border-amber-200 py-4">
        <div className="container mx-auto px-4 text-sm text-amber-900">
          <p>
            <strong>What this is:</strong> a short questionnaire so we can connect you with an independent, licensed
            Canadian lawyer who handles these claims. Whether you actually qualify for compensation, and how much, is a
            decision only a lawyer and (where relevant) the provincial workers&rsquo; compensation board can make on
            the facts of your case.
          </p>
        </div>
      </div>

      {/* Benefits Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            variants={{
              animate: {
                transition: {
                  staggerChildren: 0.1,
                },
              },
            }}
          >
            {[
              {
                icon: Clock,
                title: "Takes about 2 minutes",
                description: "A short questionnaire — you can stop and continue later.",
              },
              {
                icon: Shield,
                title: "Confidential",
                description: "We share your answers only with a lawyer you agree to be matched with.",
              },
              {
                icon: Users,
                title: "Independent Canadian lawyers",
                description: "Firms in our network handle occupational-disease and mesothelioma claims.",
              },
              {
                icon: FileText,
                title: "No obligation",
                description: "Sending this form does not retain a lawyer or start a claim.",
              },
            ].map((benefit, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="text-center h-full border-0 shadow-lg">
                  <CardContent className="pt-6">
                    <benefit.icon className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                    <h3 className="font-semibold text-lg mb-2 text-gray-900">{benefit.title}</h3>
                    <p className="text-gray-600 text-sm">{benefit.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Progress Bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm font-medium text-gray-600">
                  Step {currentStep} of {totalSteps}
                </span>
                <span className="text-sm font-medium text-gray-600">
                  {Math.round((currentStep / totalSteps) * 100)}% Complete
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                ></div>
              </div>
            </div>

            <Card className="shadow-xl">
              <CardHeader>
                <CardTitle className="text-2xl text-center text-gray-900">
                  {currentStep === 1 && "Personal Information"}
                  {currentStep === 2 && "Exposure History"}
                  {currentStep === 3 && "Health Information"}
                  {currentStep === 4 && "Additional Details"}
                </CardTitle>
                <CardDescription className="text-center">
                  {currentStep === 1 && "Let's start with your basic contact information"}
                  {currentStep === 2 && "Tell us about your potential asbestos exposure"}
                  {currentStep === 3 && "Information about your health condition"}
                  {currentStep === 4 && "Any additional information that might be relevant"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Step 1: Personal Information */}
                  {currentStep === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="firstName">First Name *</Label>
                          <Input
                            id="firstName"
                            value={formData.firstName}
                            onChange={(e) => handleInputChange("firstName", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="lastName">Last Name *</Label>
                          <Input
                            id="lastName"
                            value={formData.lastName}
                            onChange={(e) => handleInputChange("lastName", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => handleInputChange("email", e.target.value)}
                            required
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="phone">Phone Number *</Label>
                          <Input
                            id="phone"
                            type="tel"
                            value={formData.phone}
                            onChange={(e) => handleInputChange("phone", e.target.value)}
                            required
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="province">Province/Territory *</Label>
                        <Select
                          value={formData.province}
                          onValueChange={(value) => handleInputChange("province", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select your province or territory" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="AB">Alberta</SelectItem>
                            <SelectItem value="BC">British Columbia</SelectItem>
                            <SelectItem value="MB">Manitoba</SelectItem>
                            <SelectItem value="NB">New Brunswick</SelectItem>
                            <SelectItem value="NL">Newfoundland and Labrador</SelectItem>
                            <SelectItem value="NS">Nova Scotia</SelectItem>
                            <SelectItem value="ON">Ontario</SelectItem>
                            <SelectItem value="PE">Prince Edward Island</SelectItem>
                            <SelectItem value="QC">Quebec</SelectItem>
                            <SelectItem value="SK">Saskatchewan</SelectItem>
                            <SelectItem value="NT">Northwest Territories</SelectItem>
                            <SelectItem value="NU">Nunavut</SelectItem>
                            <SelectItem value="YT">Yukon</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 2: Exposure History */}
                  {currentStep === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <Label>Type of Exposure *</Label>
                        <RadioGroup
                          value={formData.exposureType}
                          onValueChange={(value) => handleInputChange("exposureType", value)}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="occupational" id="occupational" />
                            <Label htmlFor="occupational">Occupational (workplace exposure)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="secondary" id="secondary" />
                            <Label htmlFor="secondary">Secondary (family member exposed at work)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="environmental" id="environmental" />
                            <Label htmlFor="environmental">Environmental (living near asbestos site)</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="military" id="military" />
                            <Label htmlFor="military">Military service</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="unsure" id="unsure" />
                            <Label htmlFor="unsure">Not sure</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label>Potential Workplace Exposure (check all that apply)</Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          {[
                            "Construction/Renovation",
                            "Shipbuilding/Maritime",
                            "Power Plants",
                            "Manufacturing",
                            "Automotive Repair",
                            "Mining",
                            "Railroad",
                            "Steel Mills",
                            "Chemical Plants",
                            "Schools/Public Buildings",
                            "Military Facilities",
                            "Other",
                          ].map((workplace) => (
                            <div key={workplace} className="flex items-center space-x-2">
                              <Checkbox
                                id={workplace}
                                checked={formData.workplaces.includes(workplace)}
                                onCheckedChange={(checked) =>
                                  handleCheckboxChange("workplaces", workplace, checked as boolean)
                                }
                              />
                              <Label htmlFor={workplace} className="text-sm">
                                {workplace}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="exposurePeriod">Period of Exposure</Label>
                        <Select
                          value={formData.exposurePeriod}
                          onValueChange={(value) => handleInputChange("exposurePeriod", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select time period" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="before-1960">Before 1960</SelectItem>
                            <SelectItem value="1960-1970">1960-1970</SelectItem>
                            <SelectItem value="1970-1980">1970-1980</SelectItem>
                            <SelectItem value="1980-1990">1980-1990</SelectItem>
                            <SelectItem value="after-1990">After 1990</SelectItem>
                            <SelectItem value="multiple">Multiple periods</SelectItem>
                            <SelectItem value="unsure">Not sure</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Health Information */}
                  {currentStep === 3 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <Label>Have you been diagnosed with any asbestos-related condition?</Label>
                        <RadioGroup
                          value={formData.diagnosed}
                          onValueChange={(value) => handleInputChange("diagnosed", value)}
                        >
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="yes" id="diagnosed-yes" />
                            <Label htmlFor="diagnosed-yes">Yes, I have been diagnosed</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="no" id="diagnosed-no" />
                            <Label htmlFor="diagnosed-no">No, but I have symptoms</Label>
                          </div>
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value="family" id="diagnosed-family" />
                            <Label htmlFor="diagnosed-family">Family member was diagnosed</Label>
                          </div>
                        </RadioGroup>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="healthCondition">Health Condition (if diagnosed)</Label>
                        <Select
                          value={formData.healthCondition}
                          onValueChange={(value) => handleInputChange("healthCondition", value)}
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select condition (if applicable)" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="mesothelioma">Mesothelioma</SelectItem>
                            <SelectItem value="lung-cancer">Lung Cancer</SelectItem>
                            <SelectItem value="asbestosis">Asbestosis</SelectItem>
                            <SelectItem value="ovarian-cancer">Ovarian Cancer</SelectItem>
                            <SelectItem value="laryngeal-cancer">Laryngeal Cancer</SelectItem>
                            <SelectItem value="pleural-disease">Pleural Disease</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>

                      <div className="space-y-2">
                        <Label>Current Symptoms (check all that apply)</Label>
                        <div className="grid md:grid-cols-2 gap-4">
                          {[
                            "Persistent cough",
                            "Shortness of breath",
                            "Chest pain",
                            "Fatigue",
                            "Weight loss",
                            "Night sweats",
                            "Difficulty swallowing",
                            "Hoarseness",
                            "Abdominal pain",
                            "Bloating",
                            "No symptoms",
                            "Other",
                          ].map((symptom) => (
                            <div key={symptom} className="flex items-center space-x-2">
                              <Checkbox
                                id={symptom}
                                checked={formData.symptoms.includes(symptom)}
                                onCheckedChange={(checked) =>
                                  handleCheckboxChange("symptoms", symptom, checked as boolean)
                                }
                              />
                              <Label htmlFor={symptom} className="text-sm">
                                {symptom}
                              </Label>
                            </div>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 4: Additional Details */}
                  {currentStep === 4 && (
                    <motion.div
                      initial={{ opacity: 0, x: 50 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-6"
                    >
                      <div className="space-y-2">
                        <Label htmlFor="additionalInfo">Additional Information</Label>
                        <Textarea
                          id="additionalInfo"
                          placeholder="Please provide any additional details about your exposure, work history, or health concerns that might be relevant to your case..."
                          value={formData.additionalInfo}
                          onChange={(e) => handleInputChange("additionalInfo", e.target.value)}
                          rows={6}
                        />
                      </div>

                      <div className="bg-blue-50 p-6 rounded-lg">
                        <h3 className="font-semibold text-lg mb-4 text-gray-900">What happens next?</h3>
                        <div className="space-y-3">
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <span className="text-sm text-gray-700">
                              We review your answers and, with your consent, share them with a Canadian lawyer in our
                              network who handles asbestos and mesothelioma claims.
                            </span>
                          </div>
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <span className="text-sm text-gray-700">
                              The lawyer contacts you for an initial consultation, which is typically free.
                            </span>
                          </div>
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <span className="text-sm text-gray-700">
                              Most Canadian asbestos lawyers work on contingency. Confirm all fee terms directly with
                              any lawyer you retain.
                            </span>
                          </div>
                          <div className="flex items-start space-x-3">
                            <CheckCircle className="h-5 w-5 text-green-500 mt-0.5" />
                            <span className="text-sm text-gray-700">
                              You are never obligated to retain a lawyer we introduce. We are not a law firm.
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* PIPEDA consent — unchecked by default; required to submit. */}
                      <div className="border border-slate-300 rounded-lg p-4 bg-white">
                        <div className="flex items-start space-x-3">
                          <Checkbox
                            id="consentShare"
                            checked={formData.consentShare}
                            onCheckedChange={(checked) =>
                              handleInputChange("consentShare", Boolean(checked))
                            }
                          />
                          <Label htmlFor="consentShare" className="text-sm text-slate-800 leading-relaxed">
                            <strong>I consent</strong> to AsbestosExposure.ca sharing my questionnaire answers,
                            including any health information I&rsquo;ve provided, with one independent Canadian law
                            firm in their network so that firm can contact me for a free initial consultation. I
                            understand I am not obligated to retain that firm and can withdraw consent at any time
                            by emailing info@asbestosexposure.ca. See the{" "}
                            <a href="/privacy" className="underline text-blue-700" target="_blank">
                              privacy policy
                            </a>
                            .
                          </Label>
                        </div>
                      </div>

                      {/* Honeypot field — hidden from humans; catches naive bots. */}
                      <div
                        aria-hidden="true"
                        style={{ position: "absolute", left: "-9999px", top: "auto", height: 0, overflow: "hidden" }}
                      >
                        <Label htmlFor="company">Company (leave blank)</Label>
                        <Input
                          id="company"
                          name="company"
                          tabIndex={-1}
                          autoComplete="off"
                          value={formData.company}
                          onChange={(e) => handleInputChange("company", e.target.value)}
                        />
                      </div>

                      {/* Submit state UI */}
                      {submitError && (
                        <div className="rounded-md border border-red-300 bg-red-50 text-red-800 text-sm p-3">
                          {submitError}
                        </div>
                      )}
                      {submitState === "success" && (
                        <div className="rounded-md border border-green-300 bg-green-50 text-green-900 text-sm p-4">
                          <p className="font-semibold mb-1">Thanks — we&rsquo;ve received your submission.</p>
                          <p>
                            You&rsquo;ll get a confirmation email shortly. A lawyer in our network will reach out
                            within 2 business days.
                          </p>
                        </div>
                      )}
                    </motion.div>
                  )}

                  {/* Navigation Buttons */}
                  <div className="flex justify-between pt-6">
                    {currentStep > 1 && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={prevStep}
                        className="bg-white text-gray-600 border-gray-300 hover:bg-gray-50"
                      >
                        Previous
                      </Button>
                    )}

                    <div className="ml-auto">
                      {currentStep < totalSteps ? (
                        <Button type="button" onClick={nextStep} className="bg-blue-600 hover:bg-blue-700 text-white">
                          Next Step <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      ) : (
                        <Button
                          type="submit"
                          disabled={submitState === "submitting" || submitState === "success"}
                          className="bg-green-600 hover:bg-green-700 text-white disabled:opacity-60"
                        >
                          {submitState === "submitting"
                            ? "Submitting…"
                            : submitState === "success"
                              ? "Submitted"
                              : "Submit"}
                          <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4 text-gray-900">Prefer to email?</h2>
            <p className="text-lg text-gray-600 mb-8">
              You can also send us your details or ask a question at{" "}
              <a href="mailto:info@asbestosexposure.ca" className="underline text-blue-700">
                info@asbestosexposure.ca
              </a>
              . We reply within 2 business days.
            </p>
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-0 shadow-lg">
                <CardContent className="pt-6 text-center">
                  <Mail className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <h3 className="font-semibold text-lg mb-2">Email</h3>
                  <p className="text-gray-600 mb-4">Best for general questions.</p>
                  <a href="mailto:info@asbestosexposure.ca" className="text-blue-700 font-semibold underline">
                    info@asbestosexposure.ca
                  </a>
                </CardContent>
              </Card>
              <Card className="border-0 shadow-lg">
                <CardContent className="pt-6 text-center">
                  <Shield className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                  <h3 className="font-semibold text-lg mb-2">Privacy</h3>
                  <p className="text-gray-600 mb-4">
                    We only share your answers with a lawyer you agree to be matched with. See our{" "}
                    <a href="/privacy" className="underline text-blue-700">
                      privacy policy
                    </a>
                    .
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
