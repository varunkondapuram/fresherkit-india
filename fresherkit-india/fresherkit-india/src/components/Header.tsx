import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon, Calculator, Briefcase, GraduationCap, Scale, Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { path: '/', label: 'Home', icon: null },
  { path: '/calculators', label: 'Calculators', icon: Calculator, children: [
    { path: '/calculators/salary', label: 'Salary Calculator India' },
    { path: '/calculators/ctc-to-inhand', label: 'CTC to In-Hand Calculator' },
    { path: '/calculators/emi', label: 'EMI Calculator' },
    { path: '/calculators/percentage', label: 'Percentage Calculator' },
    { path: '/calculators/cgpa', label: 'CGPA Converter' },
    { path: '/calculators/age', label: 'Age Calculator' },
    { path: '/calculators/date-difference', label: 'Date Difference Calculator' },
  ]},
  { path: '/career', label: 'Career', icon: Briefcase, children: [
    { path: '/career/ats-checklist', label: 'Resume ATS Checklist' },
    { path: '/career/interview-prep', label: 'Interview Preparation Guide' },
    { path: '/career/hr-questions', label: 'HR Interview Questions' },
    { path: '/career/email-generator', label: 'Job Application Email Generator' },
    { path: '/career/fresher-salary', label: 'Fresher Salary Information' },
  ]},
  { path: '/practice', label: 'Practice', icon: GraduationCap, children: [
    { path: '/practice/aptitude', label: 'Aptitude Practice' },
    { path: '/practice/logical-reasoning', label: 'Logical Reasoning Practice' },
    { path: '/practice/english-grammar', label: 'English Grammar Practice' },
    { path: '/practice/mathematics', label: 'Mathematics Practice' },
  ]},
  { path: '/legal', label: 'Legal', icon: Scale, children: [
    { path: '/about', label: 'About Us' },
    { path: '/contact', label: 'Contact Us' },
    { path: '/privacy', label: 'Privacy Policy' },
    { path: '/terms', label: 'Terms & Conditions' },
    { path: '/disclaimer', label: 'Disclaimer' },
    { path: '/sitemap', label: 'Sitemap' },
  ]},
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
    setDropdownOpen(null);
  }, [location.pathname]);

  const isActive = (path: string) => location.pathname === path || location.pathname.startsWith(path + '/');

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 dark:bg-navy-900/95 backdrop-blur-sm shadow-sm border-b border-navy-100 dark:border-navy-800' : 'bg-transparent'
    }`}>
      <nav className="container" aria-label="Main navigation">
        <div className="flex items-center justify-between h-16 lg:h-14">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-navy-900 dark:text-navy-50 hover:opacity-80 transition-opacity" aria-label="FresherKit India Home">
            <svg className="w-8 h-8 text-blue-600" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <rect width="32" height="32" rx="8" fill="currentColor"/>
              <path d="M8 12h16M8 16h12M8 20h8" stroke="white" strokeWidth="2.5" strokeLinecap="round"/>
            </svg>
            <span className="font-bold text-xl tracking-tight">FresherKit India</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              if (item.children) {
                return (
                  <div key={item.path} className="relative" onMouseEnter={() => setDropdownOpen(item.path)} onMouseLeave={() => setDropdownOpen(null)}>
                    <button
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        isActive(item.path) ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30' : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50 dark:text-navy-300 dark:hover:text-navy-50 dark:hover:bg-navy-800'
                      }`}
                      aria-expanded={dropdownOpen === item.path}
                      aria-haspopup="true"
                    >
                      {item.icon && <item.icon className="w-4 h-4" aria-hidden="true" />}
                      {item.label}
                      <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
                    </button>
                    {dropdownOpen === item.path && (
                      <div className="absolute left-0 top-full mt-1.5 min-w-[220px] rounded-xl bg-white dark:bg-navy-800 border border-navy-100 dark:border-navy-700 shadow-lg py-2 animate-fade-in" role="menu">
                        {item.children!.map((child) => (
                          <Link
                            key={child.path}
                            to={child.path}
                            className={`block px-4 py-2 text-sm transition-colors ${
                              isActive(child.path) ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30' : 'text-navy-700 hover:text-navy-900 hover:bg-navy-50 dark:text-navy-200 dark:hover:text-navy-50 dark:hover:bg-navy-700'
                            }`}
                            role="menuitem"
                            onClick={() => setDropdownOpen(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    isActive(item.path) ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30' : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50 dark:text-navy-300 dark:hover:text-navy-50 dark:hover:bg-navy-800'
                  }`}
                >
                  {item.icon && <item.icon className="w-4 h-4" aria-hidden="true" />}
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg text-navy-600 hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800 transition-colors"
              aria-label={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-lg text-navy-600 hover:bg-navy-100 dark:text-navy-300 dark:hover:bg-navy-800 transition-colors"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div id="mobile-menu" className="lg:hidden animate-slide-up border-t border-navy-100 dark:border-navy-800 bg-white dark:bg-navy-900">
            <div className="py-4 space-y-1">
              {navItems.map((item) => {
                if (item.children) {
                  return (
                    <div key={item.path}>
                      <button
                        className="w-full flex items-center justify-between px-3 py-2.5 text-left text-navy-700 dark:text-navy-200"
                        onClick={() => setDropdownOpen(dropdownOpen === item.path ? null : item.path)}
                        aria-expanded={dropdownOpen === item.path}
                      >
                        <span className="flex items-center gap-2 font-medium">
                          {item.icon && <item.icon className="w-5 h-5" />}
                          {item.label}
                        </span>
                        <svg className={`w-5 h-5 transition-transform ${dropdownOpen === item.path ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="m6 9 6 6 6-6"/></svg>
                      </button>
                      {dropdownOpen === item.path && (
                        <div className="pl-10 pt-2 pb-3 space-y-1 border-l border-navy-200 dark:border-navy-700 ml-2.5">
                          {item.children!.map((child) => (
                            <Link
                              key={child.path}
                              to={child.path}
                              className={`block px-3 py-2 rounded-lg text-sm transition-colors ${
                                isActive(child.path) ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30' : 'text-navy-600 hover:text-navy-900 hover:bg-navy-50 dark:text-navy-300 dark:hover:text-navy-50 dark:hover:bg-navy-800'
                              }`}
                              onClick={() => setMobileMenuOpen(false)}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`block px-3 py-2.5 rounded-lg text-navy-700 dark:text-navy-200 font-medium transition-colors ${
                      isActive(item.path) ? 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-900/30' : 'hover:bg-navy-50 dark:hover:bg-navy-800'
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.icon && <span className="inline-flex items-center gap-2"><item.icon className="w-5 h-5" />{item.label}</span>}
                    {!item.icon && item.label}
                  </Link>
                );
              })}
            </div>
            <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
              <button
                onClick={toggleTheme}
                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg text-navy-700 dark:text-navy-200 font-medium hover:bg-navy-50 dark:hover:bg-navy-800"
              >
                {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
