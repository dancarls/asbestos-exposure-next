/**
 * PostCSS config — CommonJS.
 *
 * We deliberately use .js (not .mjs) here because Next.js 14.0.0's build
 * pipeline is finicky about ESM-format PostCSS configs on some Vercel
 * builds. CommonJS is loaded reliably in all cases.
 *
 * Plugins:
 *   tailwindcss  — expands @tailwind directives in app/globals.css
 *   autoprefixer — adds vendor prefixes to the output
 */
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
