"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

/**
 * Site header for AsbestosExposure.ca.
 *
 * We are an independent Canadian information resource — not a law firm.
 * The wordmark, tagline, and disclaimer strip make that identity explicit
 * on every page.
 */
export function Header() {
  const [open, setOpen] = useState(false)

  return (
    <header className="bg-white shadow-sm">
      {/* Persistent identity strip — the single-sentence "who we are" */}
      <div className="bg-slate-100 border-b border-slate-200 text-slate-700 text-xs md:text-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 text-center">
          Independent Canadian information resource. We are{" "}
          <Link href="/disclaimer" className="underline font-medium hover:text-slate-900">
            not a law firm
          </Link>{" "}
          and do not provide legal advice.
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex flex-col">
            <Link href="/" className="text-2xl font-bold text-slate-900 leading-none">
              AsbestosExposure<span className="text-blue-600">.ca</span>
            </Link>
            <span className="text-xs text-slate-500 mt-1 hidden sm:block">
              Canadian asbestos and mesothelioma information
            </span>
          </div>

          <nav className="hidden md:flex space-x-6 lg:space-x-8 items-center">
            <Link href="/health-risks" className="text-gray-700 hover:text-blue-600">
              Health risks
            </Link>
            <Link href="/compensation" className="text-gray-700 hover:text-blue-600">
              Compensation
            </Link>
            <Link href="/asbestos-testing" className="text-gray-700 hover:text-blue-600">
              Testing
            </Link>
            <Link href="/about-asbestos" className="text-gray-700 hover:text-blue-600">
              About asbestos
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600">
              About us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              Contact
            </Link>
          </nav>

          <div className="flex items-center gap-2">
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/check-eligibility">Find a lawyer</Link>
            </Button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center p-2 rounded hover:bg-slate-100"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden pb-4 flex flex-col space-y-3">
            <Link href="/health-risks" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              Health risks
            </Link>
            <Link href="/compensation" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              Compensation
            </Link>
            <Link href="/asbestos-testing" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              Testing
            </Link>
            <Link href="/about-asbestos" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              About asbestos
            </Link>
            <Link href="/about" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              About us
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              Contact
            </Link>
            <Link href="/disclaimer" className="text-gray-700 hover:text-blue-600" onClick={() => setOpen(false)}>
              Not a law firm
            </Link>
            <Button asChild className="w-full">
              <Link href="/check-eligibility" onClick={() => setOpen(false)}>
                Find a lawyer
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  )
}
