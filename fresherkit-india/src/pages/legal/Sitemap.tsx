import { Link } from 'react-router-dom';
import { Calculator, Briefcase, GraduationCap, Scale, FileText, Home, ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

const siteMap = [
  { section: 'Home', icon: Home, pages: [{ label: 'Home', path: '/' }] },
  {
    section: 'Calculators',
    icon: Calculator,
    pages: [
      { label: 'Salary Calculator India', path: '/calculators/salary' },
      { label: 'CTC to In-Hand Calculator', path: '/calculators/ctc-to-inhand' },
      { label: 'EMI Calculator', path: '/calculators/emi' },
      { label: 'Percentage Calculator', path: '/calculators/percentage' },
      { label: 'CGPA Converter', path: '/calculators/cgpa' },
      { label: 'Age Calculator', path: '/calculators/age' },
      { label: 'Date Difference Calculator', path: '/calculators/date-difference' },
    ]
  },
  {
    section: 'Career Tools',
    icon: Briefcase,
    pages: [
      { label: 'Resume ATS Checklist', path: '/career/ats-checklist' },
      { label: 'Interview Preparation Guide', path: '/career/interview-prep' },
      { label: 'HR Interview Questions', path: '/career/hr-questions' },
      { label: 'Job Application Email Generator', path: '/career/email-generator' },
      { label: 'Fresher Salary Information', path: '/career/fresher-salary' },
    ]
  },
  {
    section: 'Practice Tests',
    icon: GraduationCap,
    pages: [
      { label: 'Aptitude Practice', path: '/practice/aptitude' },
      { label: 'Logical Reasoning Practice', path: '/practice/logical-reasoning' },
      { label: 'English Grammar Practice', path: '/practice/english-grammar' },
      { label: 'Mathematics Practice', path: '/practice/mathematics' },
    ]
  },
  {
    section: 'Legal & Info',
    icon: Scale,
    pages: [
      { label: 'About Us', path: '/about' },
      { label: 'Contact Us', path: '/contact' },
      { label: 'Privacy Policy', path: '/privacy' },
      { label: 'Terms & Conditions', path: '/terms' },
      { label: 'Disclaimer', path: '/disclaimer' },
      { label: 'Sitemap (this page)', path: '/sitemap' },
    ]
  },
];

export function Sitemap() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SiteNavigationElement',
    name: 'FresherKit India Sitemap',
    description: 'Complete sitemap of FresherKit India - all calculators, career tools, practice tests, and legal pages.',
    url: 'https://yourusername.github.io/fresherkit-india/sitemap',
  };

  return (
    <>
      <SEO
        title="Sitemap | FresherKit India"
        description="Complete sitemap of FresherKit India. Find all calculators, career tools, practice tests, and legal pages in one place."
        canonical="/sitemap"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Sitemap</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Complete overview of all pages on FresherKit India. Navigate directly to any tool, guide, or legal page.
              </p>
            </header>

            <div className="space-y-8">
              {siteMap.map((section) => (
                <section key={section.section} aria-labelledby={`${section.section}-heading`} className="card overflow-hidden">
                  <div className="p-5 border-b border-navy-100 dark:border-navy-800 bg-navy-50 dark:bg-navy-800/50">
                    <h2 id={`${section.section}-heading`} className="text-xl font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                        <section.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      {section.section}
                      <span className="text-sm text-navy-500 dark:text-navy-400 font-normal ml-auto">{section.pages.length} pages</span>
                    </h2>
                  </div>
                  <div className="p-5">
                    <ul className="space-y-3" role="list">
                      {section.pages.map((page) => (
                        <li key={page.path} className="flex items-center justify-between">
                          <Link
                            to={page.path}
                            className="flex items-center gap-3 text-navy-700 dark:text-navy-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                          >
                            <ChevronRight className="w-4 h-4 text-navy-400 flex-shrink-0" />
                            <span className="font-medium">{page.label}</span>
                          </Link>
                          <span className="text-xs text-navy-400 dark:text-navy-500 font-mono bg-navy-100 dark:bg-navy-800 px-2 py-0.5 rounded">{page.path}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              ))}
            </div>

            {/* XML Sitemap Link */}
            <div className="mt-8 card-hover p-6 border-l-4 border-blue-500 bg-blue-50 dark:bg-blue-900/20">
              <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                <FileText className="w-5 h-5 text-blue-600" />
                For Search Engines
              </h3>
              <p className="text-navy-700 dark:text-navy-300 mb-3">
                Search engine crawlers can access the machine-readable XML sitemap at:
              </p>
              <div className="flex items-center gap-2 flex-wrap">
                <code className="bg-navy-100 dark:bg-navy-800 px-3 py-1.5 rounded text-sm font-mono text-blue-700 dark:text-blue-400 break-all">
                  /sitemap.xml
                </code>
                <Link
                  to="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  View XML Sitemap
                </Link>
                <Link
                  to="/robots.txt"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-ghost text-sm flex items-center gap-2"
                >
                  <FileText className="w-4 h-4" />
                  View robots.txt
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <section className="mt-8" aria-labelledby="stats-heading">
              <h2 id="stats-heading" className="text-xl font-bold text-navy-900 dark:text-navy-50 mb-4">Site Statistics</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { label: 'Total Pages', value: siteMap.reduce((sum, s) => sum + s.pages.length, 0), icon: FileText },
                  { label: 'Calculators', value: siteMap.find(s => s.section === 'Calculators')?.pages.length || 0, icon: Calculator },
                  { label: 'Career Tools', value: siteMap.find(s => s.section === 'Career Tools')?.pages.length || 0, icon: Briefcase },
                  { label: 'Practice Tests', value: siteMap.find(s => s.section === 'Practice Tests')?.pages.length || 0, icon: GraduationCap },
                ].map((stat, idx) => (
                  <div key={idx} className="card-hover p-5 text-center">
                    <div className="w-10 h-10 mx-auto mb-2 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
                      <stat.icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="text-2xl font-bold text-navy-900 dark:text-navy-50">{stat.value}</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400">{stat.label}</div>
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
