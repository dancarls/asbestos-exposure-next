import type * as React from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import Link from "next/link"

interface PageHeroProps {
  title: React.ReactNode
  subtitle?: string
  description?: string
  ctaText?: string
  ctaLink?: string
  imageSrc?: string
  imageAlt?: string
  /** Optional decorative background image (rendered behind a dim overlay) */
  backgroundImage?: string
  /** Optional pill icon shown above the title */
  icon?: React.ReactNode
  /** Text next to the pill icon */
  iconText?: string
  /** Extra class names to override the default gradient / spacing */
  className?: string
  children?: React.ReactNode
}

/**
 * Shared hero for interior pages.
 *
 * Backwards-compatible: existing pages that only pass `title` + `subtitle`
 * still render the two-column layout. Pages that pass `backgroundImage`
 * get a single-column background-image hero with dark overlay.
 */
export function PageHero({
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  imageSrc,
  imageAlt,
  backgroundImage,
  icon,
  iconText,
  className,
  children,
}: PageHeroProps) {
  const gradientClass = className ?? "bg-gradient-to-br from-blue-50 to-indigo-100"

  if (backgroundImage) {
    return (
      <section
        className={`relative py-16 lg:py-24 text-white ${gradientClass}`}
        style={{
          backgroundImage: `linear-gradient(rgba(15,23,42,0.65),rgba(15,23,42,0.65)), url(${backgroundImage})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl">
            {(icon || iconText) && (
              <div className="flex items-center gap-3 mb-4 text-blue-100">
                {icon}
                {iconText && <span className="text-sm md:text-base">{iconText}</span>}
              </div>
            )}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">{title}</h1>
            {subtitle && <p className="text-lg md:text-xl text-blue-50 mb-6 max-w-3xl">{subtitle}</p>}
            {description && <p className="text-base text-blue-100 max-w-3xl">{description}</p>}
            {children}
            {ctaText && ctaLink && (
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <Button asChild size="lg" className="bg-white text-blue-700 hover:bg-gray-100">
                  <Link href={ctaLink}>{ctaText}</Link>
                </Button>
              </div>
            )}
          </div>
        </div>
      </section>
    )
  }

  // Legacy two-column layout
  return (
    <section className={`relative ${gradientClass} py-16 lg:py-24`}>
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="space-y-4">
              {(icon || iconText) && (
                <div className="flex items-center gap-3 text-blue-700">
                  {icon}
                  {iconText && <span className="text-sm md:text-base font-medium">{iconText}</span>}
                </div>
              )}
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">{title}</h1>
              {subtitle && <p className="text-xl text-blue-600 font-semibold">{subtitle}</p>}
              {description && <p className="text-lg text-gray-700 leading-relaxed">{description}</p>}
            </div>
            {children}
            {ctaText && ctaLink && (
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-red-600 hover:bg-red-700">
                  <Link href={ctaLink}>{ctaText}</Link>
                </Button>
              </div>
            )}
          </div>
          {imageSrc && (
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={imageSrc || "/placeholder.svg"}
                  alt={imageAlt || "Hero image"}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PageHero
