import Link from "next/link"

/**
 * Site footer.
 *
 * 5-column layout that surfaces the site's four major content clusters
 * (health / homeowner / occupational history / provincial mechanics)
 * plus the standing "about the site" identity block. Every internal page
 * should be at most one click away from the footer.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-4">AsbestosExposure.ca</h3>
            <p className="text-gray-300 text-sm">
              Independent Canadian information about asbestos-related disease, workers&rsquo; compensation, and how
              to find a lawyer who handles these claims.
            </p>
          </div>

          <div>
            <h4 className="text-md font-semibold mb-4">Health information</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/mesothelioma" className="text-gray-300 hover:text-white">Mesothelioma</Link></li>
              <li><Link href="/lung-cancer" className="text-gray-300 hover:text-white">Lung cancer</Link></li>
              <li><Link href="/asbestosis" className="text-gray-300 hover:text-white">Asbestosis</Link></li>
              <li><Link href="/pleural-disease" className="text-gray-300 hover:text-white">Pleural disease</Link></li>
              <li><Link href="/laryngeal-cancer" className="text-gray-300 hover:text-white">Laryngeal cancer</Link></li>
              <li><Link href="/ovarian-cancer" className="text-gray-300 hover:text-white">Ovarian cancer</Link></li>
              <li><Link href="/health-risks" className="text-gray-300 hover:text-white">All health risks</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-md font-semibold mb-4">Homeowner &amp; testing</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/asbestos-in-your-home" className="text-gray-300 hover:text-white">Asbestos in your home</Link></li>
              <li><Link href="/asbestos-testing" className="text-gray-300 hover:text-white">Asbestos testing</Link></li>
              <li><Link href="/vermiculite-zonolite-insulation" className="text-gray-300 hover:text-white">Vermiculite &amp; Zonolite</Link></li>
              <li><Link href="/popcorn-ceiling-asbestos" className="text-gray-300 hover:text-white">Popcorn ceilings</Link></li>
              <li><Link href="/asbestos-removal-cost-canada" className="text-gray-300 hover:text-white">Removal cost</Link></li>
              <li><Link href="/asbestos-ban-canada" className="text-gray-300 hover:text-white">Canada&rsquo;s asbestos ban</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-md font-semibold mb-4">Compensation &amp; claims</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/compensation" className="text-gray-300 hover:text-white">Compensation overview</Link></li>
              <li><Link href="/wsib-asbestos-claim" className="text-gray-300 hover:text-white">WSIB (Ontario)</Link></li>
              <li><Link href="/worksafebc-asbestos-claim" className="text-gray-300 hover:text-white">WorkSafeBC</Link></li>
              <li><Link href="/cnesst-asbestos-claim" className="text-gray-300 hover:text-white">CNESST (Quebec)</Link></li>
              <li><Link href="/thetford-mines-asbestos" className="text-gray-300 hover:text-white">Thetford Mines</Link></li>
              <li><Link href="/baie-verte-mine-asbestos" className="text-gray-300 hover:text-white">Baie Verte Mine</Link></li>
              <li><Link href="/bc-shipyards-asbestos" className="text-gray-300 hover:text-white">BC shipyards</Link></li>
              <li><Link href="/check-eligibility" className="text-gray-300 hover:text-white">Find a lawyer</Link></li>
              <li><Link href="/faq" className="text-gray-300 hover:text-white">FAQ</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-md font-semibold mb-4">About the site</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-white">About us</Link></li>
              <li><Link href="/disclaimer" className="text-gray-300 hover:text-white">Not a law firm</Link></li>
              <li><Link href="/how-we-make-money" className="text-gray-300 hover:text-white">How we make money</Link></li>
              <li><Link href="/editorial-policy" className="text-gray-300 hover:text-white">Editorial policy</Link></li>
              <li><Link href="/contact" className="text-gray-300 hover:text-white">Contact us</Link></li>
              <li><Link href="/privacy" className="text-gray-300 hover:text-white">Privacy policy</Link></li>
              <li><Link href="/terms" className="text-gray-300 hover:text-white">Terms of service</Link></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-gray-400 space-y-3">
          <p>
            <strong className="text-gray-200">AsbestosExposure.ca is not a law firm</strong> and does not provide
            legal advice. We are an independent Canadian information resource. If you want to pursue a claim, we can
            help you find an independent, licensed Canadian lawyer who handles asbestos and mesothelioma cases.
            Lawyers in our network typically offer a free initial consultation &mdash; confirm all fee terms directly
            with any lawyer you retain.
          </p>
          <p>
            Nothing on this website should be relied on as medical advice. Consult a physician about symptoms,
            diagnosis, and treatment.
          </p>
          <p className="text-center pt-4 border-t border-gray-800 text-gray-500">
            &copy; {year} AsbestosExposure.ca. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
