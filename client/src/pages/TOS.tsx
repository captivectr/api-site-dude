import { Link } from "wouter";

export default function TOS() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-neutral-950 to-black">
      {/* Header */}
      <header className="border-b border-green-900/30 backdrop-blur-sm bg-black/80">
        <div className="container py-4 flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer">
              <img src="/logo.png" alt="breach.rip" className="h-8" />
            </div>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-12 max-w-4xl">
        <h1 className="text-4xl font-bold text-white mb-8">Terms of Service</h1>
        
        <div className="space-y-8 text-green-100">
          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Acceptance of Terms</h2>
            <p className="leading-relaxed">
              By accessing and using the breach.rip platform, you acknowledge that you have read, understood, 
              and agree to be bound by these Terms of Service. If you do not agree to these terms, please do 
              not use our service.
            </p>
            <p className="leading-relaxed mt-4">
              We reserve the right to modify these terms at any time. Continued use of the service after 
              changes constitutes acceptance of the new terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Acceptable Use Policy</h2>
            
            <h3 className="text-xl font-medium text-white mb-3 mt-6">Permitted Uses</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Legitimate security research and investigation</li>
              <li>Professional OSINT activities for authorized purposes</li>
              <li>Corporate due diligence and fraud prevention</li>
              <li>Academic research with proper authorization</li>
            </ul>

            <h3 className="text-xl font-medium text-white mb-3 mt-6">Prohibited Activities</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Harassment, stalking, or threatening individuals</li>
              <li>Doxing or malicious exposure of personal information</li>
              <li>Identity theft or impersonation</li>
              <li>Unauthorized access to systems or networks</li>
              <li>Commercial data harvesting or reselling</li>
              <li>Any illegal or malicious activities</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Billing and Subscriptions</h2>
            
            <h3 className="text-xl font-medium text-white mb-3 mt-6">Payment Terms</h3>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Payment due upon subscription activation</li>
              <li>No automatic renewals or hidden fees</li>
              <li>Clear billing cycles and pricing</li>
              <li>Secure payment processing</li>
            </ul>

            <p className="leading-relaxed mt-6 bg-neutral-900/50 border border-green-900/30 rounded-lg p-4">
              <strong className="text-white">Important:</strong> Subscriptions do not automatically renew. 
              You will need to manually renew your subscription before it expires to maintain access.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Service Availability</h2>
            <p className="leading-relaxed">
              breach.rip strives to maintain high service availability, but we cannot guarantee uninterrupted 
              access. Service may be temporarily unavailable due to:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4 mt-4">
              <li>Scheduled maintenance and updates</li>
              <li>Third-party data source limitations</li>
              <li>Technical issues or infrastructure problems</li>
              <li>Legal or regulatory requirements</li>
            </ul>
            <p className="leading-relaxed mt-4">
              We will make reasonable efforts to notify users of planned maintenance and minimize service 
              disruptions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Disclaimer</h2>
            <p className="leading-relaxed">
              The information provided through breach.rip is for informational purposes only. We do not 
              guarantee the accuracy, completeness, or timeliness of any data. Users are responsible for 
              verifying information and using it in accordance with applicable laws and regulations.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold text-white mb-4">Contact</h2>
            <p className="leading-relaxed">
              For questions about these Terms of Service, please contact us through our support channels.
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-green-900/30">
          <p className="text-green-700 text-sm">Last updated: November 2025</p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-green-900/30 mt-16">
        <div className="container py-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-3">
              <img src="/logo.png" alt="breach.rip" className="h-6" />
            </div>
            <div className="flex gap-6 text-sm text-green-600">
              <Link href="/documentation" className="hover:text-green-400 transition-colors">
                Documentation
              </Link>
              <Link href="/resources" className="hover:text-green-400 transition-colors">
                Resources
              </Link>
              <Link href="/tos" className="hover:text-green-400 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
