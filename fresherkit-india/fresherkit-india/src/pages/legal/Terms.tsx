import { Link } from 'react-router-dom';
import { Info, FileText, Shield, AlertTriangle, CheckCircle, Clock, User, Ban, Gavel, Globe, Lock } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

export function Terms() {
  const lastUpdated = 'December 3, 2026';
  const effectiveDate = 'December 3, 2026';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Terms and Conditions - FresherKit India',
    description: 'Terms and Conditions for using FresherKit India. Please read carefully before using our tools and services.',
    url: 'https://yourusername.github.io/fresherkit-india/terms',
  };

  return (
    <>
      <SEO
        title="Terms & Conditions | FresherKit India"
        description="Terms and Conditions for using FresherKit India. Covers acceptable use, disclaimers, intellectual property, and limitation of liability."
        canonical="/terms"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Terms & Conditions</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Last updated: {lastUpdated} | Effective: {effectiveDate}
              </p>
            </header>

            {/* Acceptance */}
            <section className="mb-10" aria-labelledby="section1">
              <h2 id="section1" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">1</span>
                Acceptance of Terms
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  By accessing and using FresherKit India (<code className="bg-navy-100 dark:bg-navy-800 px-1.5 py-0.5 rounded text-xs font-mono">fresherkit.in</code> or the GitHub Pages URL), you agree to be bound by these Terms and Conditions and our <Link to="/privacy" className="underline hover:text-blue-600">Privacy Policy</Link>.
                </p>
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  If you do not agree with any part of these terms, please do not use our website.
                </p>
                <p className="text-navy-700 dark:text-navy-300">
                  We reserve the right to modify these terms at any time. Continued use after changes constitutes acceptance. Material changes will be posted with updated dates.
                </p>
              </div>
            </section>

            {/* Description of Service */}
            <section className="mb-10" aria-labelledby="section2">
              <h2 id="section2" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">2</span>
                Description of Service
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  FresherKit India is a free, educational website providing:
                </p>
                <ul className="space-y-2 text-navy-700 dark:text-navy-300 list-disc list-inside">
                  <li><strong>Financial Calculators:</strong> Salary, CTC-to-in-hand, EMI, percentage, CGPA, age, date difference</li>
                  <li><strong>Career Tools:</strong> ATS resume checklist, interview preparation guide, HR interview questions, job application email generator, fresher salary information</li>
                  <li><strong>Practice Tests:</strong> Aptitude, logical reasoning, English grammar, mathematics quizzes</li>
                  <li><strong>Educational Content:</strong> Articles, guides, FAQs, and reference materials</li>
                </ul>
                <p className="text-navy-700 dark:text-navy-300 mt-3">
                  All tools run client-side in your browser. No server-side processing of your calculator inputs occurs.
                </p>
              </div>
            </section>

            {/* Acceptable Use */}
            <section className="mb-10" aria-labelledby="section3">
              <h2 id="section3" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">3</span>
                Acceptable Use
              </h2>
              <div className="space-y-4">
                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <CheckCircle className="w-5 h-5 text-green-600" />
                    Permitted Uses
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                    <li>Personal, non-commercial use of calculators and tools</li>
                    <li>Educational use by students, teachers, and institutions</li>
                    <li>Reference and comparison for career planning</li>
                    <li>Sharing links to our pages (with attribution)</li>
                    <li>Printing or saving results for personal records</li>
                  </ul>
                </div>

                <div className="card-hover p-5 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Ban className="w-5 h-5 text-red-600" />
                    Prohibited Uses
                  </h3>
                  <ul className="space-y-2 text-sm text-red-800 dark:text-red-200 list-disc list-inside">
                    <li>Automated scraping, crawling, or data extraction</li>
                    <li>Commercial resale or redistribution of our content</li>
                    <li>Removing copyright notices or attribution</li>
                    <li>Using tools to generate spam, fraud, or misleading content</li>
                    <li>Attempting to reverse-engineer, decompile, or copy our source code for competing products</li>
                    <li>Any use violating applicable laws or regulations</li>
                    <li>Interfering with website security or performance</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section className="mb-10" aria-labelledby="section4">
              <h2 id="section4" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">4</span>
                Intellectual Property
              </h2>
              <div className="space-y-4">
                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Our Rights</h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-2">
                    All content on FresherKit India — including text, graphics, logos, calculator algorithms, practice questions, code, and design — is owned by us or licensed to us.
                  </p>
                  <p className="text-navy-700 dark:text-navy-300">
                    <strong>Copyright © 2026 FresherKit India. All rights reserved.</strong>
                  </p>
                </div>

                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Open Source Code</h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-2">
                    Our source code is available on GitHub under the <strong>MIT License</strong>. You may:
                  </p>
                  <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                    <li>Use, copy, modify, merge, publish, distribute, sublicense, and sell copies</li>
                    <li>Subject to: include original copyright notice and license in all copies</li>
                    <li>No warranty provided — see MIT License for full terms</li>
                  </ul>
                  <p className="text-xs text-navy-500 dark:text-navy-400 mt-3">
                    Content (questions, articles, calculator logic) is NOT included in the MIT License — only the website code.
                  </p>
                </div>

                <div className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Third-Party Assets</h3>
                  <p className="text-navy-700 dark:text-navy-300 mb-2">
                    We use the following third-party assets under their respective licenses:
                  </p>
                  <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                    <li>React, TypeScript, Vite — MIT License</li>
                    <li>Tailwind CSS — MIT License</li>
                    <li>Lucide Icons — ISC License</li>
                    <li>Google Fonts (Inter) — SIL Open Font License</li>
                    <li>Chart.js — MIT License (if used)</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Disclaimers */}
            <section className="mb-10" aria-labelledby="section5">
              <h2 id="section5" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">5</span>
                Disclaimers
              </h2>
              <div className="space-y-4">
                <div className="card-hover p-5 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    No Professional Advice
                  </h3>
                  <p className="text-amber-800 dark:text-amber-200 mb-2">
                    <strong>FresherKit India is an educational platform, not a professional advisory service.</strong>
                  </p>
                  <ul className="space-y-1 text-sm text-amber-800 dark:text-amber-200 list-disc list-inside">
                    <li>Calculators provide estimates based on standard formulas and current Indian tax laws (FY 2024-25)</li>
                    <li>Results may not account for your specific circumstances, deductions, exemptions, or recent law changes</li>
                    <li>We are not Chartered Accountants, financial advisors, lawyers, or career counselors</li>
                    <li>Always consult qualified professionals for tax filing, financial planning, legal matters, and career decisions</li>
                  </ul>
                </div>

                <div className="card-hover p-5 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    No Guarantee of Accuracy
                  </h3>
                  <ul className="space-y-1 text-sm text-amber-800 dark:text-amber-200 list-disc list-inside">
                    <li>We strive for accuracy but cannot guarantee error-free calculators or content</li>
                    <li>Tax laws change; we update annually but may lag behind amendments</li>
                    <li>Practice questions reflect common patterns but don't guarantee exam similarity</li>
                    <li>Salary data is indicative — actual offers vary by company, location, negotiation, and market</li>
                  </ul>
                </div>

                <div className="card-hover p-5 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    No Employment Guarantee
                  </h3>
                  <ul className="space-y-1 text-sm text-amber-800 dark:text-amber-200 list-disc list-inside">
                    <li>Using our tools does not guarantee job interviews, offers, or specific salaries</li>
                    <li>ATS checklist is a self-assessment guide — does not simulate actual ATS software</li>
                    <li>Interview guides provide preparation strategies — outcomes depend on many factors</li>
                  </ul>
                </div>

                <div className="card-hover p-5 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600" />
                    Third-Party Links
                  </h3>
                  <p className="text-amber-800 dark:text-amber-200">
                    We may link to external websites (company career pages, job portals, government sites).
                    We do not control, endorse, or assume responsibility for their content, privacy practices, or accuracy.
                  </p>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="mb-10" aria-labelledby="section6">
              <h2 id="section6" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">6</span>
                Limitation of Liability
              </h2>
              <div className="card-hover p-5 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20">
                <p className="text-red-800 dark:text-red-200 mb-3">
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY LAW:</strong>
                </p>
                <ul className="space-y-2 text-sm text-red-800 dark:text-red-200 list-disc list-inside">
                  <li>FresherKit India and its creators shall not be liable for any indirect, incidental, special, consequential, or punitive damages</li>
                  <li>Including: loss of profits, data, opportunities, or goodwill arising from use or inability to use our tools</li>
                  <li>Total liability shall not exceed ₹1,000 (one thousand rupees) or the amount you paid (zero)</li>
                  <li>This limitation applies regardless of legal theory (contract, tort, negligence, strict liability)</li>
                  <li>Some jurisdictions don't allow limitation of consequential damages — in such cases, liability is limited to the maximum extent permitted</li>
                </ul>
              </div>
            </section>

            {/* Indemnification */}
            <section className="mb-10" aria-labelledby="section7">
              <h2 id="section7" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">7</span>
                Indemnification
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300">
                  You agree to indemnify, defend, and hold harmless FresherKit India and its creators from any claims, damages, losses, liabilities, and expenses (including legal fees) arising from:
                </p>
                <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside mt-2">
                  <li>Your use of the website in violation of these Terms</li>
                  <li>Your violation of any third-party right (IP, privacy, etc.)</li>
                  <li>Your submission of false, inaccurate, or misleading information via contact forms</li>
                  <li>Any automated access or scraping attempts</li>
                </ul>
              </div>
            </section>

            {/* Termination */}
            <section className="mb-10" aria-labelledby="section8">
              <h2 id="section8" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">8</span>
                Termination
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  We may suspend or terminate your access to FresherKit India at any time, without prior notice, for:
                </p>
                <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                  <li>Violation of these Terms</li>
                  <li>Suspected illegal activity</li>
                  <li>Security threats or abuse</li>
                  <li>Extended inactivity (policy may evolve)</li>
                </ul>
                <p className="text-navy-700 dark:text-navy-300 mt-3">
                  Upon termination, your right to use the website ceases immediately. Provisions that should survive (IP, disclaimers, liability limits, indemnification) remain in effect.
                </p>
              </div>
            </section>

            {/* Governing Law */}
            <section className="mb-10" aria-labelledby="section9">
              <h2 id="section9" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">9</span>
                Governing Law & Jurisdiction
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  These Terms are governed by the laws of the Republic of India, without regard to conflict of law principles.
                </p>
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  Any dispute arising from these Terms or your use of the website shall be subject to the exclusive jurisdiction of the courts in <strong>Bengaluru, Karnataka, India</strong>.
                </p>
                <p className="text-navy-700 dark:text-navy-300">
                  If any provision is found unenforceable, the remaining provisions continue in full force.
                </p>
              </div>
            </section>

            {/* Changes */}
            <section className="mb-10" aria-labelledby="section10">
              <h2 id="section10" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">10</span>
                Changes to Terms
              </h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  We may update these Terms periodically. Changes will be posted on this page with an updated "Last Updated" date.
                </p>
                <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                  <li>Material changes may be highlighted with a website banner</li>
                  <li>Continued use after changes constitutes acceptance</li>
                  <li>We recommend reviewing this page periodically</li>
                  <li>Previous versions available on request</li>
                </ul>
              </div>
            </section>

            {/* Contact */}
            <section className="mb-10" aria-labelledby="section11">
              <h2 id="section11" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <span className="w-8 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 font-bold">11</span>
                Contact Information
              </h2>
              <div className="card-hover p-5">
                <dl className="space-y-2 text-sm">
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Website:</dt>
                    <dd className="font-medium font-mono">fresherkit.in</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Email:</dt>
                    <dd className="font-medium"><a href="mailto:legal@fresherkit.in" className="underline hover:text-blue-600">legal@fresherkit.in</a></dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">GitHub:</dt>
                    <dd className="font-medium"><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-600">github.com/yourusername/fresherkit-india</a></dd>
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
