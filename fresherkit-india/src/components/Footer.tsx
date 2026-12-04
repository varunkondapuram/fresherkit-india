import { Link } from 'react-router-dom';
import { Calculator, Briefcase, GraduationCap, Scale, Mail, Github, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  calculators: [
    { label: 'Salary Calculator India', path: '/calculators/salary' },
    { label: 'CTC to In-Hand Calculator', path: '/calculators/ctc-to-inhand' },
    { label: 'EMI Calculator', path: '/calculators/emi' },
    { label: 'Percentage Calculator', path: '/calculators/percentage' },
    { label: 'CGPA Converter', path: '/calculators/cgpa' },
    { label: 'Age Calculator', path: '/calculators/age' },
    { label: 'Date Difference Calculator', path: '/calculators/date-difference' },
  ],
  career: [
    { label: 'Resume ATS Checklist', path: '/career/ats-checklist' },
    { label: 'Interview Preparation Guide', path: '/career/interview-prep' },
    { label: 'HR Interview Questions', path: '/career/hr-questions' },
    { label: 'Job Application Email Generator', path: '/career/email-generator' },
    { label: 'Fresher Salary Information', path: '/career/fresher-salary' },
  ],
  practice: [
    { label: 'Aptitude Practice', path: '/practice/aptitude' },
    { label: 'Logical Reasoning Practice', path: '/practice/logical-reasoning' },
    { label: 'English Grammar Practice', path: '/practice/english-grammar' },
    { label: 'Mathematics Practice', path: '/practice/mathematics' },
  ],
  legal: [
    { label: 'About Us', path: '/about' },
    { label: 'Contact Us', path: '/contact' },
    { label: 'Privacy Policy', path: '/privacy' },
    { label: 'Terms & Conditions', path: '/terms' },
    { label: 'Disclaimer', path: '/disclaimer' },
    { label: 'Sitemap', path: '/sitemap' },
  ],
};

const socialLinks = [
  { icon: Github, href: 'https://github.com', label: 'GitHub' },
  { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Mail, href: 'mailto:hello@fresherkit.in', label: 'Email' },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy-50 dark:bg-navy-950 border-t border-navy-100 dark:border-navy-800">
      <div className="container py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand column */}
          <div className="col-span-2 lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 text-navy-900 dark:text-navy-50 mb-4" aria-label="FresherKit India Home">
              <svg className="w-8 h-8 text-blue-600" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <rect width="32" height="32" rx="8" fill="currentColor"/>
                <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
              </svg>
              <span className="font-bold text-xl tracking-tight">FresherKit India</span>
            </Link>
            <p className="text-navy-600 dark:text-navy-300 text-sm leading-relaxed mb-6">
              Free tools to calculate, prepare and grow. Empowering Indian students, fresh graduates, and job seekers with practical utilities.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg text-navy-500 hover:text-blue-600 hover:bg-blue-50 dark:text-navy-400 dark:hover:text-blue-400 dark:hover:bg-blue-900/30 transition-colors"
                  aria-label={label}
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Calculators */}
          <nav aria-label="Calculators">
            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4">Calculators</h3>
            <ul className="space-y-2">
              {footerLinks.calculators.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-navy-600 hover:text-blue-600 dark:text-navy-300 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Career */}
          <nav aria-label="Career Resources">
            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4">Career</h3>
            <ul className="space-y-2">
              {footerLinks.career.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-navy-600 hover:text-blue-600 dark:text-navy-300 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Practice */}
          <nav aria-label="Practice Tests">
            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4">Practice</h3>
            <ul className="space-y-2">
              {footerLinks.practice.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-navy-600 hover:text-blue-600 dark:text-navy-300 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal">
            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4">Legal</h3>
            <ul className="space-y-2">
              {footerLinks.legal.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-navy-600 hover:text-blue-600 dark:text-navy-300 dark:hover:text-blue-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-navy-100 dark:border-navy-800">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-navy-500 dark:text-navy-400">
              © {currentYear} FresherKit India. All rights reserved.
            </p>
            <p className="text-sm text-navy-500 dark:text-navy-400">
              Built with React, TypeScript & Tailwind CSS. Deployed on GitHub Pages.
            </p>
            <a
              href="#"
              className="flex items-center gap-1.5 text-sm text-navy-500 hover:text-blue-600 dark:text-navy-400 dark:hover:text-blue-400 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUpRight className="w-4 h-4" />
              Back to top
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
