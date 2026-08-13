import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Editorial policy — AsbestosExposure.ca",
  description:
    "How AsbestosExposure.ca researches, sources, reviews, and corrects its content. Sources, dating conventions, and correction process.",
  alternates: { canonical: "https://www.asbestosexposure.ca/editorial-policy" },
}

export default function EditorialPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Editorial policy</h1>
          <p className="text-lg md:text-xl text-blue-100">
            How we research, source, review, and correct the information on this site.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <h2>Primary sources</h2>
          <p>Our default sources, in rough order of use:</p>
          <ul>
            <li>
              <strong>Canadian government and Crown agencies:</strong> Health Canada, Public Health Agency of Canada,
              Statistics Canada, provincial workers&rsquo; compensation boards (WorkSafeBC, WCB Alberta, WSIB, CNESST
              and others), Veterans Affairs Canada.
            </li>
            <li>
              <strong>Canadian medical bodies:</strong> Canadian Cancer Society, Canadian Centre for Occupational
              Health and Safety (CCOHS), Canadian Medical Association Journal, provincial cancer agencies.
            </li>
            <li>
              <strong>Canadian occupational-exposure research:</strong> CAREX Canada, Institute for Work &amp;
              Health.
            </li>
            <li>
              <strong>International references where they are the authoritative source:</strong> IARC Monographs,
              World Health Organization, US National Cancer Institute (for treatment mechanics only).
            </li>
            <li>
              <strong>Trust fund documents:</strong> each trust&rsquo;s published Trust Distribution Procedure,
              obtained from US federal court (PACER) records or from the Delaware Claims Processing Facility.
            </li>
          </ul>

          <h2>What we do not use</h2>
          <ul>
            <li>Marketing pages of US law firms (they are commonly cited by AI-generated pages we&rsquo;ve reviewed &mdash; and their figures do not apply to Canada).</li>
            <li>Anonymous message-board case studies or advocacy sites without underlying primary sources.</li>
            <li>Anecdotes we cannot verify.</li>
          </ul>

          <h2>Case studies and testimonials</h2>
          <p>
            We do not publish invented case studies, invented testimonials, or invented settlement figures. Where we
            reference a real reported case (for example, a Supreme Court of Canada decision), we cite the case name,
            citation, and a link.
          </p>

          <h2>Dating and review</h2>
          <p>
            Every content page carries a &ldquo;last reviewed&rdquo; date. When we substantively update a page, we
            update the date and note the change here. Medical pages are re-reviewed at least once every 12 months.
          </p>

          <h2>Medical review</h2>
          <p>
            Where a page discusses diagnosis, prognosis, or treatment mechanics, we intend to have it reviewed by a
            Canadian occupational-health or oncology professional and to name the reviewer on the page. Pages that
            have not yet been medically reviewed carry a visible note stating that.
          </p>

          <h2>Corrections process</h2>
          <p>
            Spotted an error? Please email{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a> with the URL and the correction
            requested. We reply within 2 business days. Substantive corrections are logged below.
          </p>

          <h2>Corrections log</h2>
          <p className="text-sm text-slate-600">
            <em>
              No corrections logged yet. This section will list any substantive fact corrections we make, with the
              URL, the original text, the corrected text, and the date.
            </em>
          </p>

          <p className="text-sm text-slate-500 mt-8">
            Last reviewed: {new Date().toISOString().slice(0, 10)}
          </p>
        </div>
      </section>
    </div>
  )
}
