import { ImageResponse } from "next/og"

export const runtime = "edge"
export const size = { width: 32, height: 32 }
export const contentType = "image/png"

/**
 * Site favicon. Blue-slate rounded square with white "AE" wordmark to
 * match the site's identity. Rendered at 32x32 for browser tabs and by
 * Next.js as the /favicon at the root.
 */
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #1e293b 0%, #1e40af 100%)",
          color: "white",
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          borderRadius: 6,
          letterSpacing: -0.5,
        }}
      >
        AE
      </div>
    ),
    size,
  )
}
