import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Calculator, Info, Download, Copy, CheckCircle, AlertTriangle, ChevronRight, GraduationCap, Plus, Minus, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';
import { calculateCGPA, formatNumber, type CGPAInput, type CGPAResult } from '../../utils/calculators';

const conversionTypes = [
  { value: 'cgpa_to_percentage', label: 'CGPA → Percentage', icon: GraduationCap, desc: 'Convert CGPA (10-point scale) to percentage using CBSE formula (×9.5)' },
  { value: 'percentage_to_cgpa', label: 'Percentage → CGPA', icon: GraduationCap, desc: 'Convert percentage to CGPA (10-point scale) using CBSE formula (÷9.5)' },
  { value: 'sgpa_to_cgpa', label: 'SGPA → CGPA', icon: GraduationCap, desc: 'Calculate overall CGPA from semester-wise SGPA and credits' },
  { value: 'cgpa_to_gpa4', label: 'CGPA → 4.0 GPA', icon: GraduationCap, desc: 'Convert 10-point CGPA to 4.0 scale for US/International applications' },
];

const gradeDescriptions: Record<string, string> = {
  'A1 (Outstanding)': '91–100% | Excellent academic performance',
  'A2 (Excellent)': '81–90% | Very good academic performance',
  'B1 (Very Good)': '71–80% | Good academic performance',
  'B2 (Good)': '61–70% | Above average performance',
  'C1 (Average)': '51–60% | Average performance',
  'C2 (Below Average)': '41–50% | Below average, needs improvement',
  'D (Pass)': '33–40% | Minimum passing grade',
  'E/F (Fail)': 'Below 33% | Failed, requires re-examination',
};

export function CGPAConverter() {
  const [type, setType] = useState<CGPAInput['type']>('cgpa_to_percentage');
  const [cgpa, setCgpa] = useState(8.5);
  const [percentage, setPercentage] = useState(80.75);
  const [sgpaArray, setSgpaArray] = useState<number[]>([8.0, 8.5, 8.2, 8.8]);
  const [creditsArray, setCreditsArray] = useState<number[]>([20, 22, 20, 22]);
  const [scale, setScale] = useState<10 | 4>(10);
  const [copied, setCopied] = useState(false);
  const [result, setResult] = useState<CGPAResult | null>(null);

  const input: CGPAInput = useMemo(() => ({
    type,
    cgpa,
    percentage,
    sgpaArray,
    creditsArray,
    scale,
  }), [type, cgpa, percentage, sgpaArray, creditsArray, scale]);

  const handleTypeChange = (newType: CGPAInput['type']) => {
    setType(newType);
    setCopied(false);
  };

  const computeResult = () => {
    setResult(calculateCGPA(input));
  };

  // Compute on mount and when inputs change
  const prevInput = useMemo(() => input, [input]);
  computeResult();

  const copyResults = () => {
    if (!result) return;
    const typeLabel = conversionTypes.find(t => t.value === type)?.label || type;
    const text = `FresherKit India - CGPA Converter
Conversion: ${typeLabel}

${type === 'cgpa_to_percentage' ? `CGPA: ${cgpa}` : ''}
${type === 'percentage_to_cgpa' ? `Percentage: ${percentage}%` : ''}
${type === 'sgpa_to_cgpa' ? `SGPA Values: ${sgpaArray.join(', ')} | Credits: ${creditsArray.join(', ')}` : ''}
${type === 'cgpa_to_gpa4' ? `CGPA: ${cgpa} (${scale}-point scale)` : ''}

Result: ${result.result}
Formula: ${result.formula}
Explanation: ${result.explanation}
${result.grade ? `Grade: ${result.grade} - ${gradeDescriptions[result.grade] || ''}` : ''}

Calculated on ${new Date().toLocaleDateString('en-IN')}
Source: https://fresherkit.in/calculators/cgpa`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    if (!result) return;
    const typeLabel = conversionTypes.find(t => t.value === type)?.label || type;
    const text = `FresherKit India - CGPA Converter Results
==========================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

CONVERSION TYPE: ${typeLabel}

${type === 'cgpa_to_percentage' ? `INPUT: CGPA = ${cgpa} (10-point scale)` : ''}
${type === 'percentage_to_cgpa' ? `INPUT: Percentage = ${percentage}%` : ''}
${type === 'sgpa_to_cgpa' ? `INPUT: ${sgpaArray.length} Semesters
SGPA Values: ${sgpaArray.join(', ')}
Credits: ${creditsArray.join(', ')}` : ''}
${type === 'cgpa_to_gpa4' ? `INPUT: CGPA = ${cgpa} (${scale}-point scale)` : ''}

RESULT: ${result.result}
${result.grade ? `GRADE: ${result.grade}` : ''}

FORMULA: ${result.formula}

EXPLANATION: ${result.explanation}

${result.grade ? `GRADE DESCRIPTION: ${gradeDescriptions[result.grade] || ''}` : ''}

---
CBSE GRADING SYSTEM (10-point scale):
A1: 91-100% (9.1-10.0 CGPA) - Outstanding
A2: 81-90%  (8.1-9.0 CGPA)  - Excellent
B1: 71-80%  (7.1-8.0 CGPA)  - Very Good
B2: 61-70%  (6.1-7.0 CGPA)  - Good
C1: 51-60%  (5.1-6.0 CGPA)  - Average
C2: 41-50%  (4.1-5.0 CGPA)  - Below Average
D:  33-40%  (3.3-4.0 CGPA)  - Pass
E/F: Below 33%               - Fail

FORMULAS:
- CGPA to % (CBSE): CGPA × 9.5
- % to CGPA (CBSE): Percentage ÷ 9.5
- SGPA to CGPA: Σ(SGPA × Credits) ÷ Total Credits
- 10-point to 4.0: (CGPA ÷ 10) × 4

Source: https://fresherkit.in/calculators/cgpa`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cgpa-conversion-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const addSemester = () => {
    setSgpaArray(prev => [...prev, 8.0]);
    setCreditsArray(prev => [...prev, 20]);
  };

  const removeSemester = (index: number) => {
    if (sgpaArray.length <= 1) return;
    setSgpaArray(prev => prev.filter((_, i) => i !== index));
    setCreditsArray(prev => prev.filter((_, i) => i !== index));
  };

  const updateSgpa = (index: number, value: string) => {
    const num = parseFloat(value) || 0;
    setSgpaArray(prev => prev.map((v, i) => i === index ? Math.min(10, Math.max(0, num)) : v));
  };

  const updateCredits = (index: number, value: string) => {
    const num = parseInt(value) || 0;
    setCreditsArray(prev => prev.map((v, i) => i === index ? Math.max(1, num) : v));
  };

  const faqs = [
    {
      question: 'What is the CBSE formula for CGPA to percentage conversion?',
      answer: 'CBSE uses the formula: Percentage = CGPA × 9.5. This multiplier (9.5) was derived from statistical analysis of past results where the average marks of students scoring 91-100% (A1 grade) was close to 95%. So 10 CGPA = 95%, and the linear formula became CGPA × 9.5.',
    },
    {
      question: 'Is the CGPA × 9.5 formula applicable to all universities?',
      answer: 'No. The CGPA × 9.5 formula is specific to CBSE (Central Board of Secondary Education) for Class 10 and 12. Many universities have their own conversion formulas. For example, some use CGPA × 10, or (CGPA - 0.5) × 10, or (CGPA × 9.5) + 5. Always check your university\'s official conversion policy.',
    },
    {
      question: 'How is CGPA calculated from SGPA?',
      answer: 'CGPA (Cumulative Grade Point Average) is the weighted average of all semester SGPAs: CGPA = Σ(SGPAᵢ × Creditsᵢ) / Σ(Creditsᵢ). Each semester\'s SGPA is multiplied by its credits, summed up, and divided by total credits. This gives more weight to semesters with more credits.',
    },
    {
      question: 'How do I convert 10-point CGPA to 4.0 GPA for US applications?',
      answer: 'The rough conversion is: (CGPA / 10) × 4. So a 8.5 CGPA becomes 3.4/4.0. However, many US universities use their own evaluation (WES, ECE, etc.) and don\'t use a simple formula. They consider your university\'s grading system, course difficulty, and relative ranking. Always check the specific university\'s requirements.',
    },
    {
      question: 'What is a good CGPA for campus placements in India?',
      answer: 'Most companies set eligibility cutoffs: Tier 1 (Google, Microsoft, etc.): 8.0+ CGPA; Tier 2: 7.0+ CGPA; Mass recruiters (TCS, Infosys, etc.): 6.0-6.5+ CGPA. However, skills, projects, and interview performance matter more than CGPA alone. Many startups don\'t have CGPA cutoffs.',
    },
  ];

  const currentTypeInfo = conversionTypes.find(t => t.value === type)!;
  const jsonLd = ToolSchema(
    'CGPA to Percentage Converter',
    'Free CGPA converter for Indian students. Convert CGPA to percentage (CBSE formula ×9.5), percentage to CGPA, SGPA to CGPA, and 10-point CGPA to 4.0 GPA scale. Includes grade mapping and downloadable results.',
    'https://yourusername.github.io/fresherkit-india/calculators/cgpa'
  );

  return (
    <>
      <SEO
        title="CGPA to Percentage Converter | CBSE Formula Calculator"
        description="Free CGPA converter for Indian students. Convert CGPA to percentage using CBSE formula (×9.5), percentage to CGPA, SGPA to CGPA with credits, and 10-point to 4.0 GPA scale. Includes grade mapping."
        canonical="/calculators/cgpa"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">CGPA Converter</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Convert CGPA ↔ Percentage (CBSE formula), calculate CGPA from semester SGPAs, and convert to 4.0 GPA scale for international applications.
              </p>
            </header>

            {/* Type Selector */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <h2 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Select Conversion Type</h2>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {conversionTypes.map((convType) => (
                    <button
                      key={convType.value}
                      onClick={() => handleTypeChange(convType.value as CGPAInput['type'])}
                      className={`relative p-4 rounded-xl text-left transition-all text-center ${
                        type === convType.value
                          ? 'bg-blue-50 dark:bg-blue-900/30 border-2 border-blue-500 shadow-sm'
                          : 'bg-white dark:bg-navy-800 border border-navy-200 dark:border-navy-700 hover:border-blue-300 dark:hover:border-blue-700'
                      }`}
                    >
                      {type === convType.value && (
                        <CheckCircle className="absolute top-2 right-2 w-5 h-5 text-blue-500" />
                      )}
                      <div className="flex flex-col items-center gap-2">
                        <div className={`p-2 rounded-lg ${type === convType.value ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-navy-100 dark:bg-navy-700'}`}>
                          <convType.icon className={`w-6 h-6 ${type === convType.value ? 'text-blue-600' : 'text-navy-600 dark:text-navy-400'}`} />
                        </div>
                        <p className="font-medium text-navy-900 dark:text-navy-50 text-sm">{convType.label}</p>
                        <p className="text-xs text-navy-500 dark:text-navy-400">{convType.desc}</p>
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

                    {type === 'cgpa_to_percentage' && (
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">CGPA (10-point scale) <span className="text-blue-600">*</span></label>
                        <input
                          type="number"
                          className="input"
                          value={cgpa}
                          onChange={(e) => { setCgpa(parseFloat(e.target.value) || 0); computeResult(); }}
                          min="0"
                          max="10"
                          step="0.01"
                          placeholder="8.5"
                        />
                        <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">Enter CGPA between 0 and 10 (e.g., 8.5, 9.2, 7.8)</p>
                      </div>
                    )}

                    {type === 'percentage_to_cgpa' && (
                      <div>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Percentage (%) <span className="text-blue-600">*</span></label>
                        <input
                          type="number"
                          className="input"
                          value={percentage}
                          onChange={(e) => { setPercentage(parseFloat(e.target.value) || 0); computeResult(); }}
                          min="0"
                          max="100"
                          step="0.01"
                          placeholder="80.75"
                        />
                        <p className="text-xs text-navy-500 dark:text-navy-400 mt-1">Enter percentage between 0 and 100 (e.g., 80.75, 95.5, 72.3)</p>
                      </div>
                    )}

                    {type === 'sgpa_to_cgpa' && (
                      <div className="space-y-4">
                        <p className="text-sm text-navy-600 dark:text-navy-400">Enter SGPA and credits for each semester:</p>
                        <div className="space-y-3" role="list" aria-label="Semester entries">
                          {sgpaArray.map((sgpa, index) => (
                            <div key={index} className="flex items-center gap-3 p-3 bg-navy-50 dark:bg-navy-800 rounded-lg" role="listitem">
                              <span className="text-sm font-medium text-navy-700 dark:text-navy-300 w-24">Semester {index + 1}</span>
                              <div className="flex-1">
                                <label className="sr-only">SGPA for semester {index + 1}</label>
                                <input
                                  type="number"
                                  className="input"
                                  value={sgpa}
                                  onChange={(e) => { updateSgpa(index, e.target.value); computeResult(); }}
                                  min="0"
                                  max="10"
                                  step="0.01"
                                  placeholder="SGPA"
                                />
                              </div>
                              <div className="w-24">
                                <label className="sr-only">Credits for semester {index + 1}</label>
                                <input
                                  type="number"
                                  className="input"
                                  value={creditsArray[index]}
                                  onChange={(e) => { updateCredits(index, e.target.value); computeResult(); }}
                                  min="1"
                                  max="30"
                                  step="1"
                                  placeholder="Credits"
                                />
                              </div>
                              {sgpaArray.length > 1 && (
                                <button
                                  onClick={() => removeSemester(index)}
                                  className="p-2 text-navy-400 hover:text-red-600 dark:text-navy-500 dark:hover:text-red-400 transition-colors"
                                  aria-label={`Remove semester ${index + 1}`}
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              )}
                            </div>
                          ))}
                        </div>
                        <button onClick={addSemester} className="btn-secondary flex items-center gap-2 w-full sm:w-auto">
                          <Plus className="w-4 h-4" />
                          Add Semester
                        </button>
                        <p className="text-xs text-navy-500 dark:text-navy-400">Credits are usually 20-25 per semester. Equal credits assumed if not specified.</p>
                      </div>
                    )}

                    {type === 'cgpa_to_gpa4' && (
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">CGPA (10-point scale) <span className="text-blue-600">*</span></label>
                          <input
                            type="number"
                            className="input"
                            value={cgpa}
                            onChange={(e) => { setCgpa(parseFloat(e.target.value) || 0); computeResult(); }}
                            min="0"
                            max="10"
                            step="0.01"
                            placeholder="8.5"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">Current Scale</label>
                          <select className="input" value={scale} onChange={(e) => { setScale(parseInt(e.target.value) as 10 | 4); computeResult(); }}>
                            <option value={10}>10-point scale (Indian standard)</option>
                            <option value={4}>4-point scale (already on 4.0)</option>
                          </select>
                        </div>
                        <p className="text-xs text-navy-500 dark:text-navy-400">This is an approximate conversion. US universities often use WES/ECE evaluation services.</p>
                      </div>
                    )}

                    <div className="pt-4 border-t border-navy-100 dark:border-navy-800">
                      <p className="text-sm text-navy-600 dark:text-navy-400">
                        <Info className="w-4 h-4 inline-block mr-1" />
                        {type === 'cgpa_to_percentage' && 'CBSE Formula: CGPA × 9.5 = Percentage'}
                        {type === 'percentage_to_cgpa' && 'CBSE Formula: Percentage ÷ 9.5 = CGPA'}
                        {type === 'sgpa_to_cgpa' && 'CGPA = Σ(SGPA × Credits) ÷ Total Credits (weighted average)'}
                        {type === 'cgpa_to_gpa4' && 'Approximate: (CGPA ÷ Scale) × 4 = 4.0 GPA'}
                      </p>
                    </div>
                  </div>

                  {/* Right: Results */}
                  <div className="space-y-5">
                    {result && (
                      <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 rounded-xl p-6 border border-blue-200 dark:border-blue-800">
                        <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                          <CheckCircle className="w-5 h-5 text-blue-600" />
                          Result
                        </h3>
                        <div className="text-center mb-4">
                          <div className="text-4xl sm:text-5xl font-bold text-blue-700 dark:text-blue-400">
                            {type === 'cgpa_to_percentage' || type === 'percentage_to_cgpa'
                              ? result.result.toFixed(2) + (type === 'cgpa_to_percentage' ? '%' : '')
                              : result.result.toFixed(2)}
                          </div>
                          <div className="text-sm text-navy-500 dark:text-navy-400 mt-1">
                            {type === 'cgpa_to_percentage' ? 'Percentage' : type === 'percentage_to_cgpa' ? 'CGPA' : type === 'sgpa_to_cgpa' ? 'CGPA' : '4.0 GPA'}
                          </div>
                        </div>
                        {result.grade && (
                          <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-3 mb-4">
                            <div className="font-medium text-navy-900 dark:text-navy-50">Grade: {result.grade}</div>
                            <div className="text-xs text-navy-500 dark:text-navy-400">{gradeDescriptions[result.grade]}</div>
                          </div>
                        )}
                        <div className="bg-white/50 dark:bg-navy-800/50 rounded-lg p-4 text-sm">
                          <div className="font-medium text-navy-900 dark:text-navy-50 mb-1">Formula</div>
                          <div className="font-mono text-navy-700 dark:text-navy-300 bg-navy-50 dark:bg-navy-700 p-2 rounded text-xs overflow-x-auto">{result.formula}</div>
                          <div className="mt-2 text-navy-600 dark:text-navy-400">{result.explanation}</div>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-2 gap-4">
                      <button onClick={copyResults} className="btn-secondary flex items-center justify-center gap-2" disabled={!result}>
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy Result'}
                      </button>
                      <button onClick={downloadResults} className="btn-secondary flex items-center justify-center gap-2" disabled={!result}>
                        <Download className="w-4 h-4" />
                        Download
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Grade Reference */}
            <section className="mt-8" aria-labelledby="grade-heading">
              <h2 id="grade-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">CBSE Grading System (Class 10 & 12)</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm" role="table">
                  <thead>
                    <tr className="border-b border-navy-200 dark:border-navy-700">
                      <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Grade</th>
                      <th className="text-center p-3 font-medium text-navy-600 dark:text-navy-400">Marks Range</th>
                      <th className="text-center p-3 font-medium text-navy-600 dark:text-navy-400">Grade Point</th>
                      <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      { grade: 'A1', marks: '91–100', gp: '10', desc: 'Outstanding' },
                      { grade: 'A2', marks: '81–90', gp: '9', desc: 'Excellent' },
                      { grade: 'B1', marks: '71–80', gp: '8', desc: 'Very Good' },
                      { grade: 'B2', marks: '61–70', gp: '7', desc: 'Good' },
                      { grade: 'C1', marks: '51–60', gp: '6', desc: 'Average' },
                      { grade: 'C2', marks: '41–50', gp: '5', desc: 'Below Average' },
                      { grade: 'D', marks: '33–40', gp: '4', desc: 'Pass' },
                      { grade: 'E/F', marks: 'Below 33', gp: '—', desc: 'Fail' },
                    ].map((row, idx) => (
                      <tr key={row.grade} className={`${idx % 2 === 0 ? 'bg-navy-50 dark:bg-navy-800/50' : ''} border-b border-navy-100 dark:border-navy-800`}>
                        <td className="p-3 font-semibold text-navy-900 dark:text-navy-50">{row.grade}</td>
                        <td className="p-3 text-center text-navy-700 dark:text-navy-300">{row.marks}</td>
                        <td className="p-3 text-center font-mono text-blue-600 dark:text-blue-400">{row.gp}</td>
                        <td className="p-3 text-navy-600 dark:text-navy-400">{row.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">Understanding CGPA Conversions</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    CBSE Formula Details
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Why 9.5?</strong> Average of 91-100% band (A1) ≈ 95%. 95 ÷ 10 = 9.5</li>
                    <li>• <strong>Linear approximation:</strong> Assumes equal intervals between grade points</li>
                    <li>• <strong>10 CGPA = 95%</strong> (not 100%) per CBSE formula</li>
                    <li>• <strong>Applicable:</strong> CBSE Class 10 & 12 only</li>
                    <li>• <strong>Not applicable:</strong> State boards, universities, other countries</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    University-Specific Formulas
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Anna University:</strong> % = (CGPA - 0.5) × 10</li>
                    <li>• <strong>Mumbai University:</strong> % = CGPA × 7.1 + 11</li>
                    <li>• <strong>VTU:</strong> % = (CGPA - 0.75) × 10</li>
                    <li>• <strong>GTU:</strong> % = (CGPA - 0.5) × 10</li>
                    <li>• <strong>Check your university website</strong> for official conversion</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Important Notes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• This calculator uses CBSE formula (×9.5). Your university may use a different formula.</li>
                  <li>• SGPA to CGPA calculation assumes you enter correct credits for each semester.</li>
                  <li>• 10-point to 4.0 GPA conversion is approximate. WES/ECE evaluations are authoritative.</li>
                  <li>• For job applications, mention both CGPA and percentage if unsure which the employer prefers.</li>
                  <li>• Many companies accept either CGPA or percentage — check their eligibility criteria.</li>
                  <li>• Keep your original marksheets; conversion certificates may be needed for verification.</li>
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
                <Link to="/calculators/percentage" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Percentage Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">General percentage calculations for marks, discounts, etc.</p>
                </Link>
                <Link to="/calculators/salary" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Salary Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Calculate in-hand salary after graduation.</p>
                </Link>
                <Link to="/calculators/emi" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">EMI Calculator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Education loan EMI planning.</p>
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
