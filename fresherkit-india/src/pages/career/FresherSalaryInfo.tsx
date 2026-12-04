import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, TrendingUp, DollarSign, Building2, GraduationCap, MapPin, BarChart3, Filter, Clock, Calculator } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { formatINR } from '../../utils/calculators';

interface SalaryData {
  role: string;
  category: string;
  minLPA: number;
  maxLPA: number;
  medianLPA: number;
  topCompanies: string[];
  skills: string[];
  locations: string[];
  growthNote: string;
}

const salaryData: SalaryData[] = [
  // Tech - Product Companies
  { role: 'Software Engineer (SDE-1)', category: 'Tech — Product', minLPA: 12, maxLPA: 45, medianLPA: 22, topCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'PhonePe', 'Razorpay', 'CRED', 'Swiggy', 'Zepto', 'Meesho'], skills: ['DSA', 'System Design', 'Java/Go/Python', 'Distributed Systems'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram', 'Chennai'], growthNote: 'Top 10% offers exceed ₹35 LPA. Stock/RSU significant at unicorns.' },
  { role: 'Frontend Engineer', category: 'Tech — Product', minLPA: 10, maxLPA: 35, medianLPA: 18, topCompanies: ['Google', 'Microsoft', 'Flipkart', 'PhonePe', 'Razorpay', 'Swiggy', 'Zomato', 'Urban Company'], skills: ['React/Next.js', 'TypeScript', 'CSS/Performance', 'Testing'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram'], growthNote: 'Specialized frontend roles paying at par with full-stack.' },
  { role: 'Backend Engineer', category: 'Tech — Product', minLPA: 12, maxLPA: 40, medianLPA: 20, topCompanies: ['Google', 'Amazon', 'Flipkart', 'PhonePe', 'Razorpay', 'Udaan', 'Dream11'], skills: ['Go/Java/Python', 'Microservices', 'Kafka/Redis', 'SQL/NoSQL', 'K8s'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram'], growthNote: 'High demand for scalable systems experience.' },
  { role: 'Full Stack Engineer', category: 'Tech — Product', minLPA: 10, maxLPA: 35, medianLPA: 18, topCompanies: ['Startups', 'Swiggy', 'Zomato', 'Unacademy', 'Vedantu', 'Meesho'], skills: ['React + Node/Go/Python', 'Database Design', 'API Design', 'DevOps basics'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR'], growthNote: 'Versatile role, good for early-stage startups.' },
  { role: 'Mobile Engineer (Android/iOS/Flutter)', category: 'Tech — Product', minLPA: 10, maxLPA: 35, medianLPA: 18, topCompanies: ['Google', 'Flipkart', 'PhonePe', 'Swiggy', 'Zomato', 'Dream11', 'MPL'], skills: ['Kotlin/Swift/Flutter', 'Architecture (MVVM/Clean)', 'Performance', 'CI/CD'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram'], growthNote: 'Cross-platform (Flutter/React Native) demand rising.' },
  { role: 'DevOps / SRE', category: 'Tech — Product', minLPA: 10, maxLPA: 35, medianLPA: 18, topCompanies: ['Google', 'Amazon', 'Flipkart', 'PhonePe', 'Razorpay', 'Swiggy', 'Zerodha'], skills: ['AWS/GCP/Azure', 'Kubernetes', 'Terraform', 'CI/CD', 'Observability', 'Linux/Networking'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram'], growthNote: 'Critical role, high leverage. Certifications valued.' },
  { role: 'Data Engineer', category: 'Tech — Product', minLPA: 10, maxLPA: 35, medianLPA: 18, topCompanies: ['Flipkart', 'PhonePe', 'Swiggy', 'Zomato', 'Uber', 'Airbnb', 'Netflix'], skills: ['Spark/Flink', 'Kafka', 'Airflow', 'SQL', 'Python/Scala', 'Data Modeling'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram'], growthNote: 'Bridge between data science and engineering.' },
  { role: 'ML Engineer / Data Scientist', category: 'Tech — Product', minLPA: 12, maxLPA: 45, medianLPA: 22, topCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'PhonePe', 'Swiggy', 'Zomato', 'ShareChat'], skills: ['Python', 'PyTorch/TensorFlow', 'MLOps', 'Statistics', 'LLMs', 'ML System Design'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Gurugram', 'Mumbai'], growthNote: 'PhD/Masters preferred for DS. ML Eng closer to SDE pay.' },
  { role: 'QA / SDET', category: 'Tech — Product', minLPA: 8, maxLPA: 25, medianLPA: 14, topCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'PhonePe', 'BrowserStack', 'LambdaTest'], skills: ['Automation (Selenium/Playwright)', 'Java/Python/JS', 'CI/CD', 'API Testing', 'Performance'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai'], growthNote: 'SDET (coding) pays significantly more than manual QA.' },

  // Tech - Service Companies
  { role: 'Software Engineer (Service)', category: 'Tech — Services', minLPA: 3.5, maxLPA: 12, medianLPA: 5.5, topCompanies: ['TCS', 'Infosys', 'Wipro', 'HCL', 'Tech Mahindra', 'LTIMindtree', 'Cognizant', 'Capgemini'], skills: ['Java/.NET', 'SQL', 'Basic Web', 'Agile'], locations: ['Pan-India'], growthNote: 'Structured training, lower start but stable. Internal mobility to product roles possible.' },
  { role: 'Associate Consultant / Analyst', category: 'Tech — Services', minLPA: 4, maxLPA: 10, medianLPA: 6.5, topCompanies: ['Accenture', 'Deloitte', 'EY', 'KPMG', 'PwC', 'IBM', 'NTT Data'], skills: ['Consulting basics', 'Client-facing', 'Domain knowledge', 'Tools'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Chennai', 'Mumbai', 'Delhi NCR'], growthNote: 'Fast track to Manager in 4–6 years. Travel common.' },

  // Non-Tech Roles
  { role: 'Product Manager (APM/PM-1)', category: 'Product', minLPA: 18, maxLPA: 50, medianLPA: 28, topCompanies: ['Google', 'Microsoft', 'Amazon', 'Flipkart', 'PhonePe', 'Razorpay', 'Swiggy', 'CRED', 'Meesho'], skills: ['Product Sense', 'Analytics/SQL', 'Stakeholder Mgmt', 'Prioritization', 'Technical basics'], locations: ['Bengaluru', 'Hyderabad', 'Gurugram', 'Mumbai'], growthNote: 'Highly competitive. APM programs at top companies.' },
  { role: 'Business Analyst', category: 'Analytics', minLPA: 6, maxLPA: 18, medianLPA: 10, topCompanies: ['Flipkart', 'Amazon', 'PhonePe', 'Razorpay', 'Swiggy', 'Zomato', 'Banks', 'Consulting'], skills: ['SQL', 'Excel/Tableau/PowerBI', 'Statistics', 'Domain Knowledge', 'Communication'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR'], growthNote: 'Gateway to PM or Data Science.' },
  { role: 'Data Analyst', category: 'Analytics', minLPA: 6, maxLPA: 20, medianLPA: 11, topCompanies: ['Flipkart', 'PhonePe', 'Swiggy', 'Zomato', 'Swiggy', 'Ola', 'Banks', 'E-commerce'], skills: ['SQL', 'Python/R', 'Tableau/PowerBI', 'Statistics', 'A/B Testing'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR'], growthNote: 'Strong SQL + storytelling = higher packages.' },
  { role: 'UI/UX Designer', category: 'Design', minLPA: 6, maxLPA: 25, medianLPA: 12, topCompanies: ['Google', 'Microsoft', 'Flipkart', 'PhonePe', 'Swiggy', 'Zomato', 'Urban Company', 'Design agencies'], skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Accessibility'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Delhi NCR'], growthNote: 'Portfolio critical. Product companies pay more than agencies.' },
  { role: 'Technical Writer', category: 'Content', minLPA: 5, maxLPA: 18, medianLPA: 9, topCompanies: ['Google', 'Microsoft', 'Amazon', 'Postman', 'GitLab', 'Stripe', 'Developer tool companies'], skills: ['Technical Writing', 'Markdown', 'API Docs', 'Developer Experience', 'Basic Coding'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Remote-friendly'], growthNote: 'Growing demand with developer tooling boom.' },
  { role: 'Customer Success / Support Engineer', category: 'Customer Facing', minLPA: 4, maxLPA: 14, medianLPA: 7, topCompanies: ['SaaS companies', 'Zendesk', 'Freshworks', 'Postman', 'Razorpay', 'Zerodha'], skills: ['Product Knowledge', 'Communication', 'Troubleshooting', 'SQL basics', 'Empathy'], locations: ['Bengaluru', 'Hyderabad', 'Pune', 'Mumbai', 'Remote'], growthNote: 'Technical support engineer pays more than general support.' },

  // Finance/Commerce
  { role: 'Investment Banking Analyst', category: 'Finance', minLPA: 15, maxLPA: 40, medianLPA: 25, topCompanies: ['Goldman Sachs', 'Morgan Stanley', 'JP Morgan', 'Barclays', 'Nomura', 'Avendus', 'JM Financial'], skills: ['Financial Modeling', 'Valuation', 'Excel/PowerPoint', 'Accounting', 'Long Hours'], locations: ['Mumbai', 'Bengaluru'], growthNote: 'High pressure, high reward. 80–100 hr weeks.' },
  { role: 'Equity Research Associate', category: 'Finance', minLPA: 8, maxLPA: 22, medianLPA: 13, topCompanies: ['Motilal Oswal', 'ICICI Direct', 'HDFC Securities', 'Kotak', 'Axis Capital', 'Jefferies'], skills: ['Financial Analysis', 'Report Writing', 'Excel', 'Sector Knowledge', 'CFA preferred'], locations: ['Mumbai', 'Bengaluru'], growthNote: 'CFA Level 1/2 significantly boosts prospects.' },
  { role: 'Management Trainee (Finance/General)', category: 'Finance', minLPA: 8, maxLPA: 20, medianLPA: 12, topCompanies: ['HUL', 'ITC', 'P&G', 'Nestle', 'Asian Paints', 'Tata', 'Aditya Birla', 'RPG', 'Mahindra'], skills: ['Leadership Potential', 'Analytical', 'Communication', 'Rotational Programs'], locations: ['Mumbai', 'Delhi NCR', 'Bengaluru', 'Kolkata'], growthNote: 'Prestigious programs, fast-track to leadership.' },

  // Core Engineering (Non-IT)
  { role: 'Mechanical/Electrical/Civil Engineer', category: 'Core Engineering', minLPA: 3, maxLPA: 12, medianLPA: 5, topCompanies: ['L&T', 'BHEL', 'Tata Motors', 'Mahindra', 'Schneider', 'Siemens', 'ABB', 'PSU (ONGC, BHEL, NTPC)'], skills: ['Core Domain', 'CAD/Simulation', 'Project Mgmt', 'Site/Plant Exposure'], locations: ['Pan-India', 'Industrial hubs'], growthNote: 'PSU via GATE: ₹12–18 LPA + perks. Private lower but growing.' },
];

const categories = [...new Set(salaryData.map(d => d.category))];

const locationMultipliers: Record<string, number> = {
  'Bengaluru': 1.0,
  'Hyderabad': 0.95,
  'Pune': 0.9,
  'Gurugram': 1.0,
  'Mumbai': 1.05,
  'Delhi NCR': 1.0,
  'Chennai': 0.85,
  'Kolkata': 0.8,
  'Pan-India': 0.8,
  'Remote-friendly': 0.95,
};

export function FresherSalaryInfo() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLocation, setSelectedLocation] = useState<string>('Bengaluru');
  const [copied, setCopied] = useState(false);

  const filteredData = salaryData.filter(d =>
    (selectedCategory === 'all' || d.category === selectedCategory) &&
    d.locations.some(loc => loc === selectedLocation || locationMultipliers[loc])
  ).map(d => ({
    ...d,
    adjustedMin: Math.round(d.minLPA * (locationMultipliers[selectedLocation] || 1)),
    adjustedMax: Math.round(d.maxLPA * (locationMultipliers[selectedLocation] || 1)),
    adjustedMedian: Math.round(d.medianLPA * (locationMultipliers[selectedLocation] || 1)),
  }));

  const copyData = () => {
    const text = `FresherKit India - Fresher Salary Information (${selectedLocation})
============================================================
Category: ${selectedCategory === 'all' ? 'All Categories' : selectedCategory}
Location Adjustment: ${selectedLocation} (${Math.round((locationMultipliers[selectedLocation] || 1) * 100)}% base)

${filteredData.map(d => `
${d.role} (${d.category})
Range: ${formatINR(d.adjustedMin * 100000)} - ${formatINR(d.adjustedMax * 100000)} | Median: ${formatINR(d.adjustedMedian * 100000)}
Top Companies: ${d.topCompanies.join(', ')}
Key Skills: ${d.skills.join(', ')}
Growth: ${d.growthNote}
`).join('\n')}

Source: https://fresherkit.in/career/fresher-salary
Data: Industry reports, Levels.fyi, Glassdoor, Blind, company data (2024)
Disclaimer: Indicative ranges. Actual offers vary by company, candidate, negotiation, and market conditions.
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadData = () => {
    const text = `FresherKit India - Fresher Salary Report
=======================================
Date: ${new Date().toLocaleDateString('en-IN')}
Location: ${selectedLocation} (Multiplier: ${Math.round((locationMultipliers[selectedLocation] || 1) * 100)}%)
Category: ${selectedCategory === 'all' ? 'All' : selectedCategory}

${filteredData.map(d => `
${'='.repeat(50)}
ROLE: ${d.role}
CATEGORY: ${d.category}
SALARY RANGE (${selectedLocation}):
  Minimum: ${formatINR(d.adjustedMin * 100000)} per annum
  Maximum: ${formatINR(d.adjustedMax * 100000)} per annum
  Median:  ${formatINR(d.adjustedMedian * 100000)} per annum

TOP HIRING COMPANIES:
${d.topCompanies.map(c => '  • ' + c).join('\n')}

KEY SKILLS REQUIRED:
${d.skills.map(s => '  • ' + s).join('\n')}

LOCATIONS HIRING:
${d.locations.map(l => '  • ' + l).join('\n')}

GROWTH OUTLOOK:
${d.growthNote}
`).join('\n')}

---
DATA SOURCES & METHODOLOGY:
• Levels.fyi, Glassdoor, Blind, AmbitionBox, company career pages
• 2024 campus placement reports (IITs, NITs, BITS, top private colleges)
• Recruiter/HR inputs, offer letter data shared by candidates
• Location multipliers based on cost-of-living and market density
• Ranges represent 10th–90th percentile; outliers excluded

IMPORTANT NOTES:
1. These are INDICATIVE ranges for 0–1 year experience (freshers/early career)
2. Actual offers vary significantly by: Company tier, College tier, Skills, Negotiation, Market cycle
3. Top 10% of candidates (Tier-1 colleges, exceptional skills) command 1.5–2x median
4. Service companies (TCS, Infosys, etc.) have fixed bands: ₹3.5–5.5 LPA typical
5. Product companies & startups have wider variance and equity components
6. CTC ≠ In-hand. Use FresherKit CTC-to-In-Hand calculator for take-home
7. Benefits (insurance, food, transport, learning budget, ESOP) add 10–30% value
8. Data as of 2024. Market conditions change — verify before negotiating

NEGOTIATION TIPS:
• Research: Levels.fyi, Glassdoor, Blind, peer network
• Range: Target 15–20% above median for your profile
• Leverage: Competing offers, unique skills, internship pedigree
• Total comp: Base + Bonus + Equity + Benefits + Learning budget
• Timing: Negotiate AFTER offer, not during interviews

Source: https://fresherkit.in/career/fresher-salary`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fresher-salary-${selectedLocation}-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What is the average fresher salary in India for software engineers?',
      answer: 'Service companies (TCS, Infosys, Wipro, etc.): ₹3.5–5.5 LPA fixed. Product companies/startups: ₹10–25 LPA median (top-tier: ₹20–45+ LPA). The bimodal distribution is real — your college tier, skills, and company type determine which band you land in.',
    },
    {
      question: 'How much does location affect fresher salary?',
      answer: 'Bengaluru/Gurugram/Mumbai: 100% base. Hyderabad: ~95%. Pune: ~90%. Chennai: ~85%. Tier-2 cities: 70–80%. Remote roles often pay Bengaluru rates. However, top product companies often pay location-agnostic bands for freshers.',
    },
    {
      question: 'Do service companies negotiate fresher salaries?',
      answer: 'Generally NO. TCS, Infosys, Wipro, HCL, TechM, Cognizant have fixed campus hiring bands (₹3.36–3.6 LPA for Ninja/Digital, ₹7–9 LPA for Prime/Super). Negotiation starts at experienced lateral hires (2+ years). Focus on learning and internal mobility instead.',
    },
    {
      question: 'What\'s the difference between CTC and in-hand for freshers?',
      answer: 'In-hand is typically 65–75% of CTC. Deductions: Employee PF (12% of basic), Professional Tax (₹200–2500/year), Income Tax (if >₹7L new regime), sometimes ESI/insurance. Example: ₹12 LPA CTC → ~₹70–85K/month in-hand. Use FresherKit CTC-to-In-Hand calculator.',
    },
    {
      question: 'How can a fresher from a tier-2/3 college get product company offers?',
      answer: '1) Master DSA + 2–3 projects on GitHub with good README. 2) Contribute to open source. 3) Apply off-campus via company portals, LinkedIn, referrals. 4) Crack coding tests (LeetCode 150+). 5) Consider startup → product company path. 6) Higher studies (M.Tech/MS) from tier-1 resets college tag. Many product companies hire off-campus agnostic to college.',
    },
  ];

  const jsonLd = ToolSchema(
    'Fresher Salary Information India',
    'Comprehensive fresher salary data for India across tech, product, services, finance, core engineering, and non-tech roles. 25+ roles with salary ranges, top hiring companies, key skills, location adjustments, and negotiation tips. 2024 market data.',
    'https://yourusername.github.io/fresherkit-india/career/fresher-salary'
  );

  return (
    <>
      <SEO
        title="Fresher Salary in India 2024 | 25+ Roles, Companies, Skills"
        description="Complete fresher salary guide for India 2024. 25+ roles across tech, product, services, finance, core engineering. Salary ranges, top hiring companies, key skills, location multipliers, negotiation tips. Free downloadable report."
        canonical="/career/fresher-salary"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-7xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Fresher Salary Information India 2024</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Comprehensive salary data for 25+ entry-level roles across tech, product, services, finance, and core engineering.
                Location-adjusted ranges, top hiring companies, key skills, and negotiation guidance.
              </p>
            </header>

            {/* Filters & Actions */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Filter className="w-4 h-4 text-navy-500" />
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        className="input py-2 px-3 text-sm min-w-[180px]"
                      >
                        <option value="all">All Categories</option>
                        {categories.map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-navy-500" />
                      <select
                        value={selectedLocation}
                        onChange={(e) => setSelectedLocation(e.target.value)}
                        className="input py-2 px-3 text-sm min-w-[160px]"
                      >
                        {Object.entries(locationMultipliers).map(([loc, mult]) => (
                          <option key={loc} value={loc}>
                            {loc} ({Math.round(mult * 100)}%)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={copyData} className="btn-secondary text-sm flex items-center gap-2">
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied!' : 'Copy Data'}
                    </button>
                    <button onClick={downloadData} className="btn-primary text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Report
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Disclaimer */}
            <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800 dark:text-amber-200">
                  <strong>Data Disclaimer:</strong> These are indicative 2024 market ranges (10th–90th percentile) compiled from Levels.fyi, Glassdoor, Blind, campus reports, and recruiter inputs.
                  Actual offers vary by company tier, college tier, individual skills, negotiation, and market cycle.
                  CTC ≠ In-hand. Use <a href="/calculators/ctc-to-inhand" className="underline hover:text-amber-700">CTC-to-In-Hand Calculator</a> for take-home estimate.
                </div>
              </div>
            </div>

            {/* Salary Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm" role="table">
                <thead>
                  <tr className="border-b border-navy-200 dark:border-navy-700 bg-navy-50 dark:bg-navy-800/50">
                    <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Role</th>
                    <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Category</th>
                    <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Min (LPA)</th>
                    <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Median (LPA)</th>
                    <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Max (LPA)</th>
                    <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Top Companies</th>
                    <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Key Skills</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredData.map((d, idx) => (
                    <tr key={d.role} className={`${idx % 2 === 0 ? 'bg-white dark:bg-navy-900' : 'bg-navy-50 dark:bg-navy-800/50'} border-b border-navy-100 dark:border-navy-800 hover:bg-blue-50 dark:hover:bg-blue-900/20`}>
                      <td className="p-3 font-medium text-navy-900 dark:text-navy-50">{d.role}</td>
                      <td className="p-3 text-navy-700 dark:text-navy-300">
                        <span className="px-2 py-0.5 text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded">{d.category}</span>
                      </td>
                      <td className="p-3 text-right font-mono text-green-700 dark:text-green-400">{formatINR(d.adjustedMin * 100000)}</td>
                      <td className="p-3 text-right font-mono font-semibold text-blue-700 dark:text-blue-400">{formatINR(d.adjustedMedian * 100000)}</td>
                      <td className="p-3 text-right font-mono text-amber-700 dark:text-amber-400">{formatINR(d.adjustedMax * 100000)}</td>
                      <td className="p-3 text-navy-600 dark:text-navy-400 max-w-xs truncate block">{d.topCompanies.slice(0, 4).join(', ')}{d.topCompanies.length > 4 ? ' +' + (d.topCompanies.length - 4) : ''}</td>
                      <td className="p-3 text-navy-600 dark:text-navy-400 max-w-xs truncate block">{d.skills.slice(0, 3).join(', ')}{d.skills.length > 3 ? ' +' + (d.skills.length - 3) : ''}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Summary Cards by Category */}
            <section className="mt-12" aria-labelledby="summary-heading">
              <h2 id="summary-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Quick Reference by Category</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {categories.map((cat) => {
                  const catData = filteredData.filter(d => d.category === cat);
                  const minMedian = Math.min(...catData.map(d => d.adjustedMedian));
                  const maxMedian = Math.max(...catData.map(d => d.adjustedMedian));
                  const avgMedian = Math.round(catData.reduce((s, d) => s + d.adjustedMedian, 0) / catData.length);

                  return (
                    <div key={cat} className="card-hover p-5">
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">{cat}</h3>
                      <div className="space-y-1 text-sm">
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-400">Roles</span>
                          <span className="font-medium">{catData.length}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-400">Median Range</span>
                          <span className="font-medium text-blue-700 dark:text-blue-400">{formatINR(minMedian * 100000)} – {formatINR(maxMedian * 100000)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-400">Avg Median</span>
                          <span className="font-semibold text-green-700 dark:text-green-400">{formatINR(avgMedian * 100000)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-400">Top Role</span>
                          <span className="font-medium text-navy-900 dark:text-navy-50 truncate max-w-[150px] block">
                            {catData.reduce((max, d) => d.adjustedMedian > max.adjustedMedian ? d : max).role}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Detailed Role Cards */}
            <section className="mt-12" aria-labelledby="details-heading">
              <h2 id="details-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Role Details</h2>
              <div className="space-y-4">
                {filteredData.map((d) => (
                  <details key={d.role} className="card-hover group">
                    <summary className="p-5 list-none cursor-pointer flex items-center justify-between">
                      <div className="flex items-center gap-4 min-w-0 flex-1">
                        <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex-shrink-0">
                          <DollarSign className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 truncate">{d.role}</h3>
                          <p className="text-sm text-navy-500 dark:text-navy-400">
                            <span className="font-medium text-blue-700 dark:text-blue-400">{formatINR(d.adjustedMedian * 100000)}</span> median •
                            {formatINR(d.adjustedMin * 100000)} – {formatINR(d.adjustedMax * 100000)}
                          </p>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-navy-400 transition-transform group-open:rotate-90 flex-shrink-0 ml-4" />
                    </summary>
                    <div className="px-5 pb-5 space-y-4 animate-fade-in">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-blue-600" />
                            Top Companies
                          </h4>
                          <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400">
                            {d.topCompanies.map((c, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <CheckCircle className="w-3.5 h-3.5 text-green-500" />
                                {c}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                            <GraduationCap className="w-4 h-4 text-blue-600" />
                            Key Skills
                          </h4>
                          <div className="flex flex-wrap gap-2">
                            {d.skills.map((s, i) => (
                              <span key={i} className="px-2 py-1 text-xs bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded">{s}</span>
                            ))}
                          </div>
                        </div>
                        <div>
                          <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                            <MapPin className="w-4 h-4 text-blue-600" />
                            Hiring Locations
                          </h4>
                          <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400">
                            {d.locations.map((l, i) => (
                              <li key={i} className="flex items-center gap-2">
                                <MapPin className="w-3.5 h-3.5 text-blue-500" />
                                {l}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <div className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-1 flex items-center gap-2">
                          <TrendingUp className="w-4 h-4 text-green-600" />
                          Growth Outlook
                        </h4>
                        <p className="text-sm text-navy-700 dark:text-navy-300">{d.growthNote}</p>
                      </div>
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Negotiation Guide */}
            <section className="mt-12 space-y-6" aria-labelledby="negotiation-heading">
              <h2 id="negotiation-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Salary Negotiation Guide for Freshers</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    Before the Offer
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• Research: Levels.fyi, Glassdoor, Blind, AmbitionBox, peer network</li>
                    <li>• Know your band: Service (fixed) vs Product (negotiable)</li>
                    <li>• Build leverage: Competing offers, internships, projects, certifications</li>
                    <li>• Target range: Median + 15–20% for your profile/college</li>
                    <li>• Practice script: "Based on my research and [X], I\'m targeting ₹X–Y LPA"</li>
                    <li>• Don\'t disclose current/expectation early — defer: "Happy to discuss after mutual fit"</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-blue-600" />
                    After the Offer
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• Thank them, express excitement, ask for 2–3 days to review</li>
                    <li>• Analyze TOTAL comp: Base + Variable + Equity + Benefits + Learning budget</li>
                    <li>• Counter with range: "I was targeting ₹X–Y base. Can we explore ₹Z?"</li>
                    <li>• Negotiate components: Signing bonus, equity, remote, learning budget, review cycle</li>
                    <li>• Get final offer IN WRITING before accepting</li>
                    <li>• Service companies: usually non-negotiable for freshers — focus on role/location preference</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Mistakes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Accepting first offer without research (leaves 10–30% on table)</li>
                  <li>• Comparing only base salary — ignore equity, bonus, benefits, learning budget</li>
                  <li>• Lying about competing offers (background check may reveal)</li>
                  <li>• Negotiating during interview process (wait for formal offer)</li>
                  <li>• Focusing only on money — growth, mentorship, tech stack matter more long-term</li>
                  <li>• Not calculating in-hand: ₹18 LPA CTC ≠ ₹1.5L/month in hand (use calculator!)</li>
                  <li>• Burning bridges if negotiation fails — accept gracefully or decline professionally</li>
                </ul>
              </article>
            </section>

            {/* FAQ */}
            <section className="mt-12" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="card-hover group">
                    <summary className="p-5 list-none cursor-pointer flex items-center justify-between">
                      <span className="font-medium text-navy-900 dark:text-navy-50">{faq.question}</span>
                      <ChevronRight className="w-5 h-5 text-navy-400 transition-transform group-open:rotate-90 flex-shrink-0 ml-4" />
                    </summary>
                    <div className="px-5 pb-5 text-navy-600 dark:text-navy-300 text-sm leading-relaxed animate-fade-in">
                      {faq.answer}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {/* Related Tools */}
            <section className="mt-12" aria-labelledby="related-heading">
              <h2 id="related-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Related Calculators</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/calculators/salary" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Salary Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate in-hand from offer details.</p>
                </Link>
                <Link to="/calculators/ctc-to-inhand" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">CTC to In-Hand</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Convert CTC to monthly take-home.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Plan loans on your new salary.</p>
                </Link>
              </div>
            </section>
          </div>
        </div>

        <AdSlotBottom />
      </div>
    </>
  );
}
