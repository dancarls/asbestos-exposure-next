# AsbestosExposure.ca — Remediation Round 1

Working folder: `C:\Users\danca\Projects\Asbestos Exposure Rebuild`
Source it was copied from: `C:\Users\danca\Projects\newest-asbestos-exposure-website`
Nothing in the source folder was modified — this is a clean rebuild.

---

## What was done (Phase 1)

### Identity rewrite — the "not a law firm" signal is now on every page
- **Header** (`components/header.tsx`) — wordmark reads `AsbestosExposure.ca`, tagline "Canadian asbestos and mesothelioma information", and a persistent grey identity strip above the nav reads:
  > *Independent Canadian information resource. We are **not a law firm** and do not provide legal advice.*
- The header CTA changed from "Check Eligibility" to "**Find a lawyer**" so users know what the button actually does.
- Mobile hamburger menu added (the previous header had no mobile nav).
- **Footer** (`components/footer.tsx`) — restructured into four columns, added About / Not a law firm / How we make money / Editorial policy / Privacy links, a full disclaimer block above the copyright, and **dynamic year** using `new Date().getFullYear()`.

### Homepage rewrite (`app/page.tsx`)
Replaced the "Get Legal Help for Asbestos Exposure" hero with an honest identity hero. Kept the 6 disease cards but restructured to include:
- Trust bar (4 icons, no promises)
- What we do / What we don't do (mirrors the plan's language)
- Provincial WCB grid (BC, AB, SK, MB, ON, QC, NB, NS, PEI, NL)
- Deadlines CTA — "See if you may qualify" replaces "Check Your Eligibility"

### Contact page (`app/contact/`)
- `page.tsx` now a proper server component with metadata + canonical.
- `ContactPageClient.tsx` completely rewritten:
  - **1-800-ASBESTOS removed everywhere.** Replaced with an honest note that we don't currently staff a phone line.
  - Schema is `ContactPage` → `Organization` (not `LegalService`).
  - "Get your free consultation" → "Send us a message" / "Looking for a lawyer?"
  - Fake "Toronto | Vancouver | Calgary" offices removed.

### Check-Eligibility page (`app/check-eligibility/`)
- Split into `page.tsx` (server, metadata) + `CheckEligibilityClient.tsx` (client). Adds proper canonical.
- **Hero title:** "Check Your Eligibility for Compensation" → "See if you may qualify for compensation"
- **Honest framing bar** just under the hero explains what the form actually is.
- **"What Happens Next?" block** rewritten. Removed "our legal team," removed "at no upfront cost." Replaces with: matched with an *independent Canadian lawyer*, initial consultation *typically* free, confirm all fee terms directly, "you are never obligated to retain."
- **Contact section** at the bottom — phone number removed; email + privacy note.

### Compensation page (`app/compensation/page.tsx`) — full rewrite
This was the biggest Phase-1 item. New page:
- **Editorial framing bar** explicitly disclaims prediction.
- **Three-path model:** Workers' Compensation, Asbestos Trust Funds, Civil Claims.
- **Provincial WCB table** with direct links to every board's official benefit-schedule page (WorkSafeBC, WCB Alberta, WCB Saskatchewan, WCB Manitoba, WSIB, CNESST, WorkSafeNB, WCB Nova Scotia, WCB PEI, WorkplaceNL).
- **Trust-funds explanation** — TDPs, scheduled values, payment percentages, PACER pointer.
- **"What we won't tell you"** section — explains *why* we refuse to publish typical settlement figures (Competition Act, law-society rules, difference between US and Canadian mechanics).
- **Sources block** at the bottom — Health Canada, CCOHS, CAREX, Canadian Cancer Society.

### Disease pages (mesothelioma, lung cancer, asbestosis, laryngeal, pleural, ovarian, health-risks)
- **Bottom CTA disclaimer strings replaced.** All variants of "No upfront fees • Confidential consultation • Experienced legal team" and the "Contingency basis • Maximum compensation pursued" line are gone.
- **"Take Action Today"** bodies: `entitled to significant compensation` → `may be eligible for compensation under provincial workers' compensation, asbestos trust funds, or civil claims`; `Don't wait—legal time limits apply` → `Provincial deadlines apply`.
- **CTAs:** `Check Your Eligibility` → `See if you may qualify`; `Free Consultation` → `Free initial consultation`.
- FAQ page: `Call Now: 1-800-ASBESTOS` → `Contact us`; "experienced legal team" → "a lawyer who handles asbestos claims"; final CTA rewritten with honest framing.

### Blog page (`app/blog/page.tsx`) — full rewrite
- **The "$2.3M Success Story" case study is deleted.** So is "Dr. Sarah Mitchell" and the other invented authors.
- The "Success Stories" category is gone.
- The page now lists 6 planned Canadian-specific guides (WSIB, WorkSafeBC, home asbestos identification, VAC, BC shipyards, Quebec mines), each marked "In research," honestly disclosing there's nothing published yet.
- Coming-soon buttons are disabled; no dead links, no fake author bylines.

### New trust / identity pages
- `app/about/page.tsx` — "About us"
- `app/disclaimer/page.tsx` — "Not a law firm" (linked from the header strip)
- `app/how-we-make-money/page.tsx` — revenue disclosure, referral-vs-advertising language
- `app/editorial-policy/page.tsx` — sources list, review cadence, correction process + correction log stub
- `app/privacy/page.tsx` — PIPEDA-aligned, honest about the fact the form collects health info and it is shared with a partner firm on consent

### Root metadata & structured data (`app/layout.tsx`)
- `metadataBase` set to `https://www.asbestosexposure.ca` (the plan's chosen canonical host).
- Title template, description, OpenGraph, Twitter card, robots directives.
- **Organization + WebSite JSON-LD** in the `<head>`. Deliberately NOT `LegalService` or `Attorney`.
- Old title `"Asbestos Legal Help - Get Compensation for Asbestos Exposure"` gone.

### Sitemap + robots
- `app/sitemap.ts` — every canonical route on the site, priorities, changeFrequency.
- `app/robots.ts` — allow `/`, disallow `/api/` and `/_next/`, sitemap URL, host directive.

### Next.js config (`next.config.mjs`)
- Removed the invalid `experimental.appDir` flag (App Router is default in Next 14+).
- **Re-enabled image optimization** (previously `unoptimized: true`, hurting Core Web Vitals). AVIF + WebP formats configured.
- Added `poweredByHeader: false` and `reactStrictMode: true`.
- **Added platform-level non-www → www 301 redirect.**
- Response headers now include HSTS, Referrer-Policy, and Permissions-Policy in addition to the existing content-type / frame headers.

### `vercel.json`
- Region moved to `yyz1` (Toronto) — Canadian audience served from Canadian region.
- Redundant self-rewrite removed.
- Non-www → www redirect declared at the Vercel edge as well.

### `page-hero.tsx`
The shared hero was rewritten to accept the `backgroundImage`, `icon`, `iconText`, and `className` props that pages have been passing to it but that the component was silently ignoring. Backwards-compatible with the two-column layout.

---

## What still needs your action

These are all in the plan under items I cannot decide for you.

### Immediate (this week)
1. **Book the provincial law-society advertising-compliance consult.** This is the single most important thing on the list. It defines what you can do next, especially the referral-vs-advertising structure in §1.7. Nothing further should be launched without it.
2. **Decide on the phone number question.** Right now the site has no phone number — the honest option. If you want one:
   - Publish a real number you actually answer, with published hours and an honest voicemail script, or
   - A partner firm's number, displayed as theirs and clearly labelled.
3. **Fill in the About page operator details.** The `/about` page currently has a placeholder paragraph about who operates the site. Replace it with your (or your business's) real name, city/province, and how to contact you. Google treats YMYL sites with hidden operators as less trustworthy, and you can't get to E-E-A-T without this.
4. **Check that the file at `app/check-eligibility/CheckEligibilityClient.tsx`** actually submits leads somewhere real. It currently does `console.log`. Wire it into a real email/CRM before promotion — see the plan's discussion of PIPEDA consent flows.

### Short-term (next 2–4 weeks)
5. **Source the specific health statistics.** The plan calls out three that need named sources: `235,000 exposed`, `472 deaths`, `2,300+ annual deaths`. The current homepage does not use these numbers (I removed the sections that did), but if you want to publish them, the sources are:
   - CAREX Canada (occupational-exposure estimates)
   - Statistics Canada (mortality)
   - Public Health Agency of Canada (annual disease burden)
6. **Write the provincial-mechanics pages.** The compensation page links out to every provincial board, but Phase 3 in the plan is to write your own province-by-province claim-mechanics pages (WSIB Form 6/7, WorkSafeBC occupational-disease policy, etc.). These are the pages Google *will* rank for you — because nobody else has written them.
7. **Write the occupational-history pages** (BC shipyards, Quebec mines, railway shops, Cape Breton mining, veterans/CAF exposure). Each of these can rank on its own long-tail keyword set.
8. **Get one medical review** — even a single named Canadian occupational-health or oncology reviewer for the disease pages. The reviewer's name + date on the page is worth more than fifty backlinks for a YMYL page.

### Technical (do after copy is right, before promotion)
9. **Search Console:**
   - Add and verify the `www.asbestosexposure.ca` property.
   - Submit `https://www.asbestosexposure.ca/sitemap.xml`.
   - Check coverage report for **manual actions** first (given the previous fabricated-testimonial content in the vertical, this is a real risk).
10. **Bing Webmaster Tools** — verify your real token. There is no `BING_VALIDATION_TOKEN` placeholder left in the current codebase, so you're safe to add the real token via a proper metadata mechanism (add a `verification` field to the `Metadata` object in `app/layout.tsx` when you have the token).
11. **Optimize hero images.** The `public/images/` folder still has `.png` versions of hero images. Convert `hero-asbestos.png`, `industrial-worker.png`, and the disease heroes to WebP or AVIF and update the image references. `next.config.mjs` now enables Next.js image optimization, so if you use the `<Image>` component you get this automatically for free — but the disease pages use `backgroundImage` CSS, which does not go through the optimizer.
12. **Run Screaming Frog (free tier)** on the site once it's deployed. Verify:
    - Every canonical points to the www version.
    - No redirect chains after the www change.
    - No orphans.
    - No 404s from internal links (the header CTA link `/check-eligibility` and all the footer links have been checked — but a full crawl catches anything I missed in the disease pages).
13. **Lighthouse / PageSpeed** on the homepage, mesothelioma page, and eligibility form. All were compromised by `unoptimized: true` and inline `motion` on every card. Config is fixed; images are the remaining win.

### Content debts I marked but did not fix
- Every existing disease page still has decorative "framer-motion" animations everywhere. That's fine, but it can be simplified when you rewrite the medical content properly. The bottom CTAs are now clean; the top medical copy is largely unchanged and should be sourced.
- The FAQ page's answer copy has softened language now (my edits) but the specific claim answers are still generic. Source each with the applicable WCB or trust-fund reference.
- The check-eligibility form submits nowhere (see #4 above).

---

## What was deliberately NOT done

- **No provincial-mechanics pages created yet.** These are Phase 3 in the plan and require real research per province — I did not want to publish thin placeholders (which is exactly the doorway-page pattern that gets sites penalised in this vertical).
- **No abatement/testing contractor directory built yet.** Tier 3 monetization from the plan; ready to add whenever you want.
- **No lawyer-advertising templates written yet.** Better done after your law-society consult sets the parameters.
- **The `app/check-eligibility/CheckEligibilityClient.tsx` form submission is unchanged.** Wire it into a real backend (email, resend, a database, whatever you use) — I don't have credentials.
- **Google Analytics component (`components/google-analytics.tsx`) still exists but is not wired into the layout.** Add it to `app/layout.tsx` when you have the GA ID and have made the choice between GA and a more privacy-friendly Canadian option (see privacy policy).

---

---

## Round 2 additions (this session)

### New pages
- **`/terms`** — full Terms of Service. Plain-language, Canadian. Note: the governing province is set to BC by default with an inline comment reminding you to change it once your business address is confirmed.
- **`/asbestos-testing`** — full-length homeowner + worker guide: when to test, sample types (bulk/air/dust), lab methods (PLM/PCM/TEM), typical Canadian costs and turnaround, CALA accreditation, DIY sampling protocol, reading a report, what to do after a positive result. Includes an **advertising-partner slot** for a mail-in test kit; the CTA currently points at `/contact?subject=asbestos-testing-partner-request` so you can capture interest until you have a real affiliate URL. When you drop in the affiliate URL, keep `rel="sponsored nofollow"` and the "Advertising partner" disclosure above the button.

Both are added to the sitemap, footer, and header nav.

### Forms are now live
- **`/api/contact`** and **`/api/eligibility`** route handlers using Resend.
- **Consent checkbox** added to the eligibility form (unchecked by default, blocks submit, records ISO timestamp).
- **Honeypot field** on both forms.
- **Rate limiting**: 5 contact/10min per IP, 3 eligibility/hour per IP (in-memory; fine for launch, swap to Upstash later).
- **Reader confirmation email** sent after eligibility submission.
- **Partner-firm forward** is disabled by default (`MAIL_TO_PARTNER_FIRM` empty) — you review each lead in `MAIL_TO_INTERNAL` and forward manually until you have a written advertising agreement.

### Environment variables you need to set in Vercel
```
RESEND_API_KEY=re_...
MAIL_FROM="AsbestosExposure.ca <no-reply@asbestosexposure.ca>"
MAIL_TO_INTERNAL=info@asbestosexposure.ca         # your Zoho inbox
MAIL_TO_PARTNER_FIRM=                              # leave empty for now
```

### Resend + Zoho setup, in order
1. In **Zoho Mail**: set up `info@asbestosexposure.ca` (or your chosen alias) on the `asbestosexposure.ca` domain. Add the Zoho MX + SPF + DKIM records to your DNS.
2. In **Resend**: add `asbestosexposure.ca` as a sending domain. Resend will give you a second SPF and a DKIM CNAME. Add both to DNS (they coexist with the Zoho ones — SPF combines with `include:`).
3. Verify both in each dashboard. Zoho handles inbound + reply mail; Resend handles the outbound transactional mail from the forms.
4. Copy your Resend API key into Vercel env vars (all three environments — Production, Preview, Development).
5. Set `MAIL_FROM` to a sender that lives on your verified Resend domain, e.g. `no-reply@asbestosexposure.ca`.

### Tracking pixels
- The unused `components/google-analytics.tsx` file has been deleted. No third-party tracking scripts run on the site.
- If you want analytics later, install Plausible (Canadian-hosted option: `plausible.io/self-hosted` or their EU cloud) with a single script in `app/layout.tsx`.

---

## Round 3 additions (major content build)

Based on competitive analysis of AsbestosCanada.com — a small-traffic site (~189 organic visits/mo, buying ~700 more from Google Ads) that ranks weakly on high-volume Canadian informational queries. We're targeting those gaps with 11 new content pages, each 1,500–3,000 words, sourced, and dated.

### High-volume informational (Tier A — target big keyword gaps)
- **`/asbestos-ban-canada`** — targets "when was asbestos banned in canada" (SV 1,000) and the whole 2,000+ SV cluster. Full timeline, 2018 Regs (SOR/2018-196), exemptions, provincial rules, homeowner + compensation implications. FAQ schema for featured-snippet capture.
- **Enhanced `/asbestosis`** — inserted definitional intro block right below the hero targeting "asbestosis meaning" (SV 2,400) and "asbestosis" (SV 1,300). Added a Canadian WCB presumptive-coverage table.
- **`/asbestos-in-your-home`** — homeowner hub. Timeline by decade + 20 common asbestos-containing materials in Canadian homes. Feeds testing + product-specific pages. Links to CMHC and Health Canada.

### Homeowner conversion (Tier D — feed testing + abatement affiliate)
- **`/vermiculite-zonolite-insulation`** — huge underserved query. Libby MT contamination, CHIP program history, Zonolite Attic Insulation Trust, identification and safe-handling guidance.
- **`/popcorn-ceiling-asbestos`** — Canadian era guidance, DIY sampling protocol, three-way decision (leave / encapsulate / abate), cost ranges.
- **`/asbestos-removal-cost-canada`** — 13-row cost table by material with Canadian provincial context. What actually changes the price. Ends with **abatement-partner advertising slot** (CTA points at `/contact?subject=abatement-quote-request` until you have a real partner).

### Occupational history (Tier B — validated by competitor's Baie Verte ranking pos 4)
- **`/thetford-mines-asbestos`** — Quebec's asbestos capital. 1876–2011 timeline, occupations, secondary exposure, 1949 Asbestos Strike context, CNESST path.
- **`/baie-verte-mine-asbestos`** — direct competitor with AsbestosCanada's ranked page. NL / Advocate Mines, 1978 dust-control strike, WorkplaceNL path.
- **`/bc-shipyards-asbestos`** — Burrard, Yarrows, Victoria Shipyards. WWII → 1980s. Trades exposed, RCN naval exposure, WorkSafeBC + Veterans Affairs paths.

### Provincial claim mechanics (Tier C — highest-intent lead pages)
- **`/wsib-asbestos-claim`** — Ontario. Forms 6/7/8, Policy 23-02-01, presumptive coverage, benefit types, WSIAT appeals, deadlines.
- **`/worksafebc-asbestos-claim`** — BC. RSCM policy, presumption mechanics, benefits, Review Division + WCAT appeals, Workers' Advisers Office pointer.
- **`/cnesst-asbestos-claim`** — Quebec. LATMP + Annex I, CMPP process, benefits, TAT-SST appeals.

### Site wiring
- All 11 pages added to `sitemap.ts`.
- Footer expanded from 4 columns to 5, now surfacing every new page in one of four content clusters (Health / Homeowner+Testing / Compensation+Claims / About).
- Every page has: proper `<title>`, canonical URL, OpenGraph metadata, Article + FAQ schema where applicable, "last reviewed" date via the new `<ArticleMeta>` component, and a sources block at the bottom.
- Every page follows the honest-identity rules — "may qualify," "typically free consultation," "confirm fees directly," "we are not a law firm."

### What to expect
These pages target ~8,000+ combined monthly searches on Canadian queries where AsbestosCanada.com either doesn't rank or sits at positions 20–45. New pages take 2–8 weeks to first-index and 3–6 months to climb. Realistic organic-traffic ceiling for this batch alone, over 6–12 months: 500–2,000 visits/month combined. Higher if we get one or two named medical reviewers on the disease pages and unblock the E-E-A-T signal.

### Next-highest ROI pages to add (when time permits)
- `/vinyl-asbestos-floor-tiles` — SV 200+, homeowner intent
- `/asbestos-cement-siding-transite` — SV 100+, homeowner + abatement
- `/cape-breton-steel-asbestos` — occupational (Sydney Steel, coal)
- `/cn-cp-railway-asbestos` — occupational (huge former-worker cohort)
- `/veterans-affairs-asbestos-claim` — VAC route (naval + army)
- `/pleural-plaques-canada` — supports the pleural-disease page
- `/mesothelioma-life-expectancy` — sensitive, but very high SV
- Provincial mechanics: WCB Alberta, WorkSafeSK, WCB Manitoba (in order of workforce)

### Component added
- **`components/article-meta.tsx`** — shared byline / last-reviewed / editorial-policy link block, used at the top of every new content page. Ready to accept a named medical reviewer via the `reviewer` prop once you have one.

---

## How to run this

```bash
cd "C:\Users\danca\Projects\Asbestos Exposure Rebuild"
npm install
npm run dev
# then open http://localhost:3000
```

To deploy:
- The `vercel.json` targets the Toronto region (`yyz1`).
- Set `www.asbestosexposure.ca` as the primary domain in Vercel; the naked `asbestosexposure.ca` redirect is already declared in both `next.config.mjs` and `vercel.json`.
- Add real environment variables (contact form backend, analytics ID) before production promotion.
