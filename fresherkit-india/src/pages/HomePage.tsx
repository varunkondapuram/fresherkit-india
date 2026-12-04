import { Link } from 'react-router-dom';
import { Calculator, Briefcase, GraduationCap, Scale, ArrowRight, CheckCircle, Users, Shield, Globe, TrendingUp, Zap, Lightbulb, Award, Target, Heart, BarChart3, Code, Database, Layout, Cpu, Share2, ExternalLink } from 'lucide-react';
import { SEO, WebSiteSchema } from '../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../components/AdSlot';

const features = [
  { icon: Calculator, title: '7 Financial Calculators', desc: 'Salary, CTC-to-in-hand, EMI, percentage, CGPA, age, date difference — all with FY 2024-25 Indian tax laws', path: '/calculators/salary' },
  { icon: Briefcase, title: '5 Career Tools', desc: 'ATS resume checklist, interview prep guide, HR questions, email generator, fresher salary data', path: '/career/ats-checklist' },
  { icon: GraduationCap, title: '4 Practice Modules', desc: 'Aptitude, logical reasoning, English grammar, mathematics — timed quizzes with explanations', path: '/practice/aptitude' },
  { icon: Scale, title: '6 Legal Pages', desc: 'About, Contact, Privacy Policy, Terms & Conditions, Disclaimer, Sitemap — transparent & compliant', path: '/about' },
];

const calculatorCards = [
  { icon: Calculator, title: 'Salary Calculator India', desc: 'Gross to net with old & new tax regimes (FY 2024-25). 80C, 80D, HRA, standard deduction.', path: '/calculators/salary', tag: 'Most Popular' },
  { icon: Calculator, title: 'CTC to In-Hand', desc: 'Convert annual CTC to monthly take-home. PF, professional tax, income tax breakdown.', path: '/calculators/ctc-to-inhand', tag: 'New' },
  { icon: Calculator, title: 'EMI Calculator', desc: 'Loan EMI with amortization schedule. Home, car, personal loans. Prepayment analysis.', path: '/calculators/emi', tag: 'Useful' },
  { icon: Calculator, title: 'Percentage Calculator', desc: '6 modes: X% of Y, increase/decrease, difference, reverse. Salary hikes, discounts.', path: '/calculators/percentage', tag: 'Quick' },
  { icon: Calculator, title: 'CGPA Converter', desc: 'CBSE formula (×9.5), SGPA to CGPA, 10-point to 4.0 GPA for US applications.', path: '/calculators/cgpa', tag: 'Students' },
  { icon: Calculator, title: 'Age Calculator', desc: 'Exact age in years, months, days. Next birthday, zodiac signs. Govt exam eligibility.', path: '/calculators/age', tag: 'Exams' },
  { icon: Calculator, title: 'Date Difference', desc: 'Days, weeks, months between dates. Business days, weekends. Notice periods, projects.', path: '/calculators/date-difference', tag: 'Planning' },
];

const careerCards = [
  { icon: Shield, title: 'Resume ATS Checklist', desc: '40+ point self-assessment. Critical vs optional items. Downloadable report. No fake scores.', path: '/career/ats-checklist', tag: 'Essential' },
  { icon: Lightbulb, title: 'Interview Prep Guide', desc: 'Complete roadmap: company research, technical prep, behavioral (STAR), system design, mock interviews.', path: '/career/interview-prep', tag: 'Comprehensive' },
  { icon: Users, title: 'HR Interview Questions', desc: '15+ common questions with STAR answers, why asked, key points. Salary negotiation, weakness, gaps.', path: '/career/hr-questions', tag: 'Practical' },
  { icon: Mail, title: 'Email Generator', desc: '8 templates: cold apply, referral, follow-up, recruiter outreach, thank you, negotiation, withdrawal.', path: '/career/email-generator', tag: 'Time-Saver' },
  { icon: BarChart3, title: 'Fresher Salary Info', desc: '25+ roles across tech, product, services, finance. Location-adjusted ranges. Top companies, skills.', path: '/career/fresher-salary', tag: 'Data-Driven' },
];

const practiceCards = [
  { icon: Zap, title: 'Aptitude Practice', desc: '25+ quant questions: percentages, profit/loss, time-work, probability, DI. Topic filters, timed mode.', path: '/practice/aptitude', tag: 'Placements' },
  { icon: Target, title: 'Logical Reasoning', desc: '25+ LR questions: series, coding, blood relations, seating, syllogism, puzzles, clocks, cubes.', path: '/practice/logical-reasoning', tag: 'Reasoning' },
  { icon: Type, title: 'English Grammar', desc: '30+ verbal questions: S-V agreement, tenses, articles, prepositions, voice, speech, vocab, para jumbles.', path: '/practice/english-grammar', tag: 'Verbal' },
  { icon: Calculator, title: 'Mathematics Practice', desc: '30+ math questions: algebra, quadratics, geometry, trig, calculus, stats, matrices. JEE/placement level.', path: '/practice/mathematics', tag: 'Advanced' },
];

const trustSignals = [
  { icon: CheckCircle, title: 'Completely Free', desc: 'No freemium, no trials, no hidden costs. All tools accessible without signup.' },
  { icon: Shield, title: 'Privacy First', desc: 'No tracking cookies, no analytics that identify you. Calculations run in your browser.' },
  { icon: Globe, title: 'India-Specific', desc: 'Built for Indian tax laws, rupee currency, campus placements, local career context.' },
  { icon: Code, title: 'Open Source', desc: 'Built with React, TypeScript, Tailwind. Deployed on GitHub Pages. Transparent code.' },
  { icon: TrendingUp, title: 'Current Data', desc: 'Calculators updated for FY 2024-25. Salary data from Levels.fyi, Glassdoor, campus reports.' },
  { icon: Award, title: 'Accurate Content', desc: 'No fake ATS scores, no estimated employer scores. Honest disclaimers on every tool.' },
];

export function HomePage() {
  return (
    <>
      <SEO
        title="FresherKit India | Free Tools to Calculate, Prepare and Grow"
        description="Free calculators, career tools, and practice tests for Indian students and job seekers. Salary calculator, EMI, ATS checklist, interview prep, aptitude practice. No signup required."
        jsonLd={WebSiteSchema()}
      />
      <div className="min-h-screen">
        {/* Hero Section */}
        <section className="relative pt-20 lg:pt-28 pb-16 lg:pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-navy-900 dark:via-navy-950 dark:to-navy-900" />
          <div className="absolute inset-0 opacity-5">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <defs>
                <pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse">
                  <path d="M 10 0 L 0 0 0 10" fill="none" stroke="currentColor" strokeWidth="0.5"/>
                </pattern>
              </defs>
              <rect width="100" height="100" fill="url(#grid)"/>
            </svg>
          </div>
          <div className="container relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-6 animate-fade-in">
                <Zap className="w-4 h-4" />
                Updated for FY 2024-25 | 16 Free Tools | No Signup Required
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-navy-900 dark:text-navy-50 leading-tight mb-6 animate-slide-up text-balance">
                Free Tools to
                <br />
                <span className="bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent">
                  Calculate, Prepare & Grow
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-navy-600 dark:text-navy-300 max-w-2xl mx-auto mb-10 animate-fade-in" style={{ animationDelay: '100ms' }}>
                FresherKit India empowers students, fresh graduates, and job seekers with practical calculators,
                career resources, and practice tests — all completely free, accurate, and built for the Indian context.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '200ms' }}>
                <Link to="/calculators/salary" className="btn-primary text-lg px-8 py-3 flex items-center gap-2">
                  <Calculator className="w-5 h-5" />
                  Try Salary Calculator
                </Link>
                <Link to="/sitemap" className="btn-secondary text-lg px-8 py-3 flex items-center gap-2">
                  <Layout className="w-5 h-5" />
                  Browse All Tools
                </Link>
              </div>
              <div className="mt-10 flex items-center justify-center gap-8 text-sm text-navy-500 dark:text-navy-400 animate-fade-in" style={{ animationDelay: '300ms' }}>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No signup required</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>No tracking cookies</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  <span>Works offline</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Trust Signals */}
        <section className="py-12 bg-navy-50 dark:bg-navy-900/50 border-y border-navy-100 dark:border-navy-800">
          <div className="container">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {trustSignals.map((signal, idx) => (
                <div key={idx} className="text-center p-4 hover:scale-105 transition-transform">
                  <div className="w-12 h-12 mx-auto mb-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                    <signal.icon className="w-6 h-6 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-1">{signal.title}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400">{signal.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <AdSlotTop />

        {/* Calculators Section */}
        <section className="py-16 lg:py-20" aria-labelledby="calculators-heading">
          <div className="container">
            <header className="text-center mb-12">
              <h2 id="calculators-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-4">
                Financial Calculators
              </h2>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Accurate, Indian tax law compliant calculators for salary, loans, percentages, and academic conversions.
                All updated for FY 2024-25 (AY 2025-26).
              </p>
            </header>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {calculatorCards.map((card) => (
                <Link key={card.path} to={card.path} className="card-hover p-6 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <card.icon className="w-6 h-6 text-blue-600" />
                    </div>
                    {card.tag && (
                      <span className="px-2 py-1 text-xs font-medium bg-blue-500 text-white rounded-full">
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2 group-hover:text-blue-600 transition-colors">{card.title}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400 mb-4">{card.desc}</p>
                  <div className="flex items-center gap-1 text-blue-600 dark:text-blue-400 font-medium text-sm group-hover:gap-2 transition-all">
                    <span>Try it</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/calculators/salary" className="btn-ghost text-lg flex items-center justify-center gap-2 mx-auto">
                View All 7 Calculators
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Career Tools Section */}
        <section className="py-16 lg:py-20 bg-navy-50 dark:bg-navy-900/50" aria-labelledby="career-heading">
          <div className="container">
            <header className="text-center mb-12">
              <h2 id="career-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-4">
                Career Tools
              </h2>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Practical resources for job applications, interviews, and career planning.
                Honest guidance — no fake ATS scores, no guaranteed outcomes.
              </p>
            </header>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {careerCards.map((card) => (
                <Link key={card.path} to={card.path} className="card-hover p-6 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 dark:bg-green-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <card.icon className="w-6 h-6 text-green-600" />
                    </div>
                    {card.tag && (
                      <span className="px-2 py-1 text-xs font-medium bg-green-500 text-white rounded-full">
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2 group-hover:text-green-600 transition-colors">{card.title}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400 mb-4">{card.desc}</p>
                  <div className="flex items-center gap-1 text-green-600 dark:text-green-400 font-medium text-sm group-hover:gap-2 transition-all">
                    <span>Open tool</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/career/ats-checklist" className="btn-ghost text-lg flex items-center justify-center gap-2 mx-auto">
                View All 5 Career Tools
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* Practice Tests Section */}
        <section className="py-16 lg:py-20" aria-labelledby="practice-heading">
          <div className="container">
            <header className="text-center mb-12">
              <h2 id="practice-heading" className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-4">
                Practice Tests
              </h2>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Timed quizzes with instant feedback and detailed explanations.
                Topic filters, difficulty levels, and downloadable performance reports.
              </p>
            </header>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {practiceCards.map((card) => (
                <Link key={card.path} to={card.path} className="card-hover p-6 group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <card.icon className="w-6 h-6 text-purple-600" />
                    </div>
                    {card.tag && (
                      <span className="px-2 py-1 text-xs font-medium bg-purple-500 text-white rounded-full">
                        {card.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2 group-hover:text-purple-600 transition-colors">{card.title}</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-400 mb-4">{card.desc}</p>
                  <div className="flex items-center gap-1 text-purple-600 dark:text-purple-400 font-medium text-sm group-hover:gap-2 transition-all">
                    <span>Start quiz</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </Link>
              ))}
            </div>
            <div className="text-center mt-10">
              <Link to="/practice/aptitude" className="btn-ghost text-lg flex items-center justify-center gap-2 mx-auto">
                View All 4 Practice Modules
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 lg:py-20 bg-gradient-to-br from-blue-600 to-blue-800" aria-labelledby="cta-heading">
          <div className="container text-center">
            <h2 id="cta-heading" className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-blue-100 max-w-2xl mx-auto mb-8">
              Pick a calculator, try a practice quiz, or optimize your resume.
              Everything is free, private, and built for your success.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/calculators/salary" className="btn-primary bg-white text-blue-700 hover:bg-blue-50 text-lg px-8 py-3 flex items-center gap-2">
                <Calculator className="w-5 h-5" />
                Calculate My Salary
              </Link>
              <Link to="/practice/aptitude" className="btn-secondary border-white text-white hover:bg-white/10 text-lg px-8 py-3 flex items-center gap-2">
                <Zap className="w-5 h-5" />
                Practice Aptitude
              </Link>
            </div>
          </div>
        </section>

        {/* Footer CTA */}
        <section className="py-12 border-t border-navy-100 dark:border-navy-800">
          <div className="container text-center">
            <p className="text-navy-600 dark:text-navy-400 mb-4">
              Built with care for Indian students and job seekers.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-navy-500 dark:text-navy-400">
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <Code className="w-4 h-4" />
                Open Source
              </a>
              <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 hover:text-blue-600 transition-colors">
                <ExternalLink className="w-4 h-4" />
                View on GitHub
              </a>
              <span>Deployed on GitHub Pages</span>
              <span>MIT License</span>
            </div>
          </div>
        </section>

        <AdSlotBottom />
      </div>
    </>
  );
}
