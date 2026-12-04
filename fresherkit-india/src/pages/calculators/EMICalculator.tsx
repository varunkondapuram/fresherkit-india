import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight, FileText } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateEMI, formatINR, formatNumber, type EMIInput, type EMIResult } from '../../utils/calculators';

const defaultInput: EMIInput = {
  principal: 500000,
  annualRate: 9.5,
  tenureYears: 5,
  tenureMonths: 0,
  processingFeePercent: 0.5,
  prepaymentAmount: 0,
  prepaymentAfterMonths: 0,
};

export function EMICalculator() {
  const [input, setInput] = useState<EMIInput>(defaultInput);
  const [showSchedule, setShowSchedule] = useState(false);
  const [showPrepayment, setShowPrepayment] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateEMI(input), [input]);

  const handleChange = (field: keyof EMIInput, value: number | string) => {
    setInput(prev => ({ ...prev, [field]: typeof value === 'string' ? parseFloat(value) || 0 : value }));
  };

  const copyResults = () => {
    const text = `FresherKit India - EMI Calculator Results
Loan Amount: ${formatINR(input.principal)}
Interest Rate: ${input.annualRate}% p.a.
Tenure: ${input.tenureYears} years ${input.tenureMonths} months
Processing Fee: ${input.processingFeePercent}%

RESULTS:
Monthly EMI: ${formatINR(result.emi)}
Total Interest: ${formatINR(result.totalInterest)}
Total Payment: ${formatINR(result.totalPayment)}
Processing Fee: ${formatINR(result.processingFee)}
Total Cost: ${formatINR(result.totalCost)}

${result.prepaymentSavings ? `
PREPAYMENT SAVINGS:
Interest Saved: ${formatINR(result.prepaymentSavings.interestSaved)}
Months Saved: ${result.prepaymentSavings.monthsSaved}
New Tenure: ${result.prepaymentSavings.newTenureMonths} months
` : ''}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/emi`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    let text = `FresherKit India - EMI Calculator Results
==========================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

INPUT PARAMETERS:
- Loan Amount (Principal): ${formatINR(input.principal)}
- Annual Interest Rate: ${input.annualRate}%
- Tenure: ${input.tenureYears} years ${input.tenureMonths} months (${input.tenureYears * 12 + input.tenureMonths} months)
- Processing Fee: ${input.processingFeePercent}%

${input.prepaymentAmount > 0 ? `
PREPAYMENT:
- Prepayment Amount: ${formatINR(input.prepaymentAmount)}
- After Month: ${input.prepaymentAfterMonths}
` : ''}

RESULTS:
- Monthly EMI: ${formatINR(result.emi)}
- Total Interest Payable: ${formatINR(result.totalInterest)}
- Total Principal + Interest: ${formatINR(result.totalPayment)}
- Processing Fee: ${formatINR(result.processingFee)}
- Total Cost of Loan: ${formatINR(result.totalCost)}

${result.prepaymentSavings ? `
PREPAYMENT BENEFITS:
- Interest Saved: ${formatINR(result.prepaymentSavings.interestSaved)}
- Months Saved: ${result.prepaymentSavings.monthsSaved}
- New Tenure: ${result.prepaymentSavings.newTenureMonths} months
` : ''}

AMORTIZATION SCHEDULE (First 12 months):
Month | EMI | Principal | Interest | Balance
${result.schedule.slice(0, 12).map(row =>
  `${row.month} | ${formatINR(row.emi)} | ${formatINR(row.principal)} | ${formatINR(row.interest)} | ${formatINR(row.balance)}`
).join('\n')}
${result.schedule.length > 12 ? '... (full schedule available on website)' : ''}

---
FORMULA: EMI = P × r × (1+r)^n / ((1+r)^n - 1)
Where P = Principal, r = Monthly Rate, n = Total Months

Disclaimer: This is an estimate. Actual EMI may vary due to rounding, processing fees, insurance, and bank-specific terms.
Check with your bank for exact figures.
Source: https://fresherkit.in/calculators/emi`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `emi-calculation-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const downloadFullSchedule = () => {
    let text = `FresherKit India - Full Amortization Schedule
==============================================
Loan: ${formatINR(input.principal)} | Rate: ${input.annualRate}% | Tenure: ${input.tenureYears}y ${input.tenureMonths}m
EMI: ${formatINR(result.emi)} | Total Interest: ${formatINR(result.totalInterest)}
Generated: ${new Date().toLocaleString('en-IN')}

Month | EMI | Principal | Interest | Balance
${result.schedule.map(row =>
  `${row.month} | ${formatINR(row.emi)} | ${formatINR(row.principal)} | ${formatINR(row.interest)} | ${formatINR(row.balance)}`
).join('\n')}

---
Source: https://fresherkit.in/calculators/emi`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `emi-full-schedule-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'How is EMI calculated?',
      answer: 'EMI = P × r × (1+r)^n / ((1+r)^n - 1), where P = principal loan amount, r = monthly interest rate (annual rate ÷ 12 ÷ 100), n = total number of months. This formula ensures the loan is fully paid off with equal monthly installments covering both principal and interest.',
    },
    {
      question: 'What is the difference between flat rate and reducing balance rate?',
      answer: 'This calculator uses reducing balance (standard for bank loans). Interest is calculated on the outstanding principal each month, which decreases over time. Flat rate calculates interest on the full principal for the entire tenure, making it more expensive. Always confirm your bank uses reducing balance.',
    },
    {
      question: 'Does processing fee affect EMI?',
      answer: 'Processing fee is usually charged upfront (deducted from loan disbursement) and does not change the EMI amount. However, it increases the effective cost of the loan. Some banks may add it to the principal, which would increase EMI. Check your loan agreement.',
    },
    {
      question: 'How does prepayment help?',
      answer: 'Prepayment reduces the outstanding principal, which reduces future interest. The EMI stays the same but the loan gets paid off faster, saving significant interest. Best to prepay early in the tenure when interest component is highest. Check for prepayment charges (usually nil for floating rate home loans).',
    },
    {
      question: 'What happens if I miss an EMI?',
      answer: 'Missed EMIs attract penal interest (typically 2-3% per month on overdue amount), late payment fees, and damage your credit score. The missed amount gets added to the next EMI. Contact your bank immediately if you anticipate difficulty — they may offer restructuring or moratorium.',
    },
  ];

  const jsonLd = ToolSchema(
    'EMI Calculator',
    'Free loan EMI calculator for India. Calculate monthly EMI, total interest, amortization schedule for home loans, car loans, personal loans. Supports prepayment analysis and processing fees.',
    'https://yourusername.github.io/fresherkit-india/calculators/emi'
  );

  return (
    <>
      <SEO
        title="EMI Calculator India | Home, Car, Personal Loan EMI"
        description="Free EMI calculator for India. Calculate monthly EMI, total interest, amortization schedule for home loans, car loans, personal loans. Includes prepayment analysis, processing fees, and downloadable schedule."
        canonical="/calculators/emi"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">EMI Calculator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Calculate loan EMI, total interest, and amortization schedule for home loans, car loans, and personal loans.
                Supports prepayment analysis to see interest savings.
              </p>
            </header>

            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      Loan Details
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Loan Amount (Principal) <span className="text-blue-600">*</span></label>
                      <input type="number" className="input" value={input.principal} onChange={(e) => handleChange('principal', e.target.value)} min="1000" step="10000" placeholder="500000" />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Annual Interest Rate (%) <span className="text-blue-600">*</span></label>
                      <input type="number" className="input" value={input.annualRate} onChange={(e) => handleChange('annualRate', e.target.value)} min="0.1" max="30" step="0.1" placeholder="9.5" />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Tenure (Years)</label>
                        <input type="number" className="input" value={input.tenureYears} onChange={(e) => handleChange('tenureYears', e.target.value)} min="0" max="30" step="1" placeholder="5" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Tenure (Months)</label>
                        <input type="number" className="input" value={input.tenureMonths} onChange={(e) => handleChange('tenureMonths', e.target.value)} min="0" max="11" step="1" placeholder="0" />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Processing Fee (%)</label>
                      <input type="number" className="input" value={input.processingFeePercent} onChange={(e) => handleChange('processingFeePercent', e.target.value)} min="0" max="5" step="0.1" placeholder="0.5" />
                    </div>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <label className="flex items-center gap-2 cursor-pointer">
                        <input type="checkbox" className="w-4 h-4 text-blue-600 border-navy-300 rounded focus:ring-blue-500" checked={showPrepayment} onChange={() => setShowPrepayment(!showPrepayment)} />
                        <span className="text-sm font-medium text-navy-700 dark:text-navy-300">Add Prepayment (Optional)</span>
                      </label>
                    </div>

                    {showPrepayment && (
                      <div className="space-y-4 pt-4 animate-fade-in">
                        <div>
                          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Prepayment Amount</label>
                          <input type="number" className="input" value={input.prepaymentAmount} onChange={(e) => handleChange('prepaymentAmount', e.target.value)} min="0" step="1000" placeholder="100000" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Prepay After Month</label>
                          <input type="number" className="input" value={input.prepaymentAfterMonths} onChange={(e) => handleChange('prepaymentAfterMonths', e.target.value)} min="1" max={input.tenureYears * 12 + input.tenureMonths - 1} step="1" placeholder="12" />
                        </div>
                        <p className="text-xs text-navy-500 dark:text-navy-400">Prepayment reduces principal, saving interest and shortening tenure. EMI remains same.</p>
                      </div>
                    )}
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-5">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                        Your EMI
                      </h3>
                      <div className="text-center mb-6">
                        <div className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-blue-400">{formatINR(result.emi)}</div>
                        <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">Monthly EMI</div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                          <div className="text-navy-500 dark:text-navy-400">Total Interest</div>
                          <div className="font-semibold text-red-600 dark:text-red-400">{formatINR(result.totalInterest)}</div>
                        </div>
                        <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                          <div className="text-navy-500 dark:text-navy-400">Total Payment</div>
                          <div className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.totalPayment)}</div>
                        </div>
                        <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                          <div className="text-navy-500 dark:text-navy-400">Processing Fee</div>
                          <div className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.processingFee)}</div>
                        </div>
                        <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3">
                          <div className="text-navy-500 dark:text-navy-400">Total Cost</div>
                          <div className="font-semibold text-blue-700 dark:text-blue-400">{formatINR(result.totalCost)}</div>
                        </div>
                      </div>
                    </div>

                    {result.prepaymentSavings && (
                      <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/20 rounded-xl p-5 border border-green-200 dark:border-green-800">
                        <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2 text-green-700 dark:text-green-400">
                          <CheckCircle className="w-5 h-5" />
                          Prepayment Savings
                        </h3>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div>
                            <div className="text-navy-500 dark:text-navy-400">Interest Saved</div>
                            <div className="font-semibold text-green-700 dark:text-green-400">{formatINR(result.prepaymentSavings.interestSaved)}</div>
                          </div>
                          <div>
                            <div className="text-navy-500 dark:text-navy-400">Months Saved</div>
                            <div className="font-semibold text-green-700 dark:text-green-400">{result.prepaymentSavings.monthsSaved}</div>
                          </div>
                          <div>
                            <div className="text-navy-500 dark:text-navy-400">New Tenure</div>
                            <div className="font-semibold text-green-700 dark:text-green-400">{result.prepaymentSavings.newTenureMonths} months</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <button onClick={copyResults} className="btn-secondary flex items-center justify-center gap-2">
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy Results'}
                      </button>
                      <button onClick={downloadResults} className="btn-secondary flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Summary
                      </button>
                    </div>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <button onClick={() => setShowSchedule(!showSchedule)} className="btn-ghost w-full flex items-center justify-center gap-2">
                        <FileText className="w-4 h-4" />
                        {showSchedule ? 'Hide' : 'Show'} Full Amortization Schedule
                        <ChevronRight className={`w-4 h-4 transition-transform ${showSchedule ? 'rotate-90' : ''}`} />
                      </button>
                      {showSchedule && (
                        <button onClick={downloadFullSchedule} className="btn-secondary w-full mt-3 flex items-center justify-center gap-2">
                          <Download className="w-4 h-4" />
                          Download Full Schedule
                        </button>
                      )}
                    </div>
                  </div>
                </div>

                {/* Amortization Schedule */}
                {showSchedule && (
                  <div className="mt-8 pt-8 border-t border-navy-100 dark:border-navy-800 animate-slide-up">
                    <h2 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      Amortization Schedule
                    </h2>
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm" role="table">
                        <thead>
                          <tr className="border-b border-navy-200 dark:border-navy-700">
                            <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Month</th>
                            <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">EMI</th>
                            <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Principal</th>
                            <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Interest</th>
                            <th className="text-right p-3 font-medium text-navy-600 dark:text-navy-400">Balance</th>
                          </tr>
                        </thead>
                        <tbody>
                          {result.schedule.map((row, idx) => (
                            <tr key={row.month} className={`${idx % 2 === 0 ? 'bg-navy-50 dark:bg-navy-800/50' : ''} border-b border-navy-100 dark:border-navy-800`}>
                              <td className="p-3 text-navy-900 dark:text-navy-50 font-medium">{row.month}</td>
                              <td className="p-3 text-right text-navy-700 dark:text-navy-300">{formatINR(row.emi)}</td>
                              <td className="p-3 text-right text-blue-600 dark:text-blue-400 font-medium">{formatINR(row.principal)}</td>
                              <td className="p-3 text-right text-red-600 dark:text-red-400">{formatINR(row.interest)}</td>
                              <td className="p-3 text-right text-navy-900 dark:text-navy-50 font-medium">{formatINR(row.balance)}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                    {result.schedule.length > 24 && (
                      <p className="text-sm text-navy-500 dark:text-navy-400 mt-3 text-center">
                        Showing all {result.schedule.length} months. <button onClick={downloadFullSchedule} className="text-blue-600 hover:underline">Download full schedule</button>
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Loan EMI Guide</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Typical Interest Rates (2024)
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Home Loan:</strong> 8.5–10.5% (floating), 9–11% (fixed)</li>
                    <li>• <strong>Car Loan:</strong> 9–12% (new), 11–15% (used)</li>
                    <li>• <strong>Personal Loan:</strong> 10.5–18% (based on credit score)</li>
                    <li>• <strong>Education Loan:</strong> 9–12% (with subsidy schemes)</li>
                    <li>• <strong>Loan Against Property:</strong> 9–12%</li>
                    <li>• <strong>Two Wheeler Loan:</strong> 10–16%</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Smart Borrowing Tips
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• Compare offers from 3+ banks before deciding</li>
                    <li>• Check for zero prepayment charges (mandatory for floating rate)</li>
                    <li>• Shorter tenure = less total interest, higher EMI</li>
                    <li>• Maintain credit score {'>'}750 for best rates</li>
                    <li>• Consider loan insurance for large amounts</li>
                    <li>• Read fine print: processing fee, foreclosure charges, late fees</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Disclaimers
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• This calculator uses standard reducing balance method. Actual EMI may vary slightly due to bank rounding.</li>
                  <li>• Processing fee is typically deducted upfront from disbursement, not added to EMI.</li>
                  <li>• Interest rates shown are indicative. Check with bank for current rates.</li>
                  <li>• Home loans may have floating rates that change with RBI repo rate.</li>
                  <li>• Prepayment charges: Nil for floating rate home loans (RBI guideline). May apply for fixed rate/personal loans.</li>
                  <li>• This tool is for estimation only. Final loan terms subject to bank approval and documentation.</li>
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
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate in-hand salary to know your loan eligibility.</p>
                </Link>
                <Link to="/calculators/ctc-to-inhand" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">CTC to In-Hand</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Convert CTC to monthly take-home for budgeting.</p>
                </Link>
                <Link to="/calculators/percentage" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Percentage Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate interest rate changes, loan comparisons.</p>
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
