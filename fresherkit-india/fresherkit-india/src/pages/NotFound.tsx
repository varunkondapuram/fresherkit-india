import { Link } from 'react-router-dom';
import { Home, Search, ArrowLeft, Calculator, Briefcase, GraduationCap } from 'lucide-react';
import { SEO } from '../components/SEO';

const popularPages = [
  { label: 'Salary Calculator India', path: '/calculators/salary', icon: Calculator },
  { label: 'CTC to In-Hand Calculator', path: '/calculators/ctc-to-inhand', icon: Calculator },
  { label: 'EMI Calculator', path: '/calculators/emi', icon: Calculator },
  { label: 'Interview Preparation Guide', path: '/career/interview-prep', icon: Briefcase },
  { label: 'Aptitude Practice', path: '/practice/aptitude', icon: GraduationCap },
  { label: 'CGPA Converter', path: '/calculators/cgpa', icon: Calculator },
];

export default function NotFound() {
  return (
    <>
      <SEO
        title="Page Not Found (404)"
        description="The page you are looking for was not found on FresherKit India. Browse our calculators, career tools, and practice tests."
        noIndex
      />
      <div className="container py-16 lg:py-24">
        <div className="max-w-2xl mx-auto text-center">
          <p className="text-7xl sm:text-8xl font-bold text-blue-600 mb-4">404</p>
          <h1 className="text-2xl sm:text-3xl font-bold text-navy-900 dark:text-navy-50 mb-3">Page Not Found</h1>
          <p className="text-navy-600 dark:text-navy-300 mb-8">
            The page you're looking for doesn't exist or may have been moved.
            Try one of our popular tools below, or head back to the homepage.
          </p>

          <div className="flex flex-wrap justify-center gap-3 mb-10">
            <Link to="/" className="btn-primary flex items-center gap-2">
              <Home className="w-4 h-4" />
              Go to Homepage
            </Link>
            <Link to="/sitemap" className="btn-secondary flex items-center gap-2">
              <Search className="w-4 h-4" />
              Browse All Pages
            </Link>
          </div>

          <h2 className="text-sm font-semibold text-navy-500 dark:text-navy-400 uppercase tracking-wide mb-4">Popular Tools</h2>
          <div className="grid sm:grid-cols-2 gap-3 text-left">
            {popularPages.map((page) => (
              <Link
                key={page.path}
                to={page.path}
                className="card-hover p-4 flex items-center gap-3"
              >
                <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                  <page.icon className="w-4.5 h-4.5 text-blue-600" />
                </div>
                <span className="font-medium text-navy-900 dark:text-navy-50 text-sm">{page.label}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
