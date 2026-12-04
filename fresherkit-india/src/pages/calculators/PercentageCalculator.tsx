import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight, Percent, ArrowUp, ArrowDown, Minus, Divide, Search } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculatePercentage, formatNumber, type PercentageInput, type PercentageResult } from '../../utils/calculators';

const calculationTypes = [
  { value: 'basic', label: 'What is X% of Y?', icon: Percent, desc: 'Find a percentage of a number (e.g., 20% of 5000)' },
  { value: 'increase', label: 'Increase by %', icon: ArrowUp, desc: 'Increase a number by a percentage (e.g., 5000 + 20%)' },
  { value: 'decrease', label: 'Decrease by %', icon: ArrowDown, desc: 'Decrease a number by a percentage (e.g., 5000 − 20%)' },
  { value: 'difference', label: '% Difference', icon: Minus, desc: 'Percentage difference between two numbers' },
  { value: 'whatPercent', label: 'X is what % of Y?', icon: Divide, desc: 'Find what percentage one number is of another' },
  { value: 'reverse', label: 'X is Y% of what?', icon: Search, desc: 'Find the original number from a percentage' },
];

const defaultInputs: Record<string, { value1: number; value2: number }> = {
  basic: { value1: 20, value2: 5000 },
  increase: { value1: 5000, value2: 20 },
  decrease: { value1: 5000, value2: 20 },
  difference: { value1: 5000, value2: 6000 },
  whatPercent: { value1: 1000, value2: 5000 },
  reverse: { value1: 1000, value2: 20 },
};

const labels: Record<string, { label1: string; label2: string; placeholder1: string; placeholder2: string }> = {
  basic: { label1: 'Percentage (%)', label2: 'Of Value', placeholder1: '20', placeholder2: '5000' },
  increase: { label1: 'Base Value', label2: 'Increase (%)', placeholder1: '5000', placeholder2: '20' },
  decrease: { label1: 'Base Value', label2: 'Decrease (%)', placeholder1: '5000', placeholder2: '20' },
  difference: { label1: 'First Value', label2: 'Second Value', placeholder1: '5000', placeholder2: '6000' },
  whatPercent: { label1: 'Part Value', label2: 'Whole Value', placeholder1: '1000', placeholder2: '5000' },
  reverse: { label1: 'Part Value', label2: 'Percentage (%)', placeholder1: '1000', placeholder2: '20' },
};

export function PercentageCalculator() {
  const [type, setType] = useState<'basic' | 'increase' | 'decrease' | 'difference' | 'whatPercent' | 'reverse'>('basic');
  const [value1, setValue1] = useState(defaultInputs.basic.value1);
  const [value2, setValue2] = useState(defaultInputs.basic.value2);
  const [copied, setCopied] = useState(false);

  const input: PercentageInput = useMemo(() => ({ type, value1, value2 }), [type, value1, value2]);
  const result = useMemo(() => calculatePercentage(input), [input]);

  const handleTypeChange = (newType: typeof type) => {
    setType(newType);
    setValue1(defaultInputs[newType].value1);
    setValue2(defaultInputs[newType].value2);
    setCopied(false);
  };

  const handleValue1Change = (val: string) => {
    setValue1(parseFloat(val) || 0);
    setCopied(false);
  };

  const handleValue2Change = (val: string) => {
    setValue2(parseFloat(val) || 0);
    setCopied(false);
  };

  const copyResults = () => {
    const typeLabel = calculationTypes.find(t => t.value === type)?.label || type;
    const text = `FresherKit India - Percentage Calculator
Calculation: ${typeLabel}

Input 1: ${value1}
Input 2: ${value2}

Result: ${result.result.toLocaleString('en-IN', { maximumFractionDigits: 4 })}
Formula: ${result.formula}
Explanation: ${result.explanation}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/percentage`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const typeLabel = calculationTypes.find(t => t.value === type)?.label || type;
    const text = `FresherKit India - Percentage Calculator Results
===============================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

CALCULATION TYPE: ${typeLabel}

INPUTS:
- ${labels[type].label1}: ${value1}
- ${labels[type].label2}: ${value2}

RESULT: ${result.result.toLocaleString('en-IN', { maximumFractionDigits: 4 })}

FORMULA: ${result.formula}

EXPLANATION: ${result.explanation}

---
Common Percentage Formulas:
1. X% of Y = (X/100) × Y
2. Increase by X% = Value × (1 + X/100)
3. Decrease by X% = Value × (1 - X/100)
4. % Difference = |A-B| ÷ ((A+B)/2) × 100
5. X is what % of Y = (X/Y) × 100
6. X is Y% of what = X ÷ (Y/100)

Source: https://fresherkit.in/calculators/percentage`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `percentage-calculation-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What is the difference between percentage change and percentage difference?',
      answer: 'Percentage change compares new vs old value: ((New - Old) / Old) × 100. Percentage difference compares two values symmetrically: |A - B| / ((A + B) / 2) × 100. Use percentage change for before/after comparisons (price increase, population growth). Use percentage difference when comparing two distinct values without a reference.',
    },
    {
      question: 'How do I calculate a salary hike percentage?',
      answer: 'Use "Increase by %" mode. Enter your current salary as the base value and the hike percentage. For example, if your salary is ₹50,000 and you get a 15% hike, enter 50000 and 15. The result will be ₹57,500.',
    },
    {
      question: 'How to find what percentage one number is of another?',
      answer: 'Use "X is what % of Y?" mode. Enter the part (e.g., marks obtained) as the first value and the whole (e.g., total marks) as the second value. Example: 375 out of 500 → enter 375 and 500 → result is 75%.',
    },
    {
      question: 'What is reverse percentage calculation?',
      answer: 'Use "X is Y% of what?" when you know the percentage and the result, but need the original number. Example: "1000 is 20% of what?" → enter 1000 and 20 → result is 5000. Useful for finding original price before discount, or total marks from percentage scored.',
    },
    {
      question: 'Can this calculate compound percentage changes?',
      answer: 'This calculator handles single-step percentage calculations. For compound changes (e.g., 10% increase followed by 10% decrease), calculate step by step: first use "Increase by 10%", then take that result and use "Decrease by 10%". The final result will be 99% of the original (not 100%).',
    },
  ];

  const currentLabels = labels[type];
  const currentTypeInfo = calculationTypes.find(t => t.value === type)!;
  const jsonLd = ToolSchema(
    'Percentage Calculator',
    'Free online percentage calculator for India. Calculate percentages, increases, decreases, differences, and reverse percentages. Useful for salary hikes, discounts, marks, taxes, and financial calculations.',
    'https://yourusername.github.io/fresherkit-india/calculators/percentage'
  );

  return (
    <>
      <SEO
        title="Percentage Calculator | Free Online Percentage Calculations"
        description="Free percentage calculator for India. Calculate what is X% of Y, increase/decrease by percentage, percentage difference, reverse percentage. Useful for salary hikes, discounts, exam marks, taxes."
        canonical="/calculators/percentage"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Percentage Calculator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Quick percentage calculations for salary hikes, discounts, exam marks, taxes, and financial planning.
                Six calculation modes with instant results and formulas.
              </p>
            </header>

            {/* Type Selector */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <h2 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Select Calculation Type</h2>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {calculationTypes.map((calcType) => (
                    <button
                      key={calcType.value}
                      onClick={() => handleTypeChange(calcType.value as typeof type)}
                      className={`relative p-4 rounded-xl text-left transition-all ${
                        type === calcType.value
                          ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500 shadow-sm'
                          : 'bg-white dark:bg-navy-800 border border-navy-200 dark:border-navy-700 hover:border-blue-300 dark:hover:border-blue-700'
                      }`}
                    >
                      {type === calcType.value && (
                        <CheckCircle className="absolute top-2 right-2 w-5 h-5 text-blue-500" />
                      )}
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${type === calcType.value ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-navy-100 dark:bg-navy-700'}`}>
                          <calcType.icon className={`w-5 h-5 ${type === calcType.value ? 'text-blue-600' : 'text-navy-600 dark:text-navy-400'}`} />
                        </div>
                        <div>
                          <p className="font-medium text-navy-900 dark:text-navy-50">{calcType.label}</p>
                          <p className="text-xs text-navy-500 dark:text-navy-400">{calcType.desc}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Calculator */}
            <div className="card overflow-hidden">
              <div className="p-6 lg:p-8">
                <div className="grid lg:grid-cols-2 gap-8">
                  {/* Left: Inputs */}
                  <div className="space-y-5">
                    <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <currentTypeInfo.icon className="w-5 h-5 text-blue-600" />
                      Inputs
                    </h2>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">{currentLabels.label1} <span className="text-blue-600">*</span></label>
                      <input
                        type="number"
                        className="input"
                        value={value1}
                        onChange={(e) => handleValue1Change(e.target.value)}
                        step="any"
                        placeholder={currentLabels.placeholder1}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">{currentLabels.label2} <span className="text-blue-600">*</span></label>
                      <input
                        type="number"
                        className="input"
                        value={value2}
                        onChange={(e) => handleValue2Change(e.target.value)}
                        step="any"
                        placeholder={currentLabels.placeholder2}
                      />
                    </div>

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <p className="text-sm text-navy-600 dark:text-navy-400">
                        <Info className="w-4 h-4 inline-block mr-1" />
                        {type === 'basic' && 'Example: 20% of 5000 = 1000'}
                        {type === 'increase' && 'Example: 5000 increased by 20% = 6000'}
                        {type === 'decrease' && 'Example: 5000 decreased by 20% = 4000'}
                        {type === 'difference' && 'Example: % difference between 5000 and 6000 = 18.18%'}
                        {type === 'whatPercent' && 'Example: 1000 is what % of 5000 = 20%'}
                        {type === 'reverse' && 'Example: 1000 is 20% of what = 5000'}
                      </p>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-5">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                        <CheckCircle className="w-5 h-5 text-blue-600" />
                        Result
                      </h3>
                      <div className="text-center mb-4">
                        <div className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-blue-400">
                          {type === 'difference' || type === 'whatPercent' || type === 'reverse'
                            ? result.result.toLocaleString('en-IN', { maximumFractionDigits: 2 }) + '%'
                            : result.result.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                        </div>
                        <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">
                          {type === 'basic' ? 'Value' : type === 'increase' ? 'Increased Value' : type === 'decrease' ? 'Decreased Value' : 'Result'}
                        </div>
                      </div>
                      <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-4 text-sm">
                        <div className="font-medium text-navy-900 dark:text-navy-50 mb-1">Formula</div>
                        <div className="font-mono text-navy-700 dark:text-navy-300 bg-navy-50 dark:bg-navy-700 p-2 rounded text-xs overflow-x-auto">{result.formula}</div>
                        <div className="mt-2 text-navy-600 dark:text-navy-400">{result.explanation}</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <button onClick={copyResults} className="btn-secondary flex items-center justify-center gap-2">
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy Result'}
                      </button>
                      <button onClick={downloadResults} className="btn-secondary flex items-center justify-center gap-2">
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Reference */}
            <section className="mt-8" aria-labelledby="reference-heading">
              <h2 id="reference-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Quick Reference Formulas</h2>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { title: 'X% of Y', formula: '(X ÷ 100) × Y', example: '20% of 5000 = 1000' },
                  { title: 'Increase by X%', formula: 'Value × (1 + X/100)', example: '5000 + 20% = 6000' },
                  { title: 'Decrease by X%', formula: 'Value × (1 - X/100)', example: '5000 - 20% = 4000' },
                  { title: '% Increase', formula: '((New - Old) ÷ Old) × 100', example: '5000 → 6000 = +20%' },
                  { title: '% Decrease', formula: '((Old - New) ÷ Old) × 100', example: '6000 → 5000 = -16.67%' },
                  { title: '% Difference', formula: '|A - B| ÷ ((A+B)/2) × 100', example: '5000 vs 6000 = 18.18%' },
                  { title: 'X is what % of Y', formula: '(X ÷ Y) × 100', example: '1000 is 20% of 5000' },
                  { title: 'X is Y% of what', formula: 'X ÷ (Y ÷ 100)', example: '1000 is 20% of 5000' },
                  { title: 'Find original before %', formula: 'Final ÷ (1 ± X/100)', example: '6000 after +20% was 5000' },
                ].map((item, idx) => (
                  <div key={idx} className="card-hover p-4">
                    <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">{item.title}</h3>
                    <div className="font-mono text-sm text-blue-700 dark:text-blue-400 mb-1">{item.formula}</div>
                    <div className="text-xs text-navy-500 dark:text-navy-400">Example: {item.example}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Practical Examples</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Salary & Finance
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Salary hike:</strong> Current ₹60,000, 15% hike → ₹69,000</li>
                    <li>• <strong>Tax calculation:</strong> 20% tax on ₹1,00,000 = ₹20,000</li>
                    <li>• <strong>Discount:</strong> ₹5,000 item at 30% off = ₹3,500</li>
                    <li>• <strong>Tip:</strong> 15% tip on ₹2,500 bill = ₹375</li>
                    <li>• <strong>Interest:</strong> 8% interest on ₹1,00,000 = ₹8,000/year</li>
                    <li>• <strong>Investment return:</strong> ₹50,000 → ₹65,000 = 30% gain</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Education & Exams
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Exam percentage:</strong> 375/500 = 75%</li>
                    <li>• <strong>CGPA to %:</strong> CGPA 8.5 × 9.5 = 80.75%</li>
                    <li>• <strong>Percentile:</strong> Rank 500 of 10,000 = 95th percentile</li>
                    <li>• <strong>Attendance:</strong> 18/20 classes = 90%</li>
                    <li>• <strong>Grade cutoff:</strong> Top 10% of 1000 students = rank ≤ 100</li>
                    <li>• <strong>Improvement:</strong> 60% → 75% = 25% relative improvement</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Pitfalls
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• <strong>Percentage points vs percent:</strong> 5% to 7% is a 2 percentage point increase, but 40% relative increase</li>
                  <li>• <strong>Base matters:</strong> 50% increase followed by 50% decrease ≠ original (results in 25% loss)</li>
                  <li>• <strong>Averaging percentages:</strong> Don't average percentages directly; weight by base values</li>
                  <li>• <strong>Compound vs simple:</strong> 10% per year for 2 years = 21% total (compound), not 20%</li>
                  <li>• <strong>Small base distortion:</strong> 1 to 2 is 100% increase; 100 to 101 is 1% increase</li>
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
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate tax, deductions, and in-hand salary.</p>
                </Link>
                <Link to="/calculators/cgpa" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">CGPA Converter</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Convert CGPA to percentage and vice versa.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate loan EMI with interest breakdown.</p>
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
