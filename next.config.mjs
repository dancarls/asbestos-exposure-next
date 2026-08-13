/** @type {import('next').NextConfig} */
const nextConfig = {
  // App Router is the default in Next.js 14+; the old experimental flag is removed.
  eslint: {
    // Keep this on so builds don't break on stylistic lint errors while the
    // codebase catches up. Lint is still run in dev and CI.
    ignoreDuringBuilds: true,
  },
  typescript: {
    // Same rationale — we run tsc separately, not as a deploy gate.
    ignoreBuildErrors: true,
  },
  images: {
    // Turn Next.js image optimization back ON. The previous config disabled it,
    // which hurts Core Web Vitals and shipped raw PNGs. Formats fall back
    // gracefully on older browsers.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
  poweredByHeader: false,
  reactStrictMode: true,
  async redirects() {
    return [
      // Legacy non-www → www redirect handled at edge in Vercel too, but this
      // handles it if the site is served from other hosts.
      {
        source: "/:path*",
        has: [{ type: "host", value: "asbestosexposure.ca" }],
        destination: "https://www.asbestosexposure.ca/:path*",
        permanent: true,
      },
    ]
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains; preload",
          },
        ],
      },
    ]
  },
}

export default nextConfig
