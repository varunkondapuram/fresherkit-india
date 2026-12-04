import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight, Calendar, Clock, CalendarDays, CalendarRange } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateDateDifference, formatNumber, type DateDiffInput, type DateDiffResult } from '../../utils/calculators';

export function DateDifferenceCalculator() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [includeEndDate, setIncludeEndDate] = useState(false);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<DateDiffResult | null>(null);

  const input: DateDiffInput = useMemo(() => ({
    startDate: startDate ? new Date(startDate) : new Date(),
    endDate: endDate ? new Date(endDate) : new Date(),
    includeEndDate,
  }), [startDate, endDate, includeEndDate]);

  const computeResult = () => {
    if (startDate && endDate) {
      setResult(calculateDateDifference(input));
    }
  };

  computeResult();

  const copyResults = () => {
    if (!result || !startDate || !endDate) return;
    const text = `FresherKit India - Date Difference Calculator
Start Date: ${startDate}
End Date: ${endDate}
Include End Date: ${includeEndDate ? 'Yes' : 'No'}

Difference: ${result.years} years, ${result.months} months, ${result.days} days
Total Days: ${formatNumber(result.totalDays)}
Total Weeks: ${formatNumber(result.totalWeeks)} (${result.totalDays % 7} days)
Total Hours: ${formatNumber(result.totalHours)}
Total Minutes: ${formatNumber(result.totalMinutes)}
Total Seconds: ${formatNumber(result.totalSeconds)}
Business Days: ${formatNumber(result.businessDays)}
Weekends: ${formatNumber(result.weekends)}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/date-difference`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    if (!result || !startDate || !endDate) return;
    const text = `FresherKit India - Date Difference Calculator Results
===================================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

INPUT:
- Start Date: ${startDate}
- End Date: ${endDate}
- Include End Date: ${includeEndDate ? 'Yes' : 'No'}

RESULTS:
- Years: ${result.years}
- Months: ${result.months}
- Days: ${result.days}
- Total Difference: ${result.years} years, ${result.months} months, ${result.days} days

DETAILED BREAKDOWN:
- Total Days: ${formatNumber(result.totalDays)}
- Total Weeks: ${formatNumber(result.totalWeeks)} weeks ${result.totalDays % 7} days
- Total Hours: ${formatNumber(result.totalHours)}
- Total Minutes: ${formatNumber(result.totalMinutes)}
- Total Seconds: ${formatNumber(result.totalSeconds)}

WORKING DAYS ANALYSIS:
- Business Days (Mon-Fri): ${formatNumber(result.businessDays)}
- Weekends (Sat-Sun): ${formatNumber(result.weekends)}
- Weekend Percentage: ${((result.weekends / result.totalDays) * 100).toFixed(1)}%

---
COMMON USE CASES:
- Project duration planning
- Notice period calculation (30/60/90 days)
- Leave/leave balance calculation
- Age difference between two people
- Investment holding period
- Contract/lease duration
- Pregnancy due date calculation
- Event countdown

NOTES:
- Business days exclude Saturdays and Sundays only
- Public holidays are NOT excluded (varies by state/country)
- For exact working days, subtract public holidays manually
- Include End Date adds 1 day to total (useful for inclusive ranges)

Source: https://fresherkit.in/calculators/date-difference`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `date-difference-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleStartChange = (val: string) => {
    setStartDate(val);
    computeResult();
  };

  const handleEndChange = (val: string) => {
    setEndDate(val);
    computeResult();
  };

  const handleIncludeEndChange = (checked: boolean) => {
    setIncludeEndDate(checked);
    computeResult();
  };

  const swapDates = () => {
    const temp = startDate;
    setStartDate(endDate);
    setEndDate(temp);
  };

  const quickSet = (days: number) => {
    const start = new Date();
    const end = new Date();
    end.setDate(end.getDate() + days);
    setStartDate(start.toISOString().split('T')[0]);
    setEndDate(end.toISOString().split('T')[0]);
  };

  const faqs = [
    {
      question: 'What is the difference between "Include End Date" on and off?',
      answer: 'When "Include End Date" is OFF (default), the difference is the number of days BETWEEN the two dates (end - start). When ON, it adds 1 day, counting both start and end dates inclusively. Example: Jan 1 to Jan 2: OFF = 1 day, ON = 2 days. Use ON for inclusive ranges like "Jan 1 to Jan 31 = 31 days".',
    },
    {
      question: 'How are business days calculated?',
      answer: 'Business days count only Monday through Friday. Saturdays and Sundays are counted as weekends. Public holidays (national, state, bank holidays) are NOT automatically excluded as they vary by location and year. For precise working days, subtract applicable public holidays from the business days count.',
    },
    {
      question: 'Can I calculate notice period with this?',
      answer: 'Yes. For a 30-day notice period starting today, set start date as today and end date as today + 30 days. If notice period is "30 calendar days", use the total days. If "30 working days", use business days count. Check your employment contract for exact definition (calendar vs working days).',
    },
    {
      question: 'Does this handle leap years correctly?',
      answer: 'Yes. The calculator uses exact date arithmetic. For example, Feb 28 to Mar 1 in a leap year = 2 days (Feb 29 exists), in non-leap year = 1 day. Total days, hours, minutes, seconds are all calculated precisely using JavaScript\'s Date object which handles leap years correctly.',
    },
    {
      question: 'What if start date is after end date?',
      answer: 'The calculator automatically swaps the dates and calculates the positive difference. The result will be the same regardless of which date you enter first. This is useful when you\'re not sure which date is earlier.',
    },
  ];

  const jsonLd = ToolSchema(
    'Date Difference Calculator',
    'Free date difference calculator for India. Calculate days, weeks, months, years between two dates. Includes business days, weekends, hours, minutes, seconds. Useful for notice periods, project planning, leave calculation, age difference.',
    'https://yourusername.github.io/fresherkit-india/calculators/date-difference'
  );

  return (
    <>
      <SEO
        title="Date Difference Calculator | Days Between Dates"
        description="Free date difference calculator for India. Calculate exact days, weeks, months, years between two dates. Includes business days, weekends, hours, minutes, seconds. Useful for notice periods, project planning, leave calculation."
        canonical="/calculators/date-difference"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Date Difference Calculator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Calculate the exact difference between two dates in years, months, days, weeks, and business days.
                Perfect for notice periods, project timelines, leave planning, and age differences.
              </p>
            </header>

            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <CalendarRange className="w-5 h-5 text-blue-600" />
                      Select Dates
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Start Date <span className="text-blue-600">*</span></label>
                        <input
                          type="date"
                          className="input"
                          value={startDate}
                          onChange={(e) => handleStartChange(e.target.value)}
                          required
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">End Date <span className="text-blue-600">*</span></label>
                        <input
                          type="date"
                          className="input"
                          value={endDate}
                          onChange={(e) => handleEndChange(e.target.value)}
                          required
                        />
                      </div>
                    </div>

                    <button
                      onClick={swapDates}
                      className="btn-ghost flex items-center justify-center gap-2"
                      aria-label="Swap start and end dates"
                    >
                      <Calendar className="w-4 h-4" />
                      Swap Dates
                    </button>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input
                          type="checkbox"
                          className="w-4 h-4 text-blue-600 border-navy-300 rounded focus:ring-blue-500"
                          checked={includeEndDate}
                          onChange={(e) => handleIncludeEndChange(e.target.checked)}
                        />
                        <span className="text-sm font-medium text-navy-700 dark:text-navy-300">Include End Date (adds 1 day)</span>
                      </label>
                      <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">Enable for inclusive ranges (e.g., Jan 1 to Jan 31 = 31 days)</p>
                    </div>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <p className="text-sm font-medium text-navy-700 dark:text-navy-300 mb-3">Quick Presets</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        <button onClick={() => quickSet(7)} className="btn-ghost text-xs py-1.5">1 Week</button>
                        <button onClick={() => quickSet(30)} className="btn-ghost text-xs py-1.5">30 Days</button>
                        <button onClick={() => quickSet(60)} className="btn-ghost text-xs py-1.5">60 Days</button>
                        <button onClick={() => quickSet(90)} className="btn-ghost text-xs py-1.5">90 Days</button>
                        <button onClick={() => quickSet(180)} className="btn-ghost text-xs py-1.5">6 Months</button>
                        <button onClick={() => quickSet(365)} className="btn-ghost text-xs py-1.5">1 Year</button>
                        <button onClick={() => quickSet(365*2)} className="btn-ghost text-xs py-1.5">2 Years</button>
                        <button onClick={() => quickSet(365*5)} className="btn-ghost text-xs py-1.5">5 Years</button>
                      </div>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-5">
                    {result && startDate && endDate && (
                      <>
                        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                            <CheckCircle className="w-5 h-5 text-blue-600" />
                            Date Difference
                          </h3>
                          <div className="text-center mb-4">
                            <div className="text-3xl sm:text-4xl font-bold text-blue-700 dark:text-blue-400">
                              {result.years} years, {result.months} months, {result.days} days
                            </div>
                            <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">Total: {formatNumber(result.totalDays)} days</div>
                          </div>
                          <div className="grid grid-cols-3 gap-4 text-sm">
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Weeks</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalWeeks)} wks {result.totalDays % 7} days</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Hours</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalHours)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Minutes</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50">{formatNumber(result.totalMinutes)}</div>
                            </div>
                          </div>
                        </div>

                        {/* Business Days */}
                        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-green-700 dark:text-green-400">
                            <CalendarDays className="w-5 h-5" />
                            Working Days Analysis
                          </h3>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-4 text-center">
                              <div className="text-3xl font-bold text-green-700 dark:text-green-400">{formatNumber(result.businessDays)}</div>
                              <div className="text-sm text-navy-500 dark:text-navy-400">Business Days (Mon-Fri)</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-4 text-center">
                              <div className="text-3xl font-bold text-amber-600 dark:text-amber-400">{formatNumber(result.weekends)}</div>
                              <div className="text-sm text-navy-500 dark:text-navy-400">Weekends (Sat-Sun)</div>
                            </div>
                          </div>
                          <div className="mt-4 text-sm text-navy-600 dark:text-navy-400 text-center">
                            Weekend %: {((result.weekends / result.totalDays) * 100).toFixed(1)}% | Public holidays not included
                          </div>
                        </div>

                        {/* Precise Time */}
                        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-purple-700 dark:text-purple-400">
                            <Clock className="w-5 h-5" />
                            Precise Time Difference
                          </h3>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Seconds</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50 font-mono text-xs">{formatNumber(result.totalSeconds)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Minutes</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50 font-mono text-xs">{formatNumber(result.totalMinutes)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Hours</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50 font-mono text-xs">{formatNumber(result.totalHours)}</div>
                            </div>
                            <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                              <div className="text-navy-500 dark:text-navy-400">Total Days</div>
                              <div className="font-semibold text-navy-900 dark:text-navy-50 font-mono text-xs">{formatNumber(result.totalDays)}</div>
                            </div>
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

                    {(!startDate || !endDate) && (
                      <div className="bg-navy-50 dark:bg-navy-800 rounded-xl p-8 text-center border border-navy-200 dark:border-navy-700">
                        <Calendar className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
                        <h3 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-2">Select both dates</h3>
                        <p className="text-navy-600 dark:text-navy-400">Choose start and end dates above to calculate the difference</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Common Use Cases</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Employment & HR
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Notice period:</strong> 30/60/90 calendar or working days</li>
                    <li>• <strong>Probation period:</strong> Usually 3–6 months</li>
                    <li>• <strong>Leave balance:</strong> Days between join date and today</li>
                    <li>• <strong>Service tenure:</strong> For gratuity (5 years), pension eligibility</li>
                    <li>• <strong>Contract duration:</strong> Project start to end date</li>
                    <li>• <strong>Retirement countdown:</strong> Today to retirement date</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Finance & Legal
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Investment holding:</strong> Purchase to sale date for capital gains</li>
                    <li>• <strong>Loan tenure:</strong> Disbursement to closure date</li>
                    <li>• <strong>Insurance policy:</strong> Start to maturity/claim date</li>
                    <li>• <strong>Lease/rent agreement:</strong> Start to end date</li>
                    <li>• <strong>Court case duration:</strong> Filing to judgment date</li>
                    <li>• <strong>Statute of limitations:</strong> Incident to filing deadline</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <Info className="w-5 h-5 text-blue-600" />
                  Personal & Education
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• <strong>Age difference:</strong> Between siblings, partners, friends</li>
                  <li>• <strong>Event countdown:</strong> Days to wedding, vacation, exam, birthday</li>
                  <li>• <strong>Pregnancy:</strong> LMP to due date (280 days / 40 weeks)</li>
                  <li>• <strong>Study plan:</strong> Days until exam for scheduling</li>
                  <li>• <strong>Habit tracking:</strong> Days since quit smoking, started gym</li>
                  <li>• <strong>Anniversary:</strong> Years/months/days since special date</li>
                </ul>
              </article>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Notes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Business days exclude only Saturdays and Sundays. Public/bank holidays vary by state and year — subtract them manually for exact working days.</li>
                  <li>• "Include End Date" adds 1 day. Use for inclusive ranges (e.g., "Jan 1 to Jan 31 inclusive = 31 days").</li>
                  <li>• For notice periods, check your contract: "30 days" usually means calendar days, "30 working days" means business days.</li>
                  <li>• Leap years are handled correctly. Feb 28 to Mar 1 = 2 days in leap year, 1 day otherwise.</li>
                  <li>• Date order doesn't matter — the calculator always returns a positive difference.</li>
                  <li>• For legal/financial deadlines, always verify with official calendar and consult a professional.</li>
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
                <Link to="/calculators/age" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Age Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate exact age from date of birth.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate loan tenure from start and end dates.</p>
                </Link>
                <Link to="/calculators/salary" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Salary Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate salary for specific date ranges.</p>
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
