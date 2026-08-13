import type { Metadata } from "next"
import ContactPageClient from "./ContactPageClient"

export const metadata: Metadata = {
  title: "Contact AsbestosExposure.ca — Canadian asbestos information",
  description:
    "Contact AsbestosExposure.ca, an independent Canadian information resource for asbestos-related disease and workers’ compensation. We are not a law firm.",
  alternates: { canonical: "https://www.asbestosexposure.ca/contact" },
}

export default function ContactPage() {
  return <ContactPageClient />
}
