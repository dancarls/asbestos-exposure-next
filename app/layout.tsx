import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

const siteUrl = "https://www.asbestosexposure.ca"

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default:
      "AsbestosExposure.ca — Independent Canadian asbestos, mesothelioma, and workers’ compensation information",
    template: "%s | AsbestosExposure.ca",
  },
  description:
    "Independent Canadian information about asbestos-related disease, workers’ compensation, and mesothelioma claims. We are not a law firm. We connect people with independent, licensed Canadian lawyers.",
  applicationName: "AsbestosExposure.ca",
  authors: [{ name: "AsbestosExposure.ca" }],
  category: "health information",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    siteName: "AsbestosExposure.ca",
    title:
      "AsbestosExposure.ca — Independent Canadian asbestos, mesothelioma, and workers’ compensation information",
    description:
      "Independent Canadian information about asbestos-related disease and how workers’ compensation and mesothelioma claims work in Canada. Not a law firm.",
    url: siteUrl,
    locale: "en_CA",
  },
  twitter: {
    card: "summary_large_image",
    title:
      "AsbestosExposure.ca — Independent Canadian asbestos, mesothelioma, and workers’ compensation information",
    description:
      "Independent Canadian information about asbestos-related disease. We are not a law firm. We help you find one.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}

/**
 * Structured data for the site as a whole.
 *
 * Deliberately NOT `LegalService` or `Attorney` — AsbestosExposure.ca is not a
 * law firm. We publish as an Organization, and expose the WebSite so search
 * engines can associate our SearchAction.
 */
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}#organization`,
    name: "AsbestosExposure.ca",
    url: siteUrl,
    description:
      "Independent Canadian information resource for people affected by asbestos exposure and asbestos-related disease. Not a law firm.",
    areaServed: {
      "@type": "Country",
      name: "Canada",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: "info@asbestosexposure.ca",
        contactType: "customer support",
        areaServed: "CA",
        availableLanguage: ["English", "French"],
      },
    ],
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}#website`,
    url: siteUrl,
    name: "AsbestosExposure.ca",
    publisher: { "@id": `${siteUrl}#organization` },
    inLanguage: "en-CA",
  },
]

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en-CA">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
