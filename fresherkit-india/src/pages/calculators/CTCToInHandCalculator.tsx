import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateCTCToInHand, formatINR, type CTCInput, type CTCResult } from '../../utils/calculators';

const defaultInput: CTCInput = {
  ctc: 1200000,
  basicPercent: 40,
  hraPercent: 20,
  specialAllowancePercent: 30,
  lta: 24000,
  bonus: 100000,
  pfEmployeePercent: 12,
  pfEmployerPercent: 12,
  professionalTax: 2400,
  taxRegime: 'new',
  age: 25,
  deductions80C: 150000,
  deductions80D: 25000,
};

const taxRegimeOptions = [
  { value: 'new', label: 'New Regime (Default FY 2024-25)', desc: 'Lower rates, fewer deductions. Std deduction: ₹75,000' },
  { value: 'old', label: 'Old Regime', desc: 'Higher rates, more deductions (80C, 80D, HRA). Std deduction: ₹50,000' },
];

const ageOptions = [
  { value: 25, label: 'Below 60 years' },
  { value: 60, label: '60–79 years (Senior Citizen)' },
  { value: 80, label: '80+ years (Super Senior Citizen)' },
];

export function CTCToInHandCalculator() {
  const [input, setInput] = useState<CTCInput>(defaultInput);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateCTCToInHand(input), [input]);

  const handleChange = (field: keyof CTCInput, value: number | string) => {
    setInput(prev => ({ ...prev, [field]: typeof value === 'string' ? parseFloat(value) || 0 : value }));
  };

  const copyResults = () => {
    const text = `FresherKit India - CTC to In-Hand Calculator Results
CTC: ${formatINR(input.ctc)}
Tax Regime: ${input.taxRegime === 'new' ? 'New' : 'Old'}

BREAKDOWN:
Monthly CTC: ${formatINR(result.monthlyCTC)}
Annual CTC: ${formatINR(result.annualCTC)}
Gross Monthly: ${formatINR(result.grossMonthly)}
Gross Annual: ${formatINR(result.grossAnnual)}

DEDUCTIONS (Monthly):
Employee PF: ${formatINR(result.employeePF)}
Professional Tax: ${formatINR(result.professionalTaxMonthly)}
Income Tax: ${formatINR(result.incomeTaxMonthly)}
Total Deductions: ${formatINR(result.employeePF + result.professionalTaxMonthly + result.incomeTaxMonthly)}

NET PAY:
Net Monthly (In-Hand): ${formatINR(result.netMonthly)}
Net Annual: ${formatINR(result.netAnnual)}

EMPLOYER CONTRIBUTIONS:
Employer PF (Monthly): ${formatINR(result.employerPF)}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/ctc-to-inhand`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - CTC to In-Hand Calculator Results
===================================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

INPUT PARAMETERS:
- Annual CTC: ${formatINR(input.ctc)}
- Basic %: ${input.basicPercent}%
- HRA %: ${input.hraPercent}%
- Special Allowance %: ${input.specialAllowancePercent}%
- LTA (Annual): ${formatINR(input.lta)}
- Bonus (Annual): ${formatINR(input.bonus)}
- Employee PF %: ${input.pfEmployeePercent}%
- Employer PF %: ${input.pfEmployerPercent}%
- Professional Tax (Annual): ${formatINR(input.professionalTax)}
- Tax Regime: ${input.taxRegime === 'new' ? 'New Regime (FY 2024-25)' : 'Old Regime'}
- Age: ${input.age} years
${input.taxRegime === 'old' ? `
- Section 80C Deduction: ${formatINR(input.deductions80C)}
- Section 80D Deduction: ${formatINR(input.deductions80D)}
` : ''}

CALCULATED BREAKDOWN:
- Monthly CTC: ${formatINR(result.monthlyCTC)}
- Annual CTC: ${formatINR(result.annualCTC)}
- Employer PF (Annual): ${formatINR(result.employerPF * 12)}
- Gross Annual Salary: ${formatINR(result.grossAnnual)}
- Gross Monthly Salary: ${formatINR(result.grossMonthly)}

MONTHLY DEDUCTIONS:
- Employee PF: ${formatINR(result.employeePF)}
- Professional Tax: ${formatINR(result.professionalTaxMonthly)}
- Income Tax: ${formatINR(result.incomeTaxMonthly)}
- Total Monthly Deductions: ${formatINR(result.employeePF + result.professionalTaxMonthly + result.incomeTaxMonthly)}

NET PAY:
- Net Monthly (In-Hand): ${formatINR(result.netMonthly)}
- Net Annual (In-Hand): ${formatINR(result.netAnnual)}

EMPLOYER CONTRIBUTIONS (Not part of your in-hand):
- Employer PF (Monthly): ${formatINR(result.employerPF)}
- Employer PF (Annual): ${formatINR(result.employerPF * 12)}

---
IMPORTANT NOTES:
1. CTC = Gross Salary + Employer PF
2. Gross Salary = CTC - Employer PF
3. In-Hand = Gross - Employee PF - Professional Tax - Income Tax
4. This calculator uses FY 2024-25 tax slabs.
5. Actual values may vary based on company policy and exact salary structure.

Source: https://fresherkit.in/calculators/ctc-to-inhand`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ctc-to-inhand-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What is the difference between CTC and In-Hand salary?',
      answer: 'CTC (Cost to Company) is the total amount a company spends on an employee annually. It includes Gross Salary + Employer PF + other employer contributions. In-Hand (Net) Salary is what you actually receive in your bank account after all deductions (Employee PF, Professional Tax, Income Tax). Typically, In-Hand is 65–75% of CTC.',
    },
    {
      question: 'Why is Employer PF not part of my in-hand salary?',
      answer: 'Employer PF contribution (usually 12% of basic) goes directly to your EPF account — it\'s a retirement benefit, not cash in hand. It\'s part of CTC but not part of your monthly take-home pay. Employee PF (also 12% of basic) is deducted from your gross salary.',
    },
    {
      question: 'How accurate is this calculator?',
      answer: 'This calculator provides estimates based on standard salary structures and FY 2024-25 tax slabs. Actual in-hand salary may vary due to: company-specific allowances, variable pay/bonus structure, food coupons, medical reimbursements, exact HRA exemption, investment proofs submitted, and state-specific professional tax rates.',
    },
    {
      question: 'What if my basic percentage is different?',
      answer: 'Basic salary typically ranges from 35–50% of CTC. Higher basic means higher PF contributions (both employee and employer) but also higher HRA exemption potential. Lower basic means more take-home but less retirement savings. Adjust the Basic % slider to match your offer letter.',
    },
    {
      question: 'Does this include variable pay/bonus?',
      answer: 'Yes, enter your expected annual bonus in the "Bonus" field. Note that bonus is fully taxable. Some companies pay variable pay quarterly or half-yearly — the tax treatment is the same. If your bonus is performance-linked and uncertain, you may want to calculate without it for a conservative estimate.',
    },
  ];

  const jsonLd = ToolSchema(
    'CTC to In-Hand Salary Calculator',
    'Free CTC to in-hand salary calculator for India. Convert annual CTC to monthly take-home pay with detailed tax breakdown under old and new tax regimes for FY 2024-25.',
    'https://yourusername.github.io/fresherkit-india/calculators/ctc-to-inhand'
  );

  return (
    <>
      <SEO
        title="CTC to In-Hand Salary Calculator India | FY 2024-25"
        description="Free CTC to in-hand calculator for India. Convert annual CTC to monthly take-home salary with tax breakdown under old and new tax regimes (FY 2024-25). Includes PF, professional tax, income tax."
        canonical="/calculators/ctc-to-inhand"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
                <Calculator className="w-4 h-4" />
                Updated for FY 2024-25 (AY 2025-26)
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">CTC to In-Hand Calculator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Convert your annual CTC to monthly in-hand salary. See detailed breakdown of gross salary, PF, professional tax, and income tax under both tax regimes.
              </p>
            </header>

            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      CTC & Salary Structure
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Annual CTC <span className="text-blue-600">*</span></label>
                      <input type="number" className="input" value={input.ctc} onChange={(e) => handleChange('ctc', e.target.value)} min="0" step="10000" placeholder="1200000" />
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Basic %</label>
                        <input type="number" className="input" value={input.basicPercent} onChange={(e) => handleChange('basicPercent', e.target.value)} min="0" max="100" step="1" placeholder="40" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">HRA %</label>
                        <input type="number" className="input" value={input.hraPercent} onChange={(e) => handleChange('hraPercent', e.target.value)} min="0" max="100" step="1" placeholder="20" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Special Allowance %</label>
                        <input type="number" className="input" value={input.specialAllowancePercent} onChange={(e) => handleChange('specialAllowancePercent', e.target.value)} min="0" max="100" step="1" placeholder="30" />
                      </div>
                    </div>

                    <p className="text-xs text-navy-500 dark:text-navy-400">Percentages should total ~100%. Remaining goes to other components.</p>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">LTA (Annual)</label>
                        <input type="number" className="input" value={input.lta} onChange={(e) => handleChange('lta', e.target.value)} min="0" step="1000" placeholder="24000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Bonus (Annual)</label>
                        <input type="number" className="input" value={input.bonus} onChange={(e) => handleChange('bonus', e.target.value)} min="0" step="10000" placeholder="100000" />
                      </div>
                    </div>

                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2 mt-6">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      PF & Professional Tax
                    </h2>

                    <div className="grid sm:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Employee PF %</label>
                        <input type="number" className="input" value={input.pfEmployeePercent} onChange={(e) => handleChange('pfEmployeePercent', e.target.value)} min="0" max="100" step="1" placeholder="12" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Employer PF %</label>
                        <input type="number" className="input" value={input.pfEmployerPercent} onChange={(e) => handleChange('pfEmployerPercent', e.target.value)} min="0" max="100" step="1" placeholder="12" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Prof. Tax (Annual)</label>
                        <input type="number" className="input" value={input.professionalTax} onChange={(e) => handleChange('professionalTax', e.target.value)} min="0" max="2500" step="100" placeholder="2400" />
                      </div>
                    </div>
                  </div>

                  {/* Right: Tax Settings & Results */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      Tax Settings
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Tax Regime</label>
                      <div className="space-y-2">
                        {taxRegimeOptions.map((opt) => (
                          <label key={opt.value} className={`flex items-start gap-3 p-3 rounded-lg border-2 cursor-pointer transition-all ${input.taxRegime === opt.value ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30' : 'border-navy-200 dark:border-navy-700 hover:border-blue-300'}`}>
                            <input
                              type="radio"
                              name="taxRegime"
                              value={opt.value}
                              checked={input.taxRegime === opt.value}
                              onChange={() => handleChange('taxRegime', opt.value)}
                              className="mt-1 w-4 h-4 text-blue-600 border-navy-300 focus:ring-blue-500"
                            />
                            <div>
                              <p className="font-medium text-navy-900 dark:text-navy-50">{opt.label}</p>
                              <p className="text-xs text-navy-500 dark:text-navy-400 mt-0.5">{opt.desc}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Age Group</label>
                      <select className="input" value={input.age} onChange={(e) => handleChange('age', parseInt(e.target.value))}>
                        {ageOptions.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>

                    <button
                      type="button"
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                    >
                      <ChevronRight className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-90' : ''}`} />
                      {showAdvanced ? 'Hide' : 'Show'} Advanced Deductions (Old Regime Only)
                    </button>

                    {showAdvanced && input.taxRegime === 'old' && (
                      <div className="space-y-4 pt-4 border-t border-navy-100 dark:border-navy-800 animate-fade-in">
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Section 80C (Max ₹1.5L)</label>
                            <input type="number" className="input" value={input.deductions80C} onChange={(e) => handleChange('deductions80C', e.target.value)} min="0" max="150000" step="1000" placeholder="150000" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Section 80D (Max ₹25K/₹50K)</label>
                            <input type="number" className="input" value={input.deductions80D} onChange={(e) => handleChange('deductions80D', e.target.value)} min="0" max={input.age >= 60 ? 50000 : 25000} step="1000" placeholder="25000" />
                          </div>
                        </div>
                        <p className="text-xs text-navy-500 dark:text-navy-400">
                          <Info className="w-3.5 h-3.5 inline-block mr-1" /> These deductions apply only under the Old Tax Regime.
                        </p>
                      </div>
                    )}

                    {showAdvanced && input.taxRegime === 'new' && (
                      <div className="pt-4 border-t border-navy-100 dark:border-navy-800 animate-fade-in">
                        <p className="text-sm text-navy-500 dark:text-navy-400">
                          <Info className="w-3.5 h-3.5 inline-block mr-1" /> Under the New Regime, only the Standard Deduction of ₹75,000 applies (auto-applied).
                        </p>
                      </div>
                    )}

                    {/* Results Summary */}
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                        Key Results
                      </h3>
                      <div className="space-y-3">
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-300">Monthly CTC</span>
                          <span className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.monthlyCTC)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-300">Gross Monthly</span>
                          <span className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.grossMonthly)}</span>
                        </div>
                        <div className="flex justify-between text-blue-700 dark:text-blue-400 font-medium border-t border-blue-200 dark:border-blue-800 pt-3">
                          <span>Net Monthly (In-Hand)</span>
                          <span className="text-xl">{formatINR(result.netMonthly)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-navy-500 dark:text-navy-400">
                          <span>Net Annual</span>
                          <span>{formatINR(result.netAnnual)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-navy-500 dark:text-navy-400">
                          <span>In-Hand % of CTC</span>
                          <span>{((result.netAnnual / input.ctc) * 100).toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Breakdown */}
                <div className="mt-8 pt-8 border-t border-navy-100 dark:border-navy-800">
                  <h2 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-blue-600" />
                    Detailed Breakdown
                  </h2>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Monthly Earnings */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-blue-600">
                        <Calculator className="w-4 h-4" /> Monthly Earnings
                      </h3>
                      <dl className="space-y-3 text-sm">
                        {Object.entries(result.breakdown.earnings).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800 last:border-0">
                            <dt className="text-navy-600 dark:text-navy-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                            <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(value)}</dd>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2 font-semibold text-navy-900 dark:text-navy-50 border-t border-navy-200 dark:border-navy-700">
                          <dt>Gross Monthly</dt>
                          <dd>{formatINR(result.grossMonthly)}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Monthly Deductions */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-red-600">
                        <Calculator className="w-4 h-4" /> Monthly Deductions
                      </h3>
                      <dl className="space-y-3 text-sm">
                        {Object.entries(result.breakdown.deductions).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800 last:border-0">
                            <dt className="text-navy-600 dark:text-navy-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                            <dd className="font-medium text-red-600 dark:text-red-400">−{formatINR(value)}</dd>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2 font-semibold text-navy-900 dark:text-navy-50 border-t border-navy-200 dark:border-navy-700">
                          <dt>Total Deductions</dt>
                          <dd className="text-red-600 dark:text-red-400">−{formatINR(result.employeePF + result.professionalTaxMonthly + result.incomeTaxMonthly)}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Annual Summary */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-amber-600">
                        <Calculator className="w-4 h-4" /> Annual Summary
                      </h3>
                      <dl className="space-y-3 text-sm">
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Annual CTC</dt>
                          <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(result.annualCTC)}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Employer PF (Annual)</dt>
                          <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(result.employerPF * 12)}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Gross Annual</dt>
                          <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(result.grossAnnual)}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Employee PF (Annual)</dt>
                          <dd className="font-medium text-red-600 dark:text-red-400">−{formatINR(result.employeePF * 12)}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Professional Tax (Annual)</dt>
                          <dd className="font-medium text-red-600 dark:text-red-400">−{formatINR(result.professionalTaxAnnual)}</dd>
                        </div>
                        <div className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800">
                          <dt className="text-navy-600 dark:text-navy-300">Income Tax (Annual)</dt>
                          <dd className="font-medium text-red-600 dark:text-red-400">−{formatINR(result.incomeTaxAnnual)}</dd>
                        </div>
                        <div className="flex justify-between pt-2 font-semibold text-blue-700 dark:text-blue-400 text-lg border-t border-navy-200 dark:border-navy-700">
                          <dt>Net Annual (In-Hand)</dt>
                          <dd>{formatINR(result.netAnnual)}</dd>
                        </div>
                      </dl>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <button onClick={copyResults} className="btn-secondary flex items-center gap-2">
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy Results'}
                  </button>
                  <button onClick={downloadResults} className="btn-secondary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download (.txt)
                  </button>
                  <Link to="/calculators/salary" className="btn-ghost flex items-center gap-2">
                    Try Detailed Salary Calculator
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Understanding CTC vs In-Hand</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    CTC Components
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Basic Salary:</strong> 35–50% of CTC. Base for PF, gratuity, HRA calculation.</li>
                    <li>• <strong>HRA:</strong> House Rent Allowance. Tax-exempt if rent paid (conditions apply).</li>
                    <li>• <strong>Special Allowance:</strong> Fully taxable. Balancing figure to reach CTC.</li>
                    <li>• <strong>LTA:</strong> Leave Travel Allowance. Exempt twice in 4-year block (conditions).</li>
                    <li>• <strong>Bonus/Variable Pay:</strong> Fully taxable. Often paid annually or quarterly.</li>
                    <li>• <strong>Employer PF:</strong> 12% of Basic. Part of CTC, not in-hand. Goes to EPF.</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Deductions from Gross
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Employee PF:</strong> 12% of Basic. Deducted monthly. Goes to your EPF account.</li>
                    <li>• <strong>Professional Tax:</strong> State tax. Max ₹2,500/year (e.g., MH: ₹2,500, KA: ₹2,400).</li>
                    <li>• <strong>Income Tax (TDS):</strong> Based on tax regime, deductions, and estimated annual income.</li>
                    <li>• <strong>Other deductions:</strong> ESI (if applicable), loan repayments, voluntary PF, etc.</li>
                    <li>• <strong>Net = Gross − All Deductions</strong></li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Notes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• This calculator assumes standard PF calculation on Basic salary only.</li>
                  <li>• Some companies calculate PF on Basic + DA or have PF ceiling (₹15,000/month).</li>
                  <li>• Gratuity (4.81% of Basic) is part of CTC but paid only after 5 years.</li>
                  <li>• Mediclaim/Group insurance premiums may be deducted from salary.</li>
                  <li>• Food coupons (Sodexo etc.) up to ₹50/meal are tax-exempt (old regime).</li>
                  <li>• Actual TDS depends on investment declarations submitted to employer (Form 12BB).</li>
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
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Salary Calculator India</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Detailed salary breakdown with old/new tax regime comparison.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate loan EMI, total interest, and amortization schedule.</p>
                </Link>
                <Link to="/calculators/percentage" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Percentage Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Quick percentage calculations for salary hikes, tax, etc.</p>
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
