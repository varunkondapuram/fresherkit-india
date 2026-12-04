import { Link } from 'react-router-dom';
import { Info, Users, Target, Lightbulb, CheckCircle, Globe, Shield, Award, Calculator, Briefcase, GraduationCap, Scale, Mail, Github } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

export function About() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'About FresherKit India',
    description: 'Learn about FresherKit India - free tools for Indian students, fresh graduates, and job seekers. Our mission, values, and the team behind the platform.',
    url: 'https://yourusername.github.io/fresherkit-india/about',
  };

  return (
    <>
      <SEO
        title="About Us | FresherKit India"
        description="Learn about FresherKit India - free calculators, career resources, and practice tests for Indian students and job seekers. Our mission to empower career growth."
        canonical="/about"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-12 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-4">About FresherKit India</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Free tools to calculate, prepare and grow. Empowering Indian students, fresh graduates, and job seekers with practical utilities for career success.
              </p>
            </header>

            {/* Mission */}
            <section className="mb-12" aria-labelledby="mission-heading">
              <h2 id="mission-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Target className="w-6 h-6 text-blue-600" />
                Our Mission
              </h2>
              <div className="card-hover p-6">
                <p className="text-navy-700 dark:text-navy-300 leading-relaxed mb-4">
                  FresherKit India was created with a simple belief: <strong>every student and job seeker deserves access to quality career tools without paying a rupee.</strong>
                </p>
                <p className="text-navy-700 dark:text-navy-300 leading-relaxed mb-4">
                  In India, millions of students graduate each year facing the same challenges: calculating in-hand salary from CTC, preparing for aptitude tests, writing effective job applications, and understanding what employers actually look for. Most existing solutions are either paid, cluttered with ads, or simply inaccurate.
                </p>
                <p className="text-navy-700 dark:text-navy-300 leading-relaxed">
                  We're building the platform we wished existed when we were students — clean, accurate, completely free, and designed specifically for the Indian context. Every calculator uses current Indian tax laws (FY 2024-25). Every practice question mirrors actual campus placement patterns. Every career guide is based on real hiring experiences.
                </p>
              </div>
            </section>

            {/* What We Offer */}
            <section className="mb-12" aria-labelledby="offer-heading">
              <h2 id="offer-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Lightbulb className="w-6 h-6 text-blue-600" />
                What We Offer
              </h2>
              <div className="grid md:grid-cols-3 gap-6">
                <article className="card-hover p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <Calculator className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">7 Financial Calculators</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400">Salary, CTC-to-in-hand, EMI, percentage, CGPA, age, date difference — all with Indian tax laws.</p>
                </article>
                <article className="card-hover p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                    <Users className="w-7 h-7 text-green-600" />
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">5 Career Tools</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400">ATS resume checklist, interview prep guide, HR questions, email generator, fresher salary data.</p>
                </article>
                <article className="card-hover p-6 text-center">
                  <div className="w-14 h-14 mx-auto mb-4 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
                    <Award className="w-7 h-7 text-purple-600" />
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">4 Practice Modules</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400">Aptitude, logical reasoning, English grammar, mathematics — timed quizzes with explanations.</p>
                </article>
              </div>
            </section>

            {/* Our Principles */}
            <section className="mb-12" aria-labelledby="principles-heading">
              <h2 id="principles-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Shield className="w-6 h-6 text-blue-600" />
                Our Principles
              </h2>
              <div className="space-y-4">
                {[
                  { icon: CheckCircle, color: 'green', title: 'Completely Free', desc: 'All tools, guides, and practice tests are free forever. No freemium, no trials, no hidden costs.' },
                  { icon: CheckCircle, color: 'green', title: 'Accurate & Current', desc: 'Calculators updated for FY 2024-25 tax slabs. Content reviewed regularly for accuracy.' },
                  { icon: CheckCircle, color: 'green', title: 'No Personal Data Required', desc: 'Use all tools without signing up. No email, phone, or personal info collected for basic usage.' },
                  { icon: CheckCircle, color: 'green', title: 'India-First Design', desc: 'Built for Indian tax laws, rupee currency, campus placement patterns, and local career context.' },
                  { icon: CheckCircle, color: 'green', title: 'Privacy Respecting', desc: 'No tracking cookies, no analytics that identify you. Your calculations stay in your browser.' },
                  { icon: CheckCircle, color: 'green', title: 'Open Source Spirit', desc: 'Built with React, TypeScript, Tailwind. Deployed on GitHub Pages. Transparent and auditable.' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-5 flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-lg bg-${item.color}-100 dark:bg-${item.color}-900/30 flex items-center justify-center flex-shrink-0`}>
                      <item.icon className={`w-5 h-5 text-${item.color}-600`} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-1">{item.title}</h3>
                      <p className="text-sm text-navy-600 dark:text-navy-400">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Disclaimer */}
            <section className="mb-12" aria-labelledby="disclaimer-heading">
              <h2 id="disclaimer-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Info className="w-6 h-6 text-amber-600" />
                Important Disclaimers
              </h2>
              <div className="card-hover p-6 border-l-4 border-amber-500 bg-amber-50 dark:bg-amber-900/20">
                <ul className="space-y-3 text-sm text-amber-800 dark:text-amber-200">
                  <li><strong>Not a financial advisor:</strong> Calculators provide estimates based on standard formulas. Consult a Chartered Accountant or financial advisor for actual tax filing and financial decisions.</li>
                  <li><strong>Not affiliated with any government body:</strong> FresherKit India is an independent educational platform. We are not associated with CBDT, Income Tax Department, UGC, AICTE, or any government agency.</li>
                  <li><strong>No guaranteed outcomes:</strong> Practice tests and career guides improve preparation but don't guarantee exam scores, job offers, or specific salaries.</li>
                  <li><strong>No professional liability:</strong> Information is provided "as is" for educational purposes. We disclaim all liability for decisions made based on our tools.</li>
                  <li><strong>Third-party links:</strong> We may link to external sites (job portals, company sites). We don't control or endorse their content.</li>
                </ul>
              </div>
            </section>

            {/* Team & Contact */}
            <section className="mb-12" aria-labelledby="team-heading">
              <h2 id="team-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-blue-600" />
                The Team
              </h2>
              <div className="card-hover p-6">
                <p className="text-navy-700 dark:text-navy-300 leading-relaxed mb-4">
                  FresherKit India is a solo project built by a developer who believes that quality career tools should be accessible to every Indian student, regardless of their college tier or financial background.
                </p>
                <p className="text-navy-700 dark:text-navy-300 leading-relaxed mb-4">
                  If you're a student who found our tools helpful, a recruiter with feedback, or a developer who wants to contribute — we'd love to hear from you.
                </p>
                <div className="flex flex-wrap gap-4">
                  <Link to="/contact" className="btn-primary flex items-center gap-2">
                    <Mail className="w-4 h-4" />
                    Contact Us
                  </Link>
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="btn-secondary flex items-center gap-2">
                    <Github className="w-4 h-4" />
                    View Source
                  </a>
                </div>
              </div>
            </section>

            {/* Stats */}
            <section className="mb-12" aria-labelledby="stats-heading">
              <h2 id="stats-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-3">
                <Globe className="w-6 h-6 text-blue-600" />
                Platform Stats
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {[
                  { label: 'Calculators', value: '7', icon: Calculator },
                  { label: 'Career Tools', value: '5', icon: Briefcase },
                  { label: 'Practice Modules', value: '4', icon: GraduationCap },
                  { label: 'Legal Pages', value: '6', icon: Scale },
                ].map((stat, idx) => (
                  <div key={idx} className="card-hover p-6 text-center">
                    <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <div className="text-3xl font-bold text-navy-900 dark:text-navy-50">{stat.value}</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400 mt-1">{stat.label}</div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <AdSlotBottom />
      </div>
    </>
  );
}
