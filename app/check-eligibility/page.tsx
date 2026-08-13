import type { Metadata } from "next"
import CheckEligibilityClient from "./CheckEligibilityClient"

export const metadata: Metadata = {
  title: "See if you may qualify for asbestos compensation — AsbestosExposure.ca",
  description:
    "A short questionnaire that helps us match you with an independent Canadian lawyer who handles asbestos and mesothelioma claims. Not a legal-eligibility decision.",
  alternates: { canonical: "https://www.asbestosexposure.ca/check-eligibility" },
  robots: { index: true, follow: true },
}

export default function CheckEligibilityPage() {
  return <CheckEligibilityClient />
}
