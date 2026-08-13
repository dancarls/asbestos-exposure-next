import Link from "next/link"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Privacy policy — AsbestosExposure.ca",
  description:
    "How AsbestosExposure.ca collects, uses, and shares personal information — including sensitive health information provided through the eligibility questionnaire. PIPEDA-aligned.",
  alternates: { canonical: "https://www.asbestosexposure.ca/privacy" },
}

/**
 * Privacy policy.
 *
 * This is intentionally accurate about the fact that the eligibility form
 * collects health information, and it names the disclosure to partner law
 * firms. PIPEDA-aligned. Not a substitute for a legal review — but it does
 * not pretend to be one.
 */
export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white">
      <section className="bg-gradient-to-br from-slate-800 to-blue-800 text-white py-16 md:py-20">
        <div className="container mx-auto px-4 max-w-4xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Privacy policy</h1>
          <p className="text-lg md:text-xl text-blue-100">
            How AsbestosExposure.ca collects, uses, and shares personal information &mdash; including sensitive health
            information you provide through our eligibility questionnaire.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 max-w-3xl prose prose-slate">
          <h2>Who this policy applies to</h2>
          <p>
            AsbestosExposure.ca (&ldquo;we,&rdquo; &ldquo;us&rdquo;) is an independent Canadian information resource.
            This policy applies to personal information you provide through the site &mdash; including through our
            eligibility questionnaire and contact form &mdash; and to information we collect automatically when you
            visit the site.
          </p>
          <p>
            We are a Canadian organisation and we follow the requirements of the federal{" "}
            <em>Personal Information Protection and Electronic Documents Act</em> (PIPEDA) and the applicable
            provincial equivalents.
          </p>

          <h2>Information you give us</h2>
          <p>Depending on what you choose to send us, we may collect:</p>
          <ul>
            <li>
              <strong>Contact details:</strong> name, email, phone number, and the province you live in.
            </li>
            <li>
              <strong>Exposure information:</strong> the industries you worked in, when, and where; whether you had
              secondary exposure through a family member; whether you served in the military.
            </li>
            <li>
              <strong>Health information:</strong> whether you have been diagnosed with an asbestos-related disease,
              and what your symptoms are.
            </li>
            <li>
              <strong>Anything else you choose to write in the &ldquo;additional information&rdquo; field.</strong>
            </li>
          </ul>
          <p>
            Health and diagnosis information is sensitive personal information under PIPEDA. We treat it accordingly.
          </p>

          <h2>Information we collect automatically</h2>
          <p>
            When you visit the site we automatically receive standard web-server information: your IP address, your
            browser and device type, the page you arrived from, and the pages you view. We may use analytics tools
            (such as a Canadian-hosted analytics service) that record this information in aggregate to help us improve
            the site. Analytics data does not include your health or exposure information.
          </p>

          <h2>How we use the information</h2>
          <p>We use the information you send us to:</p>
          <ul>
            <li>Reply to your enquiry.</li>
            <li>
              With your consent, share your questionnaire answers with an independent Canadian lawyer in our network
              who handles asbestos and mesothelioma claims, so that they can contact you for an initial consultation.
            </li>
            <li>Understand which content is helpful (aggregated analytics only).</li>
            <li>Meet our legal obligations.</li>
          </ul>

          <h2>Who we share it with</h2>
          <p>We share personal information with:</p>
          <ul>
            <li>
              <strong>An independent Canadian law firm you have consented to be matched with.</strong> If you submit
              the eligibility questionnaire and consent to being matched, we share your answers with one Canadian law
              firm that handles asbestos and mesothelioma cases. That firm may then contact you.
            </li>
            <li>
              <strong>Our service providers</strong> (for example, our email host and analytics provider), under
              contracts that require them to protect the information and use it only on our instructions.
            </li>
            <li>
              <strong>Anyone we are legally required to share it with</strong> (for example, in response to a valid
              court order).
            </li>
          </ul>
          <p>
            We do <strong>not</strong> sell personal information, and we do not share it with lead marketplaces or
            advertising networks that could resell it.
          </p>

          <h2>Your consent</h2>
          <p>
            Submitting a form on the site is your consent for us to use the information as described above. You can
            withdraw consent at any time by emailing{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>. Withdrawing consent may mean we
            can&rsquo;t respond to a previously-submitted enquiry.
          </p>

          <h2>How long we keep it</h2>
          <p>
            Enquiries and questionnaire submissions are retained for as long as we need them to reply and to answer
            follow-up questions, and thereafter for a limited period (typically 24 months) for record-keeping. You
            can ask us to delete your information sooner &mdash; see below.
          </p>

          <h2>Your rights (PIPEDA)</h2>
          <p>You have the right to:</p>
          <ul>
            <li>Know what personal information we hold about you.</li>
            <li>Ask us to correct information that is inaccurate or incomplete.</li>
            <li>Ask us to delete your information.</li>
            <li>Withdraw consent to further use.</li>
            <li>Complain to the Office of the Privacy Commissioner of Canada if you are not satisfied with our response.</li>
          </ul>
          <p>
            To exercise any of these rights, email{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>. We respond within 30 days.
          </p>

          <h2>Security</h2>
          <p>
            Our website is served over HTTPS. Form submissions are transmitted over an encrypted connection. We limit
            access to personal information to people who need it to do their job. No system is perfectly secure; if
            you believe your information has been compromised, please email us immediately.
          </p>

          <h2>Children</h2>
          <p>
            AsbestosExposure.ca is not directed at children. We do not knowingly collect personal information from
            children under 13. If you believe we have collected information from a child, please contact us and we
            will delete it.
          </p>

          <h2>Cookies</h2>
          <p>
            We use a small number of cookies and similar technologies to keep the site working and to measure
            aggregate traffic. We do not use advertising cookies to track you across other websites. Your browser can
            block cookies at any time; the site will continue to work.
          </p>

          <h2>Changes to this policy</h2>
          <p>
            If we change this policy, we update the &ldquo;last reviewed&rdquo; date below and note the change on our{" "}
            <Link href="/editorial-policy">editorial policy page</Link>. Significant changes will be flagged at the
            top of the page.
          </p>

          <h2>Contact</h2>
          <p>
            Privacy questions and requests:{" "}
            <a href="mailto:info@asbestosexposure.ca">info@asbestosexposure.ca</a>.
          </p>

          <p className="text-sm text-slate-500 mt-8">
            Last reviewed: {new Date().toISOString().slice(0, 10)}
          </p>
        </div>
      </section>
    </div>
  )
}
