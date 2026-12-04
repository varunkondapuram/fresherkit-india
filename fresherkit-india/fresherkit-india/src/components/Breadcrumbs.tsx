import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

const routeLabels: Record<string, string> = {
  '/': 'Home',
  '/calculators': 'Calculators',
  '/calculators/salary': 'Salary Calculator India',
  '/calculators/ctc-to-inhand': 'CTC to In-Hand Calculator',
  '/calculators/emi': 'EMI Calculator',
  '/calculators/percentage': 'Percentage Calculator',
  '/calculators/cgpa': 'CGPA Converter',
  '/calculators/age': 'Age Calculator',
  '/calculators/date-difference': 'Date Difference Calculator',
  '/career': 'Career',
  '/career/ats-checklist': 'Resume ATS Checklist',
  '/career/interview-prep': 'Interview Preparation Guide',
  '/career/hr-questions': 'HR Interview Questions',
  '/career/email-generator': 'Job Application Email Generator',
  '/career/fresher-salary': 'Fresher Salary Information',
  '/practice': 'Practice',
  '/practice/aptitude': 'Aptitude Practice',
  '/practice/logical-reasoning': 'Logical Reasoning Practice',
  '/practice/english-grammar': 'English Grammar Practice',
  '/practice/mathematics': 'Mathematics Practice',
  '/about': 'About Us',
  '/contact': 'Contact Us',
  '/privacy': 'Privacy Policy',
  '/terms': 'Terms & Conditions',
  '/disclaimer': 'Disclaimer',
  '/sitemap': 'Sitemap',
};

export function Breadcrumbs() {
  const location = useLocation();
  const pathnames = location.pathname.split('/').filter(Boolean);

  if (pathnames.length === 0) return null;

  const items = pathnames.map((segment, index) => {
    const path = '/' + pathnames.slice(0, index + 1).join('/');
    const isLast = index === pathnames.length - 1;
    return {
      name: routeLabels[path] || segment.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()),
      path,
      isLast,
    };
  });

  return (
    <nav className="container py-4" aria-label="Breadcrumb" role="navigation">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm" itemscope itemType="https://schema.org/BreadcrumbList">
        <li itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          <Link to="/" itemProp="item" className="flex items-center gap-1.5 text-navy-500 hover:text-blue-600 dark:text-navy-400 dark:hover:text-blue-400 transition-colors" aria-label="Home">
            <Home className="w-4 h-4" aria-hidden="true" />
            <span itemProp="name">Home</span>
            <meta itemProp="position" content="1" />
          </Link>
        </li>
        {items.map((item, index) => (
          <li key={item.path} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem" className="flex items-center gap-1.5">
            <ChevronRight className="w-4 h-4 text-navy-300 dark:text-navy-600 flex-shrink-0" aria-hidden="true" />
            {item.isLast ? (
              <span itemProp="name" className="text-navy-900 dark:text-navy-50 font-medium" aria-current="page">
                {item.name}
              </span>
            ) : (
              <Link to={item.path} itemProp="item" className="text-navy-500 hover:text-blue-600 dark:text-navy-400 dark:hover:text-blue-400 transition-colors">
                <span itemProp="name">{item.name}</span>
              </Link>
            )}
            <meta itemProp="position" content={index + 2} />
          </li>
        ))}
      </ol>
    </nav>
  );
}
