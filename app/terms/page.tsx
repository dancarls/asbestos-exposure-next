import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Terms of Service — AsbestosExposure.ca",
  description:
    "The terms that govern your use of AsbestosExposure.ca — an independent Canadian information resource. Not a law firm. Not legal advice.",
  alternates: { canonical: "https://www.asbestosexposure.ca/terms" },
}

/**
 * Terms of Service.
 *
 * Written for a small independent Canadian information site that connects
 * readers with third-party lawyers. It is deliberately plain-language and
 * defensive: broad disclaimers of warranties, limitation of liability capped
 * at the greater of $100 or amounts paid, indemnity for user-supplied
 * content, and Canadian jurisdiction. Have this reviewed by a Canadian
 * lawyer before relying on it; nothing on this page is legal advice from
 * AsbestosExposure.ca.
 */
export default function TermsPage() {
  const lastReviewed = new Date().toISOString().slice(0, 10)

  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-lg md:text-xl text-blue-100">
            The rules that govern your use of AsbestosExposure.ca. Please read them before using the site.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <p className="text-sm text-slate-500">
            Effective date: {lastReviewed}. Last reviewed: {lastReviewed}.
          </p>

          <h2>1. Who these terms are between</h2>
          <p>
            These Terms of Service (&ldquo;<strong>Terms</strong>&rdquo;) are a legal agreement between you
            (&ldquo;<strong>you</strong>&rdquo;) and AsbestosExposure.ca (&ldquo;<strong>we</strong>,&rdquo;
            &ldquo;<strong>us</strong>,&rdquo; &ldquo;<strong>our</strong>&rdquo;), the operator of the website at{" "}
            <a href="https://www.asbestosexposure.ca">https://www.asbestosexposure.ca</a> (the &ldquo;
            <strong>Site</strong>&rdquo;). By accessing or using the Site, submitting a form on the Site, or
            otherwise communicating with us through the Site, you agree to these Terms. If you do not agree, do not
            use the Site.
          </p>

          <h2>2. What the Site is &mdash; and what it is not</h2>
          <p>
            AsbestosExposure.ca is an <strong>independent Canadian information resource</strong> that publishes
            plain-language content about asbestos exposure, asbestos-related disease, workers&rsquo; compensation,
            and how to find a lawyer who handles asbestos and mesothelioma claims.
          </p>
          <p>
            <strong>We are not a law firm.</strong> We do not provide legal services, legal advice, or legal opinions.
            We do not represent clients. Reading the Site or submitting a form on the Site does not create a
            lawyer&ndash;client relationship between you and us or between you and any lawyer advertised on the Site.
            A lawyer&ndash;client relationship can only be formed by a written retainer with a lawyer.
          </p>
          <p>
            <strong>We are not medical professionals.</strong> Nothing on the Site is medical advice, diagnosis, or
            treatment. See a physician about symptoms, testing, or a diagnosis.
          </p>

          <h2>3. Eligibility</h2>
          <p>
            You must be at least 18 years old (or the age of majority in your province or territory of residence,
            whichever is higher) to use the Site or submit any form. The Site is intended for residents of Canada; if
            you access it from another country, you do so on your own initiative and are responsible for compliance
            with local laws.
          </p>

          <h2>4. Information on the Site</h2>
          <p>
            We try to keep the Site accurate and up to date. Every content page shows a &ldquo;last reviewed&rdquo;
            date and links to primary sources. Even so:
          </p>
          <ul>
            <li>Laws, benefit schedules, trust-fund payment percentages, and medical guidance change.</li>
            <li>Statements on the Site are general information and do not account for your specific circumstances.</li>
            <li>
              We are not responsible for outcomes, decisions, or actions taken in reliance on the Site. See{" "}
              <Link href="/disclaimer">our disclaimer</Link> for the full statement.
            </li>
          </ul>

          <h2>5. Lawyer referrals</h2>
          <p>
            If you consent through our questionnaire, we may share your information with an independent Canadian law
            firm in our advertising network so that firm can contact you for an initial consultation. That firm is
            independent of us. We do not employ, supervise, or share fees with any lawyer.
          </p>
          <ul>
            <li>You are never obligated to retain a lawyer we introduce.</li>
            <li>Any lawyer&ndash;client relationship is between you and the lawyer, on terms you agree with them.</li>
            <li>
              We receive advertising fees from law firms, structured as advertising and not as a share of any legal
              recovery. See <Link href="/how-we-make-money">How we make money</Link>.
            </li>
            <li>
              Complaints about a specific lawyer or law firm should be directed to the law society in that
              firm&rsquo;s province. Complaints about the Site or a referral experience can be sent to{" "}
              <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>.
            </li>
          </ul>

          <h2>6. Your submissions</h2>
          <p>When you send us information through a form, email, or other means, you confirm that:</p>
          <ul>
            <li>The information you provide is true and complete to the best of your knowledge.</li>
            <li>You have the right to share the information (including any information about others).</li>
            <li>
              You consent to our handling of the information as described in our{" "}
              <Link href="/privacy">Privacy Policy</Link>, including sharing your questionnaire information with a
              law firm in our network if you have opted in.
            </li>
          </ul>
          <p>
            You grant us a non-exclusive, worldwide, royalty-free licence to use the information you submit only for
            the purposes described in our Privacy Policy. We will not sell your information.
          </p>

          <h2>7. Acceptable use</h2>
          <p>You agree not to:</p>
          <ul>
            <li>Use the Site to submit false, misleading, defamatory, or unlawful content.</li>
            <li>Impersonate any person or misrepresent your relationship to another person whose information you submit.</li>
            <li>Attempt to interfere with, disable, or reverse-engineer any part of the Site.</li>
            <li>Use automated tools (bots, scrapers) to collect information from the Site without our written consent.</li>
            <li>Use the Site in a way that violates applicable law or the rights of any person.</li>
          </ul>

          <h2>8. Intellectual property</h2>
          <p>
            All content on the Site &mdash; text, layout, graphics, structure, and code &mdash; is owned by us or our
            licensors and is protected by Canadian and international copyright and trademark law. You may view and
            print pages for personal, non-commercial use. Any other reproduction, republication, or commercial use
            requires our prior written permission.
          </p>
          <p>
            You may link to the Site&rsquo;s public pages using accurate descriptions and without implying any
            affiliation, endorsement, or sponsorship that does not exist.
          </p>

          <h2>9. Third-party content and links</h2>
          <p>
            The Site links to third-party websites (workers&rsquo; compensation boards, medical bodies, government
            resources, law firms, testing labs, and others). We do not control third-party sites and are not
            responsible for their content, practices, or policies. Following a third-party link is at your own risk.
          </p>
          <p>
            Some links on the Site are advertising or affiliate links. Where we receive compensation for a link, we
            disclose that on the page or in the relevant section. See <Link href="/how-we-make-money">How we make money</Link>.
          </p>

          <h2>10. Disclaimer of warranties</h2>
          <p>
            <strong>
              The Site and all information on it are provided &ldquo;as is&rdquo; and &ldquo;as available,&rdquo;
              without any warranty of any kind, express or implied.
            </strong>{" "}
            To the maximum extent permitted by law, we disclaim all warranties, including warranties of
            merchantability, fitness for a particular purpose, non-infringement, accuracy, completeness, and
            uninterrupted availability. We do not warrant that the Site will be secure or error-free, that any
            information will be current, or that any lawyer, contractor, or lab we mention will meet your needs.
          </p>

          <h2>11. Limitation of liability</h2>
          <p>
            To the maximum extent permitted by applicable law:
          </p>
          <ul>
            <li>
              We will not be liable for any indirect, incidental, special, consequential, exemplary, or punitive
              damages arising out of or related to your use of the Site &mdash; including lost profits, lost
              opportunities, lost data, or loss of goodwill &mdash; even if we have been advised of the possibility
              of those damages.
            </li>
            <li>
              Our total aggregate liability to you for all claims arising out of or related to the Site is limited
              to the greater of (a) one hundred Canadian dollars (CAD $100), or (b) the amounts, if any, you have
              paid to us in the twelve months preceding the claim.
            </li>
            <li>
              Nothing in these Terms excludes or limits liability that cannot be excluded or limited under
              applicable law (for example, liability for fraud or for personal injury caused by our negligence to the
              extent Canadian law does not allow it to be limited).
            </li>
          </ul>

          <h2>12. Indemnity</h2>
          <p>
            You agree to indemnify, defend, and hold harmless AsbestosExposure.ca and its operator, officers, and
            contractors from and against any claims, losses, liabilities, damages, and expenses (including
            reasonable legal fees) arising out of or related to:
          </p>
          <ul>
            <li>Your use of the Site;</li>
            <li>Any information you submit through the Site;</li>
            <li>Your breach of these Terms; or</li>
            <li>Your violation of any law or the rights of any third party.</li>
          </ul>

          <h2>13. Modifications</h2>
          <p>
            We may change the Site or these Terms at any time. When we make material changes to these Terms, we
            update the &ldquo;Effective date&rdquo; above and, where practical, post a notice on the Site. Your
            continued use of the Site after a change means you accept the updated Terms.
          </p>

          <h2>14. Suspension and termination</h2>
          <p>
            We may suspend or terminate your access to the Site at any time, with or without notice, if we
            reasonably believe you have violated these Terms or applicable law, or if we discontinue any feature.
            Sections that by their nature should survive termination will survive (including Sections 8, 10, 11, 12,
            and 15).
          </p>

          <h2>15. Governing law and disputes</h2>
          <p>
            These Terms are governed by the laws of the Province of British Columbia and the federal laws of Canada
            applicable in that province (or, if the operator relocates, the laws of the operator&rsquo;s home
            province at the time of the dispute), without regard to conflict-of-law rules. The parties submit to the
            exclusive jurisdiction of the courts of that province, subject to any right you have under consumer-
            protection law in your own province.
          </p>
          <p className="text-sm text-slate-500">
            <em>
              Site operator: fill in the governing province above once your registered business address is confirmed;
              default set to British Columbia pending confirmation.
            </em>
          </p>

          <h2>16. Complaints and contact</h2>
          <p>
            If you have a complaint about the Site, a piece of content, or a referral, please contact us first at{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>. We will acknowledge within 2
            business days and respond substantively within 15 business days.
          </p>
          <p>
            You may also complain to the Office of the Privacy Commissioner of Canada if you believe we have
            mishandled personal information &mdash; see our <Link href="/privacy">Privacy Policy</Link> for
            details.
          </p>

          <h2>17. Severability and entire agreement</h2>
          <p>
            If any part of these Terms is held to be invalid or unenforceable, the remaining parts continue in
            effect. These Terms, together with our <Link href="/privacy">Privacy Policy</Link>,{" "}
            <Link href="/disclaimer">Disclaimer</Link>, and <Link href="/editorial-policy">Editorial Policy</Link>,
            are the entire agreement between you and us regarding the Site and supersede any prior agreements on
            the subject.
          </p>

          <p className="text-sm text-slate-500 mt-8">Last reviewed: {lastReviewed}.</p>
        </div>
      </section>
    </div>
  )
}
