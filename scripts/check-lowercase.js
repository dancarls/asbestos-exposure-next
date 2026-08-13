import { globby } from "globby"
import fs from "node:fs/promises"

const paths = await globby(["{app,components,hooks,lib}/**/*.{ts,tsx}", "!**/*.d.ts"])

const offenders = []

for (const file of paths) {
  const text = await fs.readFile(file, "utf8")
  text.split("\n").forEach((ln, idx) => {
    if (ln.includes(".toLowerCase(")) {
      offenders.push({ file, line: idx + 1 })
    }
  })
}

if (offenders.length) {
  console.error("❌  Forbidden `.toLowerCase(` detected:")
  offenders.forEach((o) => console.error(`  ${o.file}:${o.line}`))
  process.exit(1)
} else {
  console.log("✅  No unsafe `.toLowerCase(` usage found.")
}
