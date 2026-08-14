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
 * Two rendering modes:
 *   1. Background-image hero (single column, dark overlay for legibility)
 *      Chosen when the caller passes `backgroundImage`.
 *   2. Rich gradient hero (single column, no image)
 *      Chosen when no image is supplied. Uses the `.hero-fallback` class
 *      from globals.css so the visual is never a plain flat block.
 *
 * Legacy two-column layout with `imageSrc` is kept for the old disease
 * pages that pass an inline hero illustration.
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
  // Two-column legacy layout (only when imageSrc AND no backgroundImage)
  if (imageSrc && !backgroundImage) {
    const gradientClass = className ?? "bg-gradient-to-br from-blue-50 to-indigo-100"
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
                <h1 className="text-4xl lg:text-6xl font-bold text-slate-900 leading-tight">{title}</h1>
                {subtitle && <p className="text-xl text-blue-700 font-semibold">{subtitle}</p>}
                {description && <p className="text-lg text-slate-700 leading-relaxed">{description}</p>}
              </div>
              {children}
              {ctaText && ctaLink && (
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button asChild size="lg" className="bg-blue-700 hover:bg-blue-800">
                    <Link href={ctaLink}>{ctaText}</Link>
                  </Button>
                </div>
              )}
            </div>
            <div className="relative">
              <div className="relative rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={imageSrc}
                  alt={imageAlt || "Hero image"}
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  // Full-bleed hero. Uses backgroundImage if provided; otherwise falls back
  // to the rich .hero-fallback gradient defined in globals.css.
  const heroStyle: React.CSSProperties = backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(15,23,42,0.72), rgba(15,23,42,0.72)), url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }
    : {}

  const bgClass = backgroundImage
    ? className ?? "bg-gradient-to-br from-slate-800 to-blue-800"
    : "hero-fallback"

  return (
    <section
      className={`relative py-20 md:py-24 lg:py-28 text-white ${bgClass}`}
      style={heroStyle}
    >
      <div className="container mx-auto px-4">
        <div className="max-w-4xl">
          {(icon || iconText) && (
            <div className="flex items-center gap-3 mb-5 text-blue-100">
              <span className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-white/10 backdrop-blur-sm ring-1 ring-white/20">
                {icon}
              </span>
              {iconText && (
                <span className="text-sm md:text-base font-medium uppercase tracking-wide">
                  {iconText}
                </span>
              )}
            </div>
          )}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 drop-shadow-sm">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-blue-50 mb-6 max-w-3xl leading-relaxed">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="text-base text-blue-100 max-w-3xl leading-relaxed">{description}</p>
          )}
          {children}
          {ctaText && ctaLink && (
            <div className="flex flex-col sm:flex-row gap-4 mt-8">
              <Button asChild size="lg" className="bg-white text-blue-800 hover:bg-gray-100">
                <Link href={ctaLink}>{ctaText}</Link>
              </Button>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default PageHero
