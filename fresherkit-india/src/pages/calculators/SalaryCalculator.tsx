import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronDown, ChevronUp } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateSalary, formatINR, formatNumber, type SalaryInput, type SalaryResult } from '../../utils/calculators';

const defaultInput: SalaryInput = {
  basic: 50000,
  hra: 20000,
  specialAllowance: 15000,
  lta: 2000,
  otherAllowances: 5000,
  bonus: 100000,
  pfEmployee: 6000,
  pfEmployer: 6000,
  professionalTax: 2400,
  taxRegime: 'new',
  age: 25,
  deductions80C: 150000,
  deductions80D: 25000,
  standardDeduction: 75000,
  hraExemption: 180000,
};

const taxRegimeOptions = [
  { value: 'new', label: 'New Regime (Default FY 2024-25)', desc: 'Lower rates, fewer deductions. Std deduction: ₹75,000' },
  { value: 'old', label: 'Old Regime', desc: 'Higher rates, more deductions (80C, 80D, HRA, etc.). Std deduction: ₹50,000' },
];

const ageOptions = [
  { value: 25, label: 'Below 60 years' },
  { value: 60, label: '60–79 years (Senior Citizen)' },
  { value: 80, label: '80+ years (Super Senior Citizen)' },
];

export function SalaryCalculator() {
  const [input, setInput] = useState<SalaryInput>(defaultInput);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [copied, setCopied] = useState(false);

  const result = useMemo(() => calculateSalary(input), [input]);

  const handleChange = (field: keyof SalaryInput, value: number | string) => {
    setInput(prev => ({ ...prev, [field]: typeof value === 'string' ? parseFloat(value) || 0 : value }));
  };

  const copyResults = () => {
    const text = `FresherKit India - Salary Calculator Results
Gross Monthly: ${formatINR(result.grossMonthly)}
Gross Annual: ${formatINR(result.grossAnnual)}
Tax Regime: ${input.taxRegime === 'new' ? 'New' : 'Old'}
Taxable Income: ${formatINR(result.taxableIncome)}
Income Tax: ${formatINR(result.incomeTax)}
Cess (4%): ${formatINR(result.cess)}
Total Tax: ${formatINR(result.totalTax)}
Net Monthly (In-Hand): ${formatINR(result.netMonthly)}
Net Annual: ${formatINR(result.netAnnual)}

Breakdown:
Earnings: ${JSON.stringify(result.breakdown.earnings, null, 2)}
Deductions: ${JSON.stringify(result.breakdown.deductions, null, 2)}
Tax Calculation: ${JSON.stringify(result.breakdown.taxCalculation, null, 2)}

Calculated on ${new Date().toLocaleDateString('en-IN')} at ${new Date().toLocaleTimeString('en-IN')}
Source: https://fresherkit.in/calculators/salary`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - Salary Calculator Results
===============================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

INPUT PARAMETERS:
- Tax Regime: ${input.taxRegime === 'new' ? 'New Regime (FY 2024-25)' : 'Old Regime'}
- Age: ${input.age} years
- Basic Salary (Monthly): ${formatINR(input.basic)}
- HRA (Monthly): ${formatINR(input.hra)}
- Special Allowance (Monthly): ${formatINR(input.specialAllowance)}
- LTA (Monthly): ${formatINR(input.lta)}
- Other Allowances (Monthly): ${formatINR(input.otherAllowances)}
- Annual Bonus: ${formatINR(input.bonus)}
- Employee PF (Monthly): ${formatINR(input.pfEmployee)}
- Employer PF (Monthly): ${formatINR(input.pfEmployer)}
- Professional Tax (Annual): ${formatINR(input.professionalTax)}
${input.taxRegime === 'old' ? `
- Section 80C Deduction: ${formatINR(input.deductions80C)}
- Section 80D Deduction: ${formatINR(input.deductions80D)}
- Standard Deduction: ${formatINR(input.standardDeduction)}
- HRA Exemption: ${formatINR(input.hraExemption)}
` : `
- Standard Deduction: ${formatINR(75000)}
`}

RESULTS:
- Gross Monthly Salary: ${formatINR(result.grossMonthly)}
- Gross Annual Salary: ${formatINR(result.grossAnnual)}
- Taxable Income: ${formatINR(result.taxableIncome)}
- Income Tax: ${formatINR(result.incomeTax)}
- Health & Education Cess (4%): ${formatINR(result.cess)}
- Total Tax Liability: ${formatINR(result.totalTax)}
- Net Monthly In-Hand: ${formatINR(result.netMonthly)}
- Net Annual In-Hand: ${formatINR(result.netAnnual)}

TAX CALCULATION DETAILS:
${Object.entries(result.breakdown.taxCalculation).map(([k, v]) => `  ${k}: ${formatINR(v)}`).join('\n')}

---
Disclaimer: This calculator provides estimates based on FY 2024-25 tax slabs.
Actual tax liability may vary. Consult a tax professional for filing.
Source: https://fresherkit.in/calculators/salary`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `salary-calculation-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'Which tax regime should I choose for FY 2024-25?',
      answer: 'The new regime is now the default. It offers lower slab rates but fewer deductions. The old regime allows deductions under 80C, 80D, HRA exemption, and standard deduction of ₹50,000. Use this calculator to compare both and choose what gives you lower tax.',
    },
    {
      question: 'What is the standard deduction for FY 2024-25?',
      answer: 'New regime: ₹75,000 (increased from ₹50,000). Old regime: ₹50,000. This is automatically deducted from your gross salary before tax calculation.',
    },
    {
      question: 'How is HRA exemption calculated?',
      answer: 'HRA exemption is the minimum of: (1) Actual HRA received, (2) 50% of basic salary (metro) or 40% (non-metro), (3) Rent paid minus 10% of basic salary. Enter your eligible HRA exemption amount in the advanced section.',
    },
    {
      question: 'Does this calculator include surcharge for high income?',
      answer: 'Surcharge applies on income tax (not total income) above ₹50 lakh. Rates: 10% (₹50L–₹1Cr), 15% (₹1Cr–₹2Cr), 25% (₹2Cr–₹5Cr), 37% (above ₹5Cr). This calculator currently does not include surcharge. Consult a CA for exact liability.',
    },
    {
      question: 'Is the result legally binding for tax filing?',
      answer: 'No. This is an estimation tool for planning purposes. Actual tax liability depends on exact salary structure, exemptions claimed, investments made, and other factors. Always consult a qualified tax professional or CA before filing returns.',
    },
  ];

  const jsonLd = ToolSchema(
    'Salary Calculator India',
    'Free Indian salary calculator for FY 2024-25. Calculate in-hand salary, tax liability under old and new tax regimes, with detailed breakdown of earnings, deductions, and tax computation.',
    'https://yourusername.github.io/fresherkit-india/calculators/salary'
  );

  return (
    <>
      <SEO
        title="Salary Calculator India (FY 2024-25) | Old & New Tax Regime"
        description="Free Indian salary calculator for FY 2024-25. Calculate gross-to-net, tax liability under old and new tax regimes with detailed breakdown. Includes 80C, 80D, HRA, standard deduction."
        canonical="/calculators/salary"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            {/* Header */}
            <header className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-sm font-medium mb-4">
                <Calculator className="w-4 h-4" />
                Updated for FY 2024-25 (AY 2025-26)
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Salary Calculator India</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Calculate your in-hand salary, tax liability, and compare old vs new tax regimes for FY 2024-25.
                Enter your salary components to get a detailed breakdown of earnings, deductions, and net pay.
              </p>
            </header>

            {/* Calculator Card */}
            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                {/* Input Section */}
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Basic Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      Salary Components (Monthly)
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Basic Salary <span className="text-blue-600">*</span></label>
                        <input type="number" className="input" value={input.basic} onChange={(e) => handleChange('basic', e.target.value)} min="0" step="100" placeholder="50000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">HRA <span className="text-blue-600">*</span></label>
                        <input type="number" className="input" value={input.hra} onChange={(e) => handleChange('hra', e.target.value)} min="0" step="100" placeholder="20000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Special Allowance</label>
                        <input type="number" className="input" value={input.specialAllowance} onChange={(e) => handleChange('specialAllowance', e.target.value)} min="0" step="100" placeholder="15000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">LTA</label>
                        <input type="number" className="input" value={input.lta} onChange={(e) => handleChange('lta', e.target.value)} min="0" step="100" placeholder="2000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Other Allowances</label>
                        <input type="number" className="input" value={input.otherAllowances} onChange={(e) => handleChange('otherAllowances', e.target.value)} min="0" step="100" placeholder="5000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Annual Bonus</label>
                        <input type="number" className="input" value={input.bonus} onChange={(e) => handleChange('bonus', e.target.value)} min="0" step="1000" placeholder="100000" />
                      </div>
                    </div>

                    {/* Deductions */}
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2 mt-6">
                      <Calculator className="w-5 h-5 text-blue-600" />
                      Monthly Deductions
                    </h2>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Employee PF</label>
                        <input type="number" className="input" value={input.pfEmployee} onChange={(e) => handleChange('pfEmployee', e.target.value)} min="0" step="100" placeholder="6000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Employer PF</label>
                        <input type="number" className="input" value={input.pfEmployer} onChange={(e) => handleChange('pfEmployer', e.target.value)} min="0" step="100" placeholder="6000" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Professional Tax (Annual)</label>
                        <input type="number" className="input" value={input.professionalTax} onChange={(e) => handleChange('professionalTax', e.target.value)} min="0" step="100" placeholder="2400" />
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

                    {/* Advanced section toggle */}
                    <button
                      type="button"
                      onClick={() => setShowAdvanced(!showAdvanced)}
                      className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 font-medium"
                    >
                      {showAdvanced ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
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
                          <div>
                            <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Standard Deduction</label>
                            <input type="number" className="input" value={input.standardDeduction} onChange={(e) => handleChange('standardDeduction', e.target.value)} min="0" step="1000" placeholder="50000" />
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">HRA Exemption (Annual)</label>
                            <input type="number" className="input" value={input.hraExemption} onChange={(e) => handleChange('hraExemption', e.target.value)} min="0" step="1000" placeholder="180000" />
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
                          Other deductions (80C, 80D, HRA) are not available.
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
                          <span className="text-navy-600 dark:text-navy-300">Gross Monthly</span>
                          <span className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.grossMonthly)}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-navy-600 dark:text-navy-300">Gross Annual</span>
                          <span className="font-semibold text-navy-900 dark:text-navy-50">{formatINR(result.grossAnnual)}</span>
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
                          <span>Total Tax (Annual)</span>
                          <span>{formatINR(result.totalTax)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detailed Results */}
                <div className="mt-8 pt-8 border-t border-navy-100 dark:border-navy-800">
                  <h2 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-6 flex items-center gap-2">
                    <Calculator className="w-5 h-5 text-blue-600" />
                    Detailed Breakdown
                  </h2>

                  <div className="grid lg:grid-cols-3 gap-6">
                    {/* Earnings */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-blue-600">
                        <Calculator className="w-4 h-4" /> Earnings (Monthly)
                      </h3>
                      <dl className="space-y-3 text-sm">
                        {Object.entries(result.breakdown.earnings).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800 last:border-0">
                            <dt className="text-navy-600 dark:text-navy-300 capitalize">{key.replace(/([A-Z])/g, ' $1').trim()}</dt>
                            <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(value)}</dd>
                          </div>
                        ))}
                        <div className="flex justify-between pt-2 font-semibold text-navy-900 dark:text-navy-50 border-t border-navy-200 dark:border-navy-700">
                          <dt>Total Gross</dt>
                          <dd>{formatINR(result.grossMonthly)}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Deductions */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-red-600">
                        <Calculator className="w-4 h-4" /> Deductions (Monthly)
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
                          <dd className="text-red-600 dark:text-red-400">−{formatINR(result.totalDeductionsMonthly)}</dd>
                        </div>
                      </dl>
                    </div>

                    {/* Tax Calculation */}
                    <div className="card-hover p-5">
                      <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2 text-amber-600">
                        <Calculator className="w-4 h-4" /> Tax Calculation (Annual)
                      </h3>
                      <dl className="space-y-3 text-sm">
                        {Object.entries(result.breakdown.taxCalculation).map(([key, value]) => (
                          <div key={key} className="flex justify-between py-2 border-b border-navy-100 dark:border-navy-800 last:border-0">
                            <dt className="text-navy-600 dark:text-navy-300">
                              {key
                                .replace(/([A-Z])/g, ' $1')
                                .replace('80c', '80C')
                                .replace('80d', '80D')
                                .replace('Hra', 'HRA')
                                .replace('Pf', 'PF')
                                .trim()}
                            </dt>
                            <dd className="font-medium text-navy-900 dark:text-navy-50">{formatINR(value)}</dd>
                          </div>
                        ))}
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
                  <Link to="/calculators/ctc-to-inhand" className="btn-ghost flex items-center gap-2">
                    Try CTC to In-Hand Calculator
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Understanding Your Salary Calculation</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Tax Regimes Compared
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>New Regime (Default):</strong> 6 slabs, rates 0–30%, ₹3L basic exemption, ₹75K standard deduction, no 80C/80D/HRA</li>
                    <li>• <strong>Old Regime:</strong> 4 slabs, rates 0–30%, ₹2.5L basic exemption, ₹50K standard deduction, full deductions available</li>
                    <li>• <strong>Rebate u/s 87A:</strong> New: ₹25K if income ≤₹7L; Old: ₹12.5K if income ≤₹5L</li>
                    <li>• <strong>Cess:</strong> 4% Health & Education Cess on tax (both regimes)</li>
                    <li>• <strong>Surcharge:</strong> Applies above ₹50L taxable income (not included in this calculator)</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Key Deductions (Old Regime)
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Section 80C:</strong> Up to ₹1.5L (PPF, EPF, ELSS, life insurance, tuition fees, home loan principal)</li>
                    <li>• <strong>Section 80D:</strong> Health insurance — ₹25K (self/family) + ₹25K (parents, ₹50K if senior)</li>
                    <li>• <strong>HRA Exemption:</strong> Least of actual HRA, 50%/40% of basic, rent paid − 10% of basic</li>
                    <li>• <strong>Standard Deduction:</strong> ₹50K flat (old) / ₹75K flat (new)</li>
                    <li>• <strong>Professional Tax:</strong> State-specific, max ₹2,500/year, deductible from salary</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Disclaimers
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• This calculator uses FY 2024-25 (AY 2025-26) tax slabs. Rates may change in future budgets.</li>
                  <li>• Surcharge on high income ({'>'}₹50L) is not calculated. Marginal relief may apply.</li>
                  <li>• HRA exemption requires actual rent receipts and landlord PAN (if rent {'>'}₹1L/year).</li>
                  <li>• Tax liability depends on actual investments declared and proofs submitted to employer.</li>
                  <li>• This tool provides estimates only. Consult a Chartered Accountant for tax filing.</li>
                  <li>• State-specific professional tax rates vary (e.g., Maharashtra ₹2,500, Karnataka ₹2,400).</li>
                </ul>
              </article>
            </section>

            {/* FAQ Section */}
            <section className="mt-12" aria-labelledby="faq-heading">
              <h2 id="faq-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Frequently Asked Questions</h2>
              <div className="space-y-4">
                {faqs.map((faq, index) => (
                  <details key={index} className="card-hover group">
                    <summary className="p-5 list-none cursor-pointer flex items-center justify-between">
                      <span className="font-medium text-navy-900 dark:text-navy-50">{faq.question}</span>
                      <ChevronDown className="w-5 h-5 text-navy-400 transition-transform group-open:rotate-180 flex-shrink-0 ml-4" />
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
                <Link to="/calculators/ctc-to-inhand" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">CTC to In-Hand Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Convert annual CTC to monthly in-hand salary with tax breakdown.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate loan EMI, total interest, and amortization schedule.</p>
                </Link>
                <Link to="/calculators/percentage" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Percentage Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Quick percentage calculations: increase, decrease, difference, and more.</p>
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
