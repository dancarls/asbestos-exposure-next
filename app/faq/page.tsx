import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { PageHero } from "@/components/page-hero"
import Link from "next/link"
import { Phone, ArrowRight } from "lucide-react"

export const metadata = {
  title: "Frequently Asked Questions - Asbestos Exposure Information",
  description:
    "Get answers to common questions about asbestos exposure, health risks, compensation options, and legal rights in Canada.",
}

export default function FAQPage() {
  return (
    <div className="min-h-screen">
      <PageHero
        title="Frequently Asked Questions"
        subtitle="Get answers to common questions about asbestos exposure and compensation"
        imageSrc="/placeholder.svg?height=400&width=800&text=FAQ"
        imageAlt="Frequently Asked Questions about asbestos exposure"
      />

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Accordion type="single" collapsible className="space-y-4">
              <AccordionItem value="item-1" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  How do I know if I was exposed to asbestos?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>
                    Asbestos exposure typically occurred in workplaces before the 1980s. Common exposure sites include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Construction and renovation sites</li>
                    <li>Shipyards and naval facilities</li>
                    <li>Manufacturing plants</li>
                    <li>Power plants and refineries</li>
                    <li>Schools and public buildings built before 1980</li>
                    <li>Automotive repair shops</li>
                    <li>Mining operations</li>
                  </ul>
                  <p>
                    If you worked in these environments or lived with someone who did, you may have been exposed to
                    asbestos fibers.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-2" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  What are the early signs of asbestos-related diseases?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>
                    Asbestos-related diseases often don't show symptoms until 20-50 years after exposure. Early warning
                    signs may include:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Shortness of breath during normal activities</li>
                    <li>Persistent dry cough</li>
                    <li>Chest pain or tightness</li>
                    <li>Fatigue and weakness</li>
                    <li>Unexplained weight loss</li>
                    <li>Loss of appetite</li>
                    <li>Clubbing of fingertips</li>
                  </ul>
                  <p>
                    If you have a history of asbestos exposure and experience these symptoms, consult a doctor
                    immediately for proper evaluation.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-3" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  How much compensation can I receive?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>Compensation amounts vary significantly based on several factors:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Type and severity of your condition</li>
                    <li>Extent and duration of asbestos exposure</li>
                    <li>Age and life expectancy</li>
                    <li>Lost wages and earning capacity</li>
                    <li>Medical expenses and future care needs</li>
                  </ul>
                  <p>Compensation can come from multiple sources:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Workers' Compensation:</strong> Up to $200,000+ in Canada
                    </li>
                    <li>
                      <strong>Asbestos Trust Funds:</strong> Varies by case and trust fund
                    </li>
                    <li>
                      <strong>Legal Settlements:</strong> Can range from hundreds of thousands to millions
                    </li>
                    <li>
                      <strong>Veterans' Benefits:</strong> Full coverage for eligible veterans
                    </li>
                  </ul>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-4" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  Is there a time limit to file a claim?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>
                    Yes, there are strict time limits (statutes of limitations) that vary by province and type of claim:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Most provinces:</strong> 2-3 years from date of diagnosis
                    </li>
                    <li>
                      <strong>Workers' compensation:</strong> Usually 2 years from diagnosis
                    </li>
                    <li>
                      <strong>Legal claims:</strong> Varies by province (2-6 years)
                    </li>
                  </ul>
                  <p>
                    It's crucial to act quickly after diagnosis to preserve your legal rights. Don't wait - contact a
                    legal professional as soon as possible.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-5" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  What if the company I worked for is no longer in business?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>You may still be may be eligible for compensation even if your former employer is out of business:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Asbestos Trust Funds:</strong> Many bankrupt companies established trust funds
                    </li>
                    <li>
                      <strong>Insurance Companies:</strong> Former employer's insurance may still provide coverage
                    </li>
                    <li>
                      <strong>Successor Companies:</strong> Companies that acquired assets may be liable
                    </li>
                    <li>
                      <strong>Product Manufacturers:</strong> Companies that made asbestos products
                    </li>
                  </ul>
                  <p>A lawyer who handles asbestos claims can help identify all potential sources of compensation.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-6" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  Do I need a lawyer to file a claim?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>
                    While not legally required, having independent legal representation is highly recommended because:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>Asbestos cases are complex and require specialized knowledge</li>
                    <li>Multiple compensation sources may be available</li>
                    <li>Legal deadlines must be met</li>
                    <li>Evidence gathering requires expertise</li>
                    <li>Insurance companies often try to minimize payouts</li>
                  </ul>
                  <p>Most asbestos lawyers work on contingency, meaning you pay nothing unless they win your case.</p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-7" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  Can family members file a claim if their loved one has died?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>
                    Yes, family members can file wrongful death claims if their loved one died from an asbestos-related
                    disease:
                  </p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Surviving spouses</strong> can file claims for loss of companionship and support
                    </li>
                    <li>
                      <strong>Children</strong> may be may be eligible for compensation for loss of parental guidance
                    </li>
                    <li>
                      <strong>Estate representatives</strong> can pursue claims on behalf of the deceased
                    </li>
                  </ul>
                  <p>
                    Time limits still apply to wrongful death claims, so it's important to act quickly after a loved
                    one's passing.
                  </p>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="item-8" className="border rounded-lg px-6">
                <AccordionTrigger className="text-left text-lg font-semibold">
                  What evidence do I need for my claim?
                </AccordionTrigger>
                <AccordionContent className="text-gray-600 space-y-4">
                  <p>Important evidence for your asbestos claim includes:</p>
                  <ul className="list-disc pl-6 space-y-2">
                    <li>
                      <strong>Medical records:</strong> Diagnosis, pathology reports, imaging studies
                    </li>
                    <li>
                      <strong>Employment history:</strong> Job records, union membership, coworker testimony
                    </li>
                    <li>
                      <strong>Product identification:</strong> Specific asbestos products you were exposed to
                    </li>
                    <li>
                      <strong>Military records:</strong> For veterans with service-related exposure
                    </li>
                    <li>
                      <strong>Witness statements:</strong> From coworkers or family members
                    </li>
                  </ul>
                  <p>
                    Don&rsquo;t worry if you don&rsquo;t have all this information &mdash; a lawyer who handles
                    asbestos claims can help gather the necessary evidence.
                  </p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Still have questions?</h2>
          <p className="text-lg mb-6 max-w-2xl mx-auto">
            Send us a note or use our short questionnaire to be connected with an independent Canadian lawyer who
            handles asbestos and mesothelioma claims.
          </p>
          <p className="text-sm text-blue-100 mb-8 max-w-2xl mx-auto">
            Lawyers in our network typically offer a free initial consultation. Confirm all fee terms directly with
            any lawyer you retain. We are not a law firm.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/check-eligibility">
              <Button size="lg" className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold px-8">
                See if you may qualify <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/contact">
              <Button
                size="lg"
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-blue-700 bg-transparent"
              >
                Contact us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
