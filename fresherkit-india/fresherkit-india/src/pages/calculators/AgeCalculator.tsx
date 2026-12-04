import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight, Calendar, Cake, Star, Zap } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateAge, formatNumber, type AgeInput, type AgeResult } from '../../utils/calculators';

export function AgeCalculator() {
  const [dateOfBirth, setDateOfBirth] = useState('');
  const [asOfDate, setAsOfDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<AgeResult | null>(null);

  const input: AgeInput = useMemo(() => ({
    dateOfBirth: dateOfBirth ? new Date(dateOfBirth) : new Date(),
    asOfDate: asOfDate ? new Date(asOfDate) : new Date(),
  }), [dateOfBirth, asOfDate]);

  const computeResult = () => {
    if (dateOfBirth) {
      setResult(calculateAge(input));
    }
  };

  computeResult();

  const copyResults = () => {
    if (!result || !dateOfBirth) return;
    const text = `FresherKit India - Age Calculator
Date of Birth: ${dateOfBirth}
As of Date: ${asOfDate}

Age: ${result.years} years, ${result.months} months, ${result.days} days
Total Days: ${formatNumber(result.totalDays)}
Total Weeks: ${formatNumber(result.totalWeeks)}
Total Months: ${formatNumber(result.totalMonths)}

Next Birthday: ${result.nextBirthday.toLocaleDateString('en-IN')}
Days Until Next Birthday: ${result.daysUntilNextBirthday}

Zodiac Sign: ${result.zodiacSign}
Chinese Zodiac: ${result.chineseZodiac}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/age`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    if (!result || !dateOfBirth) return;
    const text = `FresherKit India - Age Calculator Results
========================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

INPUT:
- Date of Birth: ${dateOfBirth}
- Calculate Age As Of: ${asOfDate}

RESULTS:
- Age: ${result.years} years, ${result.months} months, ${result.days} days
- Total Days Lived: ${formatNumber(result.totalDays)}
- Total Weeks: ${formatNumber(result.totalWeeks)}
- Total Months: ${formatNumber(result.totalMonths)}

NEXT BIRTHDAY:
- Date: ${result.nextBirthday.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
- Days Remaining: ${result.daysUntilNextBirthday}

ASTROLOGY:
- Western Zodiac: ${result.zodiacSign}
- Chinese Zodiac: ${result.chineseZodiac}

---
HOW AGE IS CALCULATED:
1. Years: Difference in calendar years
2. Months: Difference in calendar months (adjusted for days)
3. Days: Difference in calendar days (borrowing from previous month if needed)
4. Total Days: Exact difference in days between dates
5. Next Birthday: Next occurrence of birth month/day after "as of" date

COMMON USES:
- Government exam age eligibility (UPSC, SSC, banking, railways)
- School/college admission age criteria
- Retirement planning
- Legal age verification (voting: 18, driving: 18, senior citizen: 60)
- Insurance premium calculation

Source: https://fresherkit.in/calculators/age`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `age-calculation-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDobChange = (val: string) => {
    setDateOfBirth(val);
    computeResult();
  };

  const handleAsOfChange = (val: string) => {
    setAsOfDate(val);
    computeResult();
  };

  const faqs = [
    {
      question: 'How is age calculated for government exams (UPSC, SSC, etc.)?',
      answer: 'Most Indian government exams calculate age as on a specific cutoff date (usually 1st January or 1st August of the exam year). Enter your date of birth and the exam\'s cutoff date in "As of Date" to get your exact age for eligibility. Some exams have age relaxations for reserved categories (OBC: +3 years, SC/ST: +5 years, PwD: +10 years).',
    },
    {
      question: 'What is the difference between "completed age" and "running age"?',
      answer: 'Completed age is your age at your last birthday (what this calculator shows). Running age is completed age + 1 (the age you will turn on your next birthday). In India, official documents typically use completed age. For example, if you are 24 years, 11 months old, your completed age is 24, running age is 25.',
    },
    {
      question: 'How accurate is the zodiac sign calculation?',
      answer: 'Western zodiac signs are based on the tropical zodiac (sun position relative to seasons) and use fixed date ranges. These are accurate for the Gregorian calendar. Chinese zodiac is based on the lunar calendar year — this calculator uses the simplified year-based method (which is accurate for most purposes but may be off by a few weeks for January/February births near Lunar New Year).',
    },
    {
      question: 'Can I calculate age for a future date?',
      answer: 'Yes. Enter any future date in "As of Date" to know how old you will be on that date. Useful for: retirement planning (age at 60), exam eligibility in future years, visa applications requiring age at travel date, or milestone birthdays (when will I turn 50?).',
    },
    {
      question: 'Does this calculator handle leap years correctly?',
      answer: 'Yes. The calculator uses JavaScript\'s native Date object which correctly handles leap years. For someone born on 29 February, their birthday in non-leap years is considered 28 February (or 1 March, depending on jurisdiction). Total days calculation is exact regardless of leap years.',
    },
  ];

  const jsonLd = ToolSchema(
    'Age Calculator',
    'Free age calculator for India. Calculate exact age in years, months, days from date of birth. Includes next birthday countdown, zodiac signs, total days lived. Useful for government exam eligibility, admissions, retirement planning.',
    'https://yourusername.github.io/fresherkit-india/calculators/age'
  );

  return (
    <>
      <SEO
        title="Age Calculator | Calculate Exact Age from Date of Birth"
        description="Free age calculator for India. Calculate exact age in years, months, days from date of birth. Includes next birthday countdown, zodiac signs, total days lived. Useful for government exam eligibility, admissions, retirement planning."
        canonical="/calculators/age"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Age Calculator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Calculate your exact age in years, months, and days from date of birth.
                Includes next birthday countdown, zodiac signs, and total days lived.
                Essential for government exam eligibility and official documents.
              </p>
            </header>

            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-blue-600" />
                      Enter Dates
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Date of Birth <span className="text-blue-600">*</span></label>
                      <input
                        type="date"
                        className="input"
                        value={dateOfBirth}
                        onChange={(e) => handleDobChange(e.target.value)}
                        max={new Date().toISOString().split('T')[0]}
                        required
                      />
                      <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">Select your date of birth</p>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Calculate Age As Of</label>
                      <input
                        type="date"
                        className="input"
                        value={asOfDate}
                        onChange={(e) => handleAsOfChange(e.target.value)}
                      />
                      <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">Defaults to today. Change for exam cutoffs, future dates, etc.</p>
                    </div>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <p className="text-sm text-navy-600 dark:text-navy-400">
                        <Info className="w-4 h-4 inline-block mr-1" />
                        For government exams, use the official cutoff date (e.g., 01-01-2025 for UPSC 2025).
                      </p>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-5">
                    {result && dateOfBirth && (
                      <>
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            Your Age
                          </h3>
                          <div className="text-center mb-4">
                            <div className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-blue-400">
                              {result.years} years, {result.months} months, {result.days} days
                            </div>
                            <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">Completed Age</div>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Days</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalDays)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Weeks</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalWeeks)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Months</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalMonths)}</div>
                            </div>
                          </div>
                        </div>

                        {/* Next Birthday */}
                        <div className="bg-gradient-to-br from-pink-50 to-pink-100 dark:from-pink-900/30 dark:to-pink-900/20 rounded-xl p-6 border border-pink-200 dark:border-pink-800">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-pink-700 dark:text-pink-400">
                            <Cake className="w-5 h-5" />
                            Next Birthday
                          </h3>
                          <div className="text-center mb-4">
                            <div className="text-2xl font-bold text-pink-700 dark:text-pink-400">
                              {result.nextBirthday.toLocaleDateString('en-IN', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}
                            </div>
                            <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">
                              In <span className="font-bold text-pink-700 dark:text-pink-400">{result.daysUntilNextBirthday}</span> days
                            </div>
                          </div>
                          <div className="text-sm text-center">
                            You will turn <span className="font-bold">{result.years + 1}</span> years old
                          </div>
                        </div>

                        {/* Zodiac */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 dark:from-yellow-900/30 dark:to-yellow-900/20 rounded-xl p-5 border border-yellow-200 dark:border-yellow-800">
                            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2 text-yellow-700 dark:text-yellow-400">
                              <Star className="w-5 h-5" />
                              Western Zodiac
                            </h3>
                            <div className="text-2xl font-bold text-yellow-700 dark:text-yellow-400">{result.zodiacSign}</div>
                          </div>
                          <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/20 rounded-xl p-5 border border-purple-200 dark:border-purple-800">
                            <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2 text-purple-700 dark:text-purple-400">
                              <Zap className="w-5 h-5" />
                              Chinese Zodiac
                            </h3>
                            <div className="text-2xl font-bold text-purple-700 dark:text-purple-400">{result.chineseZodiac}</div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-2 gap-4 pt-4">
                          <button onClick={copyResults} className="btn-secondary flex items-center justify-center gap-2">
                            <Copy className="w-4 h-4" />
                            {copied ? 'Copied!' : 'Copy Result'}
                          </button>
                          <button onClick={downloadResults} className="btn-secondary flex items-center justify-center gap-2">
                            <Download className="w-4 h-4" />
                            Download
                          </button>
                        </div>
                      </>
                    )}

                    {!dateOfBirth && (
                      <div className="bg-navy-50 dark:bg-navy-800 rounded-xl p-8 text-center border border-navy-200 dark:border-navy-700">
                        <Calendar className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-2">Enter your date of birth</h3>
                        <p className="text-navy-600 dark:text-navy-400">Select a date above to calculate your exact age</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Age Calculation Guide</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Government Exam Age Limits (Typical)
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>UPSC Civil Services:</strong> 21–32 years (General), relaxations apply</li>
                    <li>• <strong>SSC CGL:</strong> 18–32 years (varies by post)</li>
                    <li>• <strong>Bank PO (IBPS/SBI):</strong> 20–30 years</li>
                    <li>• <strong>Railways (RRB NTPC):</strong> 18–33 years</li>
                    <li>• <strong>State PSC:</strong> Usually 21–40 years</li>
                    <li>• <strong>Defence (CDS/AFCAT):</strong> 19–25 years (varies)</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Legal Age Milestones in India
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>18 years:</strong> Voting, driving license, contract capacity, marriage (female)</li>
                    <li>• <strong>21 years:</strong> Marriage (male), alcohol purchase (most states)</li>
                    <li>• <strong>25 years:</strong> Lok Sabha/Assembly election candidacy</li>
                    <li>• <strong>30 years:</strong> Rajya Sabha candidacy</li>
                    <li>• <strong>35 years:</strong> President/VP/Governor eligibility</li>
                    <li>• <strong>60 years:</strong> Senior citizen benefits, retirement (many jobs)</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Notes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• This calculator gives completed age (age at last birthday). Some forms ask for "age as on date" which is the same.</li>
                  <li>• For exam eligibility, always check the official notification for exact cutoff date and age relaxation rules.</li>
                  <li>• Date of birth on 29 Feb: birthday celebrated on 28 Feb or 1 Mar in non-leap years (varies by organization).</li>
                  <li>• Age relaxations: OBC +3 years, SC/ST +5 years, PwD +10 years, Ex-servicemen +3 years (over and above category).</li>
                  <li>• Some exams have upper age limit relaxation for government employees, widows, divorced women, etc.</li>
                  <li>• Always carry original DOB proof (birth certificate, 10th marksheet, Aadhaar) for verification.</li>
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
                <Link to="/calculators/date-difference" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Date Difference Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate days, weeks, months between any two dates.</p>
                </Link>
                <Link to="/calculators/salary" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Salary Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate in-hand salary based on age and tax regime.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Plan loans based on your age and retirement timeline.</p>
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
