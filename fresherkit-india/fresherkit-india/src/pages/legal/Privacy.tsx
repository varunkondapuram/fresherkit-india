import { Link } from 'react-router-dom';
import { Info, Shield, Eye, Database, Cookie, Lock, User, Trash2, Clock, Download, Mail, AlertTriangle } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

export function Privacy() {
  const lastUpdated = 'December 3, 2026';
  const effectiveDate = 'December 3, 2026';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Privacy Policy - FresherKit India',
    description: 'Privacy Policy for FresherKit India. Learn what data we collect, how we use it, and your rights.',
    url: 'https://yourusername.github.io/fresherkit-india/privacy',
  };

  return (
    <>
      <SEO
        title="Privacy Policy | FresherKit India"
        description="FresherKit India Privacy Policy. We collect minimal data, use no tracking cookies, and respect your privacy. Learn what information we process and your rights."
        canonical="/privacy"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Privacy Policy</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Last updated: {lastUpdated} | Effective: {effectiveDate}
              </p>
            </header>

            {/* Summary Box */}
            <div className="card-hover p-6 mb-8 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
              <h2 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-green-600" />
                Privacy Summary
              </h2>
              <ul className="space-y-2 text-sm text-green-800 dark:text-green-200">
                <li><strong>No account required:</strong> Use all tools without signing up</li>
                <li><strong>No tracking cookies:</strong> We don't use Google Analytics, Facebook Pixel, or similar trackers</li>
                <li><strong>Calculations stay local:</strong> All calculator computations run in your browser</li>
                <li><strong>Minimal data collection:</strong> Only contact form submissions are stored</li>
                <li><strong>No third-party sharing:</strong> Your data is never sold or shared with advertisers</li>
                <li><strong>Open source:</strong> Code is transparent and auditable on GitHub</li>
              </ul>
            </div>

            {/* 1. Data We Collect */}
            <section className="mb-10" aria-labelledby="section1">
              <h2 id="section1" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">1</span>
                Information We Collect
              </h2>

              <div className="space-y-6">
                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <User className="w-5 h-5 text-blue-600" />
                    Contact Form Data (Voluntary)
                  </h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-3">
                    When you use our contact form, we collect:
                  </p>
                  <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400 list-disc list-inside">
                    <li>Name</li>
                    <li>Email address</li>
                    <li>Subject category</li>
                    <li>Message content</li>
                  </ul>
                  <p className="text-xs text-navy-500 dark:text-navy-400 mt-3">
                    This data is used solely to respond to your inquiry. We do not use it for marketing.
                  </p>
                </div>

                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-600" />
                    Technical Data (Automatic)
                  </h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-3">
                    When you visit our website, our hosting provider (GitHub Pages) automatically logs:
                  </p>
                  <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400 list-disc list-inside">
                    <li>IP address (anonymized by GitHub)</li>
                    <li>Browser type and version</li>
                    <li>Operating system</li>
                    <li>Referrer URL</li>
                    <li>Date and time of visit</li>
                    <li>Pages accessed</li>
                  </ul>
                  <p className="text-xs text-navy-500 dark:text-navy-400 mt-3">
                    This is standard web server logging. We don't access or analyze these logs individually.
                  </p>
                </div>

                <div className="card-hover p-5 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    What We Do NOT Collect
                  </h3>
                  <ul className="space-y-1 text-sm text-green-800 dark:text-green-200 list-disc list-inside">
                    <li>No names, phone numbers, addresses (except contact form)</li>
                    <li>No financial or payment information</li>
                    <li>No health or biometric data</li>
                    <li>No precise geolocation</li>
                    <li>No calculator inputs or results (these stay in your browser)</li>
                    <li>No authentication credentials (no login system exists)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* 2. How We Use Data */}
            <section className="mb-10" aria-labelledby="section2">
              <h2 id="section2" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">2</span>
                How We Use Your Information
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Mail, title: 'Respond to Inquiries', desc: 'Contact form submissions are used only to reply to your questions, feedback, or bug reports.' },
                  { icon: Lightbulb, title: 'Improve Tools', desc: 'Aggregated, anonymized feedback helps us prioritize new calculators and fix errors.' },
                  { icon: Shield, title: 'Security & Abuse Prevention', desc: 'Technical logs help identify and block malicious traffic (DDoS, scraping).' },
                  { icon: CheckCircle, title: 'Legal Compliance', desc: 'We may disclose data if required by law or to protect our rights.' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-600 dark:text-navy-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. Cookies & Local Storage */}
            <section className="mb-10" aria-labelledby="section3">
              <h2 id="section3" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">3</span>
                Cookies & Local Storage
              </h2>
              <div className="space-y-4">
                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Cookie className="w-5 h-5 text-blue-600" />
                    Cookies
                  </h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-2">
                    <strong>We do not set any cookies ourselves.</strong> No session cookies, no analytics cookies, no advertising cookies.
                  </p>
                  <p className="text-sm text-navy-600 dark:text-navy-400">
                    GitHub Pages may set essential infrastructure cookies for load balancing and security. These are not controlled by us and contain no personal data.
                  </p>
                </div>

                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Database className="w-5 h-5 text-blue-600" />
                    Local Storage (Browser)
                  </h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-2">
                    We use <code className="bg-navy-100 dark:bg-navy-800 px-1.5 py-0.5 rounded text-xs font-mono">localStorage</code> for:
                  </p>
                  <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400 list-disc list-inside">
                    <li>Theme preference (light/dark mode)</li>
                    <li>Calculator input values (for your convenience on return visits)</li>
                    <li>Quiz progress (current question, answers)</li>
                  </ul>
                  <p className="text-xs text-navy-500 dark:text-navy-400 mt-3">
                    This data never leaves your browser. You can clear it anytime via browser settings.
                  </p>
                </div>
              </div>
            </section>

            {/* 4. Third-Party Services */}
            <section className="mb-10" aria-labelledby="section4">
              <h2 id="section4" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">4</span>
                Third-Party Services
              </h2>
              <div className="card-hover p-5">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" role="table">
                    <thead>
                      <tr className="border-b border-navy-200 dark:border-navy-700">
                        <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Service</th>
                        <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Purpose</th>
                        <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Data Shared</th>
                        <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Policy Link</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-navy-100 dark:border-navy-800">
                        <td className="p-3 font-mono text-navy-900 dark:text-navy-50">GitHub Pages</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">Hosting & CDN</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">IP, browser logs (standard hosting)</td>
                        <td className="p-3"><a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">View</a></td>
                      </tr>
                      <tr className="border-b border-navy-100 dark:border-navy-800">
                        <td className="p-3 font-mono text-navy-900 dark:text-navy-50">Google Fonts</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">Font loading (Inter)</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">IP, referrer (cached by browser)</td>
                        <td className="p-3"><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">View</a></td>
                      </tr>
                      <tr>
                        <td className="p-3 font-mono text-navy-900 dark:text-navy-50">Lucide Icons (CDN)</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">Icon font</td>
                        <td className="p-3 text-navy-700 dark:text-navy-300">IP, referrer</td>
                        <td className="p-3"><a href="https://lucide.dev/privacy" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline text-xs">View</a></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-xs text-navy-500 dark:text-navy-400 mt-3">
                  We do not use: Google Analytics, Facebook Pixel, Hotjar, Mixpanel, Intercom, or any marketing/tracking scripts.
                </p>
              </div>
            </section>

            {/* 5. Data Retention */}
            <section className="mb-10" aria-labelledby="section5">
              <h2 id="section5" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">5</span>
                Data Retention
              </h2>
              <div className="space-y-4">
                {[
                  { type: 'Contact form submissions', period: '12 months after last correspondence', icon: Mail },
                  { type: 'Server access logs (GitHub)', period: 'Per GitHub\'s retention policy (typically 30-90 days)', icon: Database },
                  { type: 'Local storage (theme, calculator inputs)', period: 'Until you clear browser data', icon: Lock },
                  { type: 'Quiz progress', period: 'Until quiz completion or browser clear', icon: Clock },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-4 flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium text-navy-900 dark:text-navy-50">{item.type}</p>
                      <p className="text-sm text-navy-600 dark:text-navy-400">Retained: {item.period}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 6. Your Rights */}
            <section className="mb-10" aria-labelledby="section6">
              <h2 id="section6" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">6</span>
                Your Rights
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-4">
                  Depending on your jurisdiction (GDPR, CCPA, India's DPDP Act), you may have the following rights:
                </p>
                <ul className="space-y-3">
                  {[
                    'Access: Request a copy of personal data we hold about you',
                    'Rectification: Request correction of inaccurate data',
                    'Erasure: Request deletion of your data ("right to be forgotten")',
                    'Restriction: Request limitation of processing',
                    'Portability: Receive your data in a structured, machine-readable format',
                    'Objection: Object to processing based on legitimate interests',
                    'Withdraw Consent: Where processing is based on consent',
                    'Complain: Lodge a complaint with a supervisory authority',
                  ].map((right, idx) => (
                    <li key={idx} className="flex items-start gap-3 text-sm text-navy-700 dark:text-navy-300">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                      {right}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <p className="text-sm text-blue-800 dark:text-blue-200">
                    <strong>To exercise any right:</strong> Email us at <a href="mailto:privacy@fresherkit.in" className="underline">privacy@fresherkit.in</a> with "Privacy Request" in the subject line.
                    We'll respond within 30 days (or as required by applicable law).
                  </p>
                </div>
              </div>
            </section>

            {/* 7. Children's Privacy */}
            <section className="mb-10" aria-labelledby="section7">
              <h2 id="section7" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">7</span>
                Children's Privacy
              </h2>
              <div className="card-hover p-5 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                <p className="text-amber-800 dark:text-amber-200">
                  <strong>FresherKit India is not directed at children under 13.</strong> We do not knowingly collect personal information from children under 13.
                  If you believe we have inadvertently collected such data, please contact us at <a href="mailto:privacy@fresherkit.in" className="underline">privacy@fresherkit.in</a> and we will delete it immediately.
                </p>
              </div>
            </section>

            {/* 8. Security */}
            <section className="mb-10" aria-labelledby="section8">
              <h2 id="section8" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">8</span>
                Data Security
              </h2>
              <div className="space-y-4">
                {[
                  { icon: Lock, title: 'HTTPS Everywhere', desc: 'All traffic encrypted via TLS 1.2+ (enforced by GitHub Pages).' },
                  { icon: Shield, title: 'No Database', desc: 'No backend database to breach. Contact forms use client-side submission.' },
                  { icon: Eye, title: 'Minimal Attack Surface', desc: 'Static site — no PHP, no CMS, no admin panel, no user accounts.' },
                  { icon: Trash2, title: 'Data Minimization', desc: 'We collect only what\'s necessary. Less data = less risk.' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-600 dark:text-navy-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 9. International Transfers */}
            <section className="mb-10" aria-labelledby="section9">
              <h2 id="section9" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">9</span>
                International Data Transfers
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  Our hosting (GitHub Pages) uses globally distributed CDN servers. Your IP address and request metadata may be processed on servers outside India.
                </p>
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  GitHub (Microsoft) provides Standard Contractual Clauses and other transfer mechanisms for GDPR compliance.
                  We do not independently transfer your data to third countries.
                </p>
                <p className="text-sm text-navy-500 dark:text-navy-400">
                  For details, see <a href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement#international-data-transfers" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-600">GitHub's Privacy Statement</a>.
                </p>
              </div>
            </section>

            {/* 10. Changes to Policy */}
            <section className="mb-10" aria-labelledby="section10">
              <h2 id="section10" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">10</span>
                Changes to This Policy
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  We may update this Privacy Policy to reflect changes in our practices or legal requirements.
                </p>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-400 list-disc list-inside">
                  <li>Material changes will be posted on this page with updated "Last Updated" date</li>
                  <li>Significant changes may be announced via website banner or email (if you provided it)</li>
                  <li>Continued use after changes constitutes acceptance</li>
                  <li>We encourage you to review this policy periodically</li>
                </ul>
              </div>
            </section>

            {/* Contact */}
            <section className="mb-10" aria-labelledby="section11">
              <h2 id="section11" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">11</span>
                Contact Us
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  For privacy questions, complaints, or to exercise your rights:
                </p>
                <dl className="space-y-2 text-sm">
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Email:</dt>
                    <dd className="font-medium"><a href="mailto:privacy@fresherkit.in" className="underline hover:text-blue-600">privacy@fresherkit.in</a></dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Subject line:</dt>
                    <dd className="font-medium font-mono bg-navy-100 dark:bg-navy-800 px-2 py-0.5 rounded">Privacy Request</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Response time:</dt>
                    <dd className="font-medium">Within 30 days (or per applicable law)</dd>
                  </div>
                </dl>
              </div>
            </section>
          </div>
        </div>

        <AdSlotBottom />
      </div>
    </>
  );
}
