import { Link } from 'react-router-dom';
import { Info, AlertTriangle, Shield, CheckCircle, Ban, BookOpen, Calculator, GraduationCap, Briefcase, Gavel, Lock, Eye, Clock } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

export function Disclaimer() {
  const lastUpdated = 'December 3, 2026';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Disclaimer - FresherKit India',
    description: 'Important disclaimers for FresherKit India. Please read before using our calculators, career tools, and practice tests.',
    url: 'https://yourusername.github.io/fresherkit-india/disclaimer',
  };

  return (
    <>
      <SEO
        title="Disclaimer | FresherKit India"
        description="Important disclaimers for FresherKit India. Our calculators, career tools, and practice tests are for educational purposes only. Not professional advice."
        canonical="/disclaimer"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Disclaimer</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Last updated: {lastUpdated}
              </p>
            </header>

            {/* Primary Disclaimer */}
            <section className="mb-10" aria-labelledby="primary-disclaimer">
              <h2 id="primary-disclaimer" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                <AlertTriangle className="w-6 h-6 text-red-600" />
                Primary Disclaimer
              </h2>
              <div className="card-hover p-6 border-2 border-red-500 bg-red-50 dark:bg-red-900/20">
                <p className="text-red-800 dark:text-red-200 text-lg font-medium mb-4">
                  <strong>FRESHEKIT INDIA IS AN EDUCATIONAL PLATFORM. WE ARE NOT LICENSED FINANCIAL ADVISORS, TAX PROFESSIONALS, CAREER COUNSELORS, OR LEGAL ADVISORS.</strong>
                </p>
                <p className="text-red-800 dark:text-red-200 mb-3">
                  All content, tools, calculators, and guides on this website are provided for <strong>general informational and educational purposes only</strong>. They do not constitute professional advice of any kind.
                </p>
                <p className="text-red-800 dark:text-red-200">
                  You should not make financial, tax, career, or legal decisions based solely on information from this website. Always consult qualified professionals for your specific situation.
                </p>
              </div>
            </section>

            {/* Specific Disclaimers by Category */}
            <section className="mb-10" aria-labelledby="specific-disclaimers">
              <h2 id="specific-disclaimers" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Specific Disclaimers by Tool Category</h2>
              <div className="space-y-6">
                {/* Financial Calculators */}
                <article className="card-hover p-6 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-amber-600" />
                    Financial Calculators (Salary, CTC, EMI, Percentage, CGPA, Age, Date Difference)
                  </h3>
                  <ul className="space-y-3 text-sm text-amber-800 dark:text-amber-200">
                    <li><strong>Tax calculations are estimates:</strong> Based on FY 2024-25 (AY 2025-26) Indian tax slabs. Actual tax liability depends on exact salary structure, exemptions claimed, investments made, residential status, and applicable surcharge/cess.</li>
                    <li><strong>Surcharge not included:</strong> Our calculators do not compute surcharge on high income ({'>'}₹50 lakh). Marginal relief provisions may apply.</li>
                    <li><strong>State variations ignored:</strong> Professional tax rates vary by state (Maharashtra ₹2,500, Karnataka ₹2,400, etc.). We use representative values.</li>
                    <li><strong>Old vs New regime:</strong> Comparison is simplified. Actual choice depends on your complete financial picture.</li>
                    <li><strong>EMI estimates only:</strong> Actual loan terms depend on bank policies, credit score, processing fees, insurance, and floating vs fixed rates.</li>
                    <li><strong>CGPA formula:</strong> Uses CBSE formula (×9.5). Your university may use a different conversion. Verify with your institution.</li>
                    <li><strong>No liability for financial decisions:</strong> We are not responsible for tax filing errors, loan decisions, or salary negotiations based on our calculators.</li>
                  </ul>
                </article>

                {/* Career Tools */}
                <article className="card-hover p-6 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                    <Briefcase className="w-5 h-5 text-blue-600" />
                    Career Tools (ATS Checklist, Interview Prep, HR Questions, Email Generator, Fresher Salary Data)
                  </h3>
                  <ul className="space-y-3 text-sm text-blue-800 dark:text-blue-200">
                    <li><strong>ATS Checklist is a self-assessment guide ONLY:</strong> It does NOT simulate any actual ATS software (Workday, Greenhouse, Lever, iCIMS, Taleo, etc.). Passing our checklist does NOT guarantee a high ATS score or interview shortlisting. Different companies configure ATS differently.</li>
                    <li><strong>No "ATS Score" calculation:</strong> We do not and cannot calculate a proprietary ATS score. Any tool claiming to do so is estimating at best.</li>
                    <li><strong>Interview guides are preparation aids:</strong> They provide strategies and common questions. Success depends on your skills, experience, company requirements, and interview performance.</li>
                    <li><strong>Salary data is indicative:</strong> Ranges compiled from Levels.fyi, Glassdoor, Blind, campus reports, and recruiter inputs. Actual offers vary by company tier, college tier, skills, negotiation, location, and market conditions.</li>
                    <li><strong>Email templates are starting points:</strong> Customize for each application. We don't guarantee responses from employers.</li>
                    <li><strong>No career counseling:</strong> We provide self-service tools only. For personalized guidance, consult professional career counselors.</li>
                  </ul>
                </article>

                {/* Practice Tests */}
                <article className="card-hover p-6 border-l-4 border-green-500 bg-green-50 dark:bg-green-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-green-600" />
                    Practice Tests (Aptitude, Logical Reasoning, English Grammar, Mathematics)
                  </h3>
                  <ul className="space-y-3 text-sm text-green-800 dark:text-green-200">
                    <li><strong>Practice only — not actual exams:</strong> Questions reflect common patterns in campus placements (TCS NQT, Infosys, Wipro, Cognizant, etc.) and competitive exams (CAT, SSC, Bank PO). They are NOT from actual exam papers.</li>
                    <li><strong>No score prediction:</strong> Practice scores don't predict actual exam performance. Real exams have different difficulty, time pressure, and question patterns.</li>
                    <li><strong>Topic coverage not exhaustive:</strong> We cover high-yield topics. Syllabi vary by exam and year.</li>
                    <li><strong>Explanations are simplified:</strong> For learning purposes. Multiple solution methods may exist.</li>
                    <li><strong>No guarantee of exam similarity:</strong> Using our practice tests doesn't guarantee similar questions in your actual exam.</li>
                  </ul>
                </article>

                {/* General */}
                <article className="card-hover p-6 border-l-4 border-purple-500 bg-purple-50 dark:bg-purple-900/20">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                    <Info className="w-5 h-5 text-purple-600" />
                    General Disclaimers
                  </h3>
                  <ul className="space-y-3 text-sm text-purple-800 dark:text-purple-200">
                    <li><strong>No affiliation:</strong> FresherKit India is not affiliated with, endorsed by, or connected to any government body (CBDT, Income Tax Dept, UGC, AICTE), educational institution, or company mentioned on this site.</li>
                    <li><strong>No warranty:</strong> All content is provided "AS IS" without warranties of any kind — express or implied — including merchantability, fitness for purpose, accuracy, or non-infringement.</li>
                    <li><strong>Content may be outdated:</strong> Tax laws, exam patterns, salary ranges, and company policies change. We update annually but may lag. Verify independently before relying.</li>
                    <li><strong>Third-party links:</strong> Links to external sites are provided for convenience. We don't control their content, privacy, or accuracy.</li>
                    <li><strong>User responsibility:</strong> You are solely responsible for how you use our tools and for any decisions made based on them.</li>
                    <li><strong>No professional-client relationship:</strong> Using this website does not create any professional relationship (CA-client, lawyer-client, advisor-client).</li>
                  </ul>
                </article>
              </div>
            </section>

            {/* What We Are NOT */}
            <section className="mb-10" aria-labelledby="what-we-are-not">
              <h2 id="what-we-are-not" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">What We Are NOT</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  { icon: Ban, title: 'Not a Tax Advisor', desc: 'We don\'t file returns, give tax planning advice, or represent you before tax authorities.' },
                  { icon: Ban, title: 'Not a Financial Advisor', desc: 'We don\'t manage investments, recommend financial products, or create financial plans.' },
                  { icon: Ban, title: 'Not a Career Counselor', desc: 'We don\'t provide personalized career guidance, resume writing services, or job placement.' },
                  { icon: Ban, title: 'Not a Legal Advisor', desc: 'We don\'t give legal opinions, draft contracts, or represent in legal matters.' },
                  { icon: Ban, title: 'Not an Exam Authority', desc: 'We don\'t conduct exams, issue certificates, or guarantee exam results.' },
                  { icon: Ban, title: 'Not a Job Portal', desc: 'We don\'t post jobs, process applications, or connect candidates with employers.' },
                  { icon: Ban, title: 'Not a Government Body', desc: 'We have no official status. We\'re an independent educational project.' },
                  { icon: Ban, title: 'Not a Certified Platform', desc: 'No ISO, NAAC, or other certifications. Content is creator-verified only.' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-5 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20">
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center flex-shrink-0">
                        <item.icon className="w-5 h-5 text-red-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-red-800 dark:text-red-200 mb-1">{item.title}</h3>
                        <p className="text-sm text-red-800 dark:text-red-200">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Professional Consultation Guidance */}
            <section className="mb-10" aria-labelledby="professional-help">
              <h2 id="professional-help" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">When to Consult Professionals</h2>
              <div className="space-y-4">
                {[
                  { icon: Calculator, title: 'Chartered Accountant / Tax Advisor', when: 'Filing income tax returns, tax planning, responding to notices, GST, audit requirements' },
                  { icon: Briefcase, title: 'Financial Advisor / Planner', when: 'Investment planning, retirement planning, insurance, wealth management, loan decisions' },
                  { icon: GraduationCap, title: 'Career Counselor / Mentor', when: 'Career transitions, resume building, interview coaching, skill gap analysis, study abroad' },
                  { icon: Gavel, title: 'Lawyer / Legal Counsel', when: 'Contract review, employment disputes, IP rights, company incorporation, compliance' },
                  { icon: BookOpen, title: 'Academic Advisor', when: 'Course selection, credit transfer, degree requirements, study abroad applications' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-5 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-600 dark:text-navy-400"><strong>Consult when:</strong> {item.when}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Liability Limitation */}
            <section className="mb-10" aria-labelledby="liability">
              <h2 id="liability" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Limitation of Liability</h2>
              <div className="card-hover p-6 border-l-4 border-red-500 bg-red-50 dark:bg-red-900/20">
                <p className="text-red-800 dark:text-red-200 mb-3">
                  <strong>TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW:</strong>
                </p>
                <ul className="space-y-2 text-sm text-red-800 dark:text-red-200 list-disc list-inside">
                  <li>FresherKit India and its creators shall not be liable for any direct, indirect, incidental, special, consequential, or punitive damages arising from your use of or inability to use this website</li>
                  <li>This includes damages for loss of profits, data, opportunities, goodwill, or any other intangible losses</li>
                  <li>Total aggregate liability shall not exceed ₹1,000 (one thousand Indian rupees)</li>
                  <li>These limitations apply regardless of legal theory (contract, tort, negligence, strict liability)</li>
                  <li>If your jurisdiction doesn't allow certain limitations, our liability is limited to the maximum extent permitted</li>
                </ul>
              </div>
            </section>

            {/* Indemnification */}
            <section className="mb-10" aria-labelledby="indemnification">
              <h2 id="indemnification" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Indemnification</h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  You agree to indemnify, defend, and hold harmless FresherKit India and its creators from any claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising from:
                </p>
                <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300 list-disc list-inside">
                  <li>Your use of the website in violation of these disclaimers or our Terms & Conditions</li>
                  <li>Your reliance on calculator results or career guides for financial, tax, or career decisions without professional consultation</li>
                  <li>Any content you submit via contact forms that is false, defamatory, or infringing</li>
                  <li>Your violation of any third-party intellectual property or privacy rights</li>
                  <li>Any automated access, scraping, or unauthorized use of our content</li>
                </ul>
              </div>
            </section>

            {/* Governing Law */}
            <section className="mb-10" aria-labelledby="governing-law">
              <h2 id="governing-law" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Governing Law</h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  These disclaimers are governed by the laws of the Republic of India. Any disputes shall be subject to the exclusive jurisdiction of courts in <strong>Bengaluru, Karnataka, India</strong>.
                </p>
                <p className="text-navy-700 dark:text-navy-300">
                  If any provision is held unenforceable, the remaining provisions continue in full force.
                </p>
              </div>
            </section>

            {/* Contact */}
            <section className="mb-10" aria-labelledby="disclaimer-contact">
              <h2 id="disclaimer-contact" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Questions About These Disclaimers</h2>
              <div className="card-hover p-5">
                <p className="text-navy-700 dark:text-navy-300 mb-3">
                  If you have questions about these disclaimers or need clarification:
                </p>
                <dl className="space-y-2 text-sm">
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Email:</dt>
                    <dd className="font-medium"><a href="mailto:legal@fresherkit.in" className="underline hover:text-blue-600">legal@fresherkit.in</a></dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Subject:</dt>
                    <dd className="font-medium font-mono bg-navy-100 dark:bg-navy-800 px-2 py-0.5 rounded">Disclaimer Inquiry</dd>
                  </div>
                  <div className="flex gap-4">
                    <dt className="text-navy-500 dark:text-navy-400">Response time:</dt>
                    <dd className="font-medium">Within 7 business days</dd>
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
