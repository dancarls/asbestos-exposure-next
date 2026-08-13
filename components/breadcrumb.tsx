"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"

interface Crumb {
  name: string
  href: string
}

export default function Breadcrumb({ path }: { path: string }) {
  // Safely handle the path parameter
  if (!path || typeof path !== "string") {
    return null
  }

  // Break the path into parts and build crumbs
  const segments = path.split("/").filter(Boolean)

  const crumbs: Crumb[] = segments.map((seg, i) => ({
    name: seg.replace(/-/g, " "),
    href: "/" + segments.slice(0, i + 1).join("/"),
  }))

  return (
    <nav aria-label="Breadcrumb" className="my-4">
      <ol className="flex items-center space-x-1 text-sm text-gray-600">
        <li>
          <Link href="/" className="hover:text-blue-600">
            Home
          </Link>
        </li>
        {crumbs.map((c) => (
          <li key={c.href} className="flex items-center">
            <ChevronRight className="mx-1 h-3 w-3" />
            <Link href={c.href} className="capitalize hover:text-blue-600">
              {c.name}
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  )
}
