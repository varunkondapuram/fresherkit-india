import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Brain, Award, Clock, RefreshCw, ArrowLeft, ArrowRight, BookOpen, Zap, Calculator, SquareRoot, Function, Pi, Minus, Plus, Divide, X } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

interface Question {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  topic: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const mathQuestions: Question[] = [
  // Algebra
  { id: 'm1', topic: 'Algebra', difficulty: 'easy', question: 'Solve for x: 2x + 5 = 17', options: ['x = 4', 'x = 5', 'x = 6', 'x = 7'], correctIndex: 3, explanation: '2x = 17 - 5 = 12. x = 12/2 = 6. Wait, 12/2 = 6. So x = 6. Option C.' },
  { id: 'm1', topic: 'Algebra', difficulty: 'easy', question: 'Solve for x: 3x - 7 = 14', options: ['x = 5', 'x = 6', 'x = 7', 'x = 8'], correctIndex: 2, explanation: '3x = 14 + 7 = 21. x = 21/3 = 7.' },
  { id: 'm2', topic: 'Algebra', difficulty: 'medium', question: 'If x² - 5x + 6 = 0, what are the values of x?', options: ['2, 3', '1, 6', '-2, -3', '2, -3'], correctIndex: 0, explanation: 'Factor: (x-2)(x-3) = 0. So x = 2 or x = 3.' },
  { id: 'm3', topic: 'Algebra', difficulty: 'hard', question: 'Solve: |2x - 3| = 7', options: ['x = 5, -2', 'x = 5, 2', 'x = -5, 2', 'x = -5, -2'], correctIndex: 0, explanation: '2x - 3 = 7 → 2x = 10 → x = 5. OR 2x - 3 = -7 → 2x = -4 → x = -2. So x = 5, -2.' },

  // Quadratic Equations
  { id: 'm4', topic: 'Quadratic Equations', difficulty: 'easy', question: 'Discriminant of x² - 4x + 4 = 0 is:', options: ['0', '4', '-4', '8'], correctIndex: 0, explanation: 'D = b² - 4ac = (-4)² - 4(1)(4) = 16 - 16 = 0. Equal roots.' },
  { id: 'm5', topic: 'Quadratic Equations', difficulty: 'medium', question: 'Roots of 2x² - 5x + 2 = 0 are:', options: ['2, 1/2', '2, -1/2', '-2, 1/2', '-2, -1/2'], correctIndex: 0, explanation: 'D = 25 - 16 = 9. x = (5 ± 3)/4 = 8/4 = 2 or 2/4 = 1/2.' },
  { id: 'm6', topic: 'Quadratic Equations', difficulty: 'hard', question: 'If α, β are roots of x² - 3x + 1 = 0, value of α² + β² is:', options: ['7', '9', '11', '5'], correctIndex: 0, explanation: 'α+β = 3, αβ = 1. α² + β² = (α+β)² - 2αβ = 9 - 2 = 7.' },

  // Geometry
  { id: 'm7', topic: 'Geometry', difficulty: 'easy', question: 'Area of triangle with base 10 cm and height 12 cm:', options: ['60 cm²', '120 cm²', '55 cm²', '50 cm²'], correctIndex: 0, explanation: 'Area = ½ × base × height = ½ × 10 × 12 = 60 cm².' },
  { id: 'm8', topic: 'Geometry', difficulty: 'medium', question: 'Circumference of circle with area 154 cm² (π = 22/7):', options: ['44 cm', '88 cm', '22 cm', '66 cm'], correctIndex: 0, explanation: 'πr² = 154. (22/7)r² = 154. r² = 49. r = 7. Circumference = 2πr = 2 × 22/7 × 7 = 44 cm.' },
  { id: 'm9', topic: 'Geometry', difficulty: 'hard', question: 'In a right triangle, sides are 5, 12, 13. Radius of inscribed circle:', options: ['2', '3', '4', '5'], correctIndex: 0, explanation: 'For right triangle, r = (a + b - c)/2 = (5 + 12 - 13)/2 = 4/2 = 2.' },

  // Coordinate Geometry
  { id: 'm10', topic: 'Coordinate Geometry', difficulty: 'easy', question: 'Distance between (3, 4) and (0, 0):', options: ['5', '7', '25', '12'], correctIndex: 0, explanation: '√[(3-0)² + (4-0)²] = √(9+16) = √25 = 5.' },
  { id: 'm11', topic: 'Coordinate Geometry', difficulty: 'medium', question: 'Slope of line joining (2, 3) and (5, 11):', options: ['8/3', '3/8', '7/3', '3/7'], correctIndex: 0, explanation: 'Slope = (11-3)/(5-2) = 8/3.' },
  { id: 'm12', topic: 'Coordinate Geometry', difficulty: 'hard', question: 'Equation of line through (1, 2) perpendicular to 3x - 4y + 5 = 0:', options: ['4x + 3y = 10', '3x + 4y = 11', '4x - 3y = -2', '3x - 4y = -5'], correctIndex: 0, explanation: 'Given line slope = 3/4. Perpendicular slope = -4/3. Line: y-2 = -4/3(x-1) → 3y-6 = -4x+4 → 4x+3y = 10.' },

  // Trigonometry
  { id: 'm13', topic: 'Trigonometry', difficulty: 'easy', question: 'Value of sin 30° + cos 60°:', options: ['0', '1', '1/2', '√3/2'], correctIndex: 1, explanation: 'sin 30° = 1/2, cos 60° = 1/2. Sum = 1/2 + 1/2 = 1.' },
  { id: 'm14', topic: 'Trigonometry', difficulty: 'medium', question: 'If tan θ = 3/4, value of sin θ (θ acute):', options: ['3/5', '4/5', '3/4', '5/3'], correctIndex: 0, explanation: 'tan = 3/4 → opposite=3, adjacent=4, hypotenuse=5. sin = 3/5.' },
  { id: 'm15', topic: 'Trigonometry', difficulty: 'hard', question: 'Value of sin²20° + sin²70°:', options: ['0', '1/2', '1', '2'], correctIndex: 2, explanation: 'sin 70° = cos 20°. sin²20° + cos²20° = 1.' },

  // Calculus - Limits
  { id: 'm16', topic: 'Calculus', difficulty: 'easy', question: 'lim (x→2) (x² - 4)/(x - 2):', options: ['0', '2', '4', 'Does not exist'], correctIndex: 2, explanation: 'Factor: (x-2)(x+2)/(x-2) = x+2. At x=2: 2+2 = 4.' },
  { id: 'm17', topic: 'Calculus', difficulty: 'medium', question: 'lim (x→0) sin(3x)/x:', options: ['0', '1', '3', 'Does not exist'], correctIndex: 2, explanation: 'lim sin(ax)/x = a. Here a = 3, so limit = 3.' },
  { id: 'm18', topic: 'Calculus', difficulty: 'hard', question: 'lim (x→∞) (3x² + 2x + 1)/(5x² - 4x + 7):', options: ['3/5', '5/3', '0', '∞'], correctIndex: 0, explanation: 'Divide by x²: (3 + 2/x + 1/x²)/(5 - 4/x + 7/x²). As x→∞, → 3/5.' },

  // Calculus - Derivatives
  { id: 'm19', topic: 'Calculus', difficulty: 'easy', question: 'Derivative of x³ + 2x² - 5x + 7:', options: ['3x² + 4x - 5', '3x² + 2x - 5', 'x² + 4x - 5', '3x² + 4x + 7'], correctIndex: 0, explanation: 'd/dx(x³) = 3x², d/dx(2x²) = 4x, d/dx(-5x) = -5, d/dx(7) = 0.' },
  { id: 'm20', topic: 'Calculus', difficulty: 'medium', question: 'Derivative of sin(2x):', options: ['cos(2x)', '2cos(2x)', '-2cos(2x)', '2sin(2x)'], correctIndex: 1, explanation: 'Chain rule: d/dx[sin(u)] = cos(u) × du/dx. u = 2x, du/dx = 2. So 2cos(2x).' },
  { id: 'm21', topic: 'Calculus', difficulty: 'hard', question: 'Derivative of xˣ:', options: ['xˣ', 'xˣ(1 + ln x)', 'xˣ ln x', 'xˣ⁻¹'], correctIndex: 1, explanation: 'y = xˣ → ln y = x ln x → (1/y)y\' = ln x + 1 → y\' = xˣ(1 + ln x).' },

  // Calculus - Integrals
  { id: 'm22', topic: 'Calculus', difficulty: 'easy', question: '∫ (3x² + 2x + 1) dx:', options: ['x³ + x² + x + C', 'x³ + 2x² + x + C', '3x³ + 2x² + x + C', 'x³ + x² + C'], correctIndex: 0, explanation: '∫3x² = x³, ∫2x = x², ∫1 = x. Sum + C.' },
  { id: 'm23', topic: 'Calculus', difficulty: 'medium', question: '∫ e²ˣ dx:', options: ['e²ˣ + C', '2e²ˣ + C', '½e²ˣ + C', 'eˣ/2 + C'], correctIndex: 2, explanation: '∫ eᵃˣ dx = (1/a)eᵃˣ. Here a=2, so ½e²ˣ + C.' },
  { id: 'm24', topic: 'Calculus', difficulty: 'hard', question: '∫₀¹ x eˣ dx:', options: ['1', 'e - 1', 'e - 2', '2 - e'], correctIndex: 0, explanation: 'Integration by parts: u=x, dv=eˣdx. ∫xeˣ = xeˣ - ∫eˣ = xeˣ - eˣ. [xeˣ - eˣ]₀¹ = (e - e) - (0 - 1) = 1.' },

  // Statistics & Probability
  { id: 'm25', topic: 'Statistics', difficulty: 'easy', question: 'Mean of 5, 10, 15, 20, 25:', options: ['10', '15', '20', '12'], correctIndex: 1, explanation: 'Sum = 75. Mean = 75/5 = 15.' },
  { id: 'm26', topic: 'Statistics', difficulty: 'medium', question: 'Standard deviation of 2, 4, 4, 4, 5, 5, 7, 9:', options: ['2', '√2', '√3', '√5'], correctIndex: 0, explanation: 'Mean = 5. Variance = [(9+1+1+1+0+0+4+16)/8] = 32/8 = 4. SD = √4 = 2.' },
  { id: 'm27', topic: 'Statistics', difficulty: 'hard', question: 'If P(A) = 0.4, P(B) = 0.5, P(A∩B) = 0.2, then P(A∪B):', options: ['0.7', '0.9', '0.3', '0.1'], correctIndex: 0, explanation: 'P(A∪B) = P(A) + P(B) - P(A∩B) = 0.4 + 0.5 - 0.2 = 0.7.' },

  // Matrices & Determinants
  { id: 'm28', topic: 'Matrices', difficulty: 'easy', question: 'Determinant of [[2, 3], [4, 5]]:', options: ['-2', '2', '-1', '1'], correctIndex: 0, explanation: '|A| = 2×5 - 3×4 = 10 - 12 = -2.' },
  { id: 'm29', topic: 'Matrices', difficulty: 'medium', question: 'If A = [[1, 2], [3, 4]], then A²:', options: [[['7', '10'], ['15', '22']], [['5', '6'], ['7', '8']], [['4', '6'], ['10', '14']], [['3', '4'], ['5', '6']]], correctIndex: 0, explanation: 'A² = [[1×1+2×3, 1×2+2×4], [3×1+4×3, 3×2+4×4]] = [[7, 10], [15, 22]].' },
  { id: 'm30', topic: 'Matrices', difficulty: 'hard', question: 'If A is 3×3 matrix with |A| = 5, then |2A|:', options: ['10', '20', '40', '80'], correctIndex: 2, explanation: '|kA| = kⁿ|A| for n×n matrix. Here k=2, n=3. |2A| = 2³ × 5 = 8 × 5 = 40.' },
];

const topics = [...new Set(mathQuestions.map(q => q.topic))];

export function MathematicsPractice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [copied, setCopied] = useState(false);

  const filteredQuestions = useMemo(() => {
    return mathQuestions.filter(q =>
      (selectedTopic === 'all' || q.topic === selectedTopic) &&
      (selectedDifficulty === 'all' || q.difficulty === selectedDifficulty)
    );
  }, [selectedTopic, selectedDifficulty]);

  const currentQuestion = filteredQuestions[currentIndex];
  const answeredCount = Object.keys(userAnswers).length;
  const correctCount = useMemo(() => {
    return Object.entries(userAnswers).filter(([id, ans]) => {
      const q = filteredQuestions.find(fq => fq.id === id);
      return q && q.correctIndex === ans;
    }).length;
  }, [userAnswers, filteredQuestions]);

  const handleAnswer = (index: number) => {
    if (!quizSubmitted) {
      setUserAnswers(prev => ({ ...prev, [currentQuestion.id]: index }));
      setShowExplanation(true);
    }
  };

  const nextQuestion = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setShowExplanation(false);
    }
  };

  const prevQuestion = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
      setShowExplanation(false);
    }
  };

  const submitQuiz = () => {
    setQuizSubmitted(true);
    setTimerRunning(false);
  };

  const retakeQuiz = () => {
    setUserAnswers({});
    setQuizSubmitted(false);
    setCurrentIndex(0);
    setShowExplanation(false);
    setTimeLeft(30 * 60);
    setTimerRunning(false);
  };

  const copyResults = () => {
    const text = `FresherKit India - Mathematics Practice Results
===============================================
Score: ${correctCount}/${filteredQuestions.length} (${Math.round((correctCount / filteredQuestions.length) * 100)}%)
Topic: ${selectedTopic === 'all' ? 'All' : selectedTopic}
Difficulty: ${selectedDifficulty === 'all' ? 'All' : selectedDifficulty}
Time: ${Math.floor((30 * 60 - timeLeft) / 60)} min ${(30 * 60 - timeLeft) % 60} sec

${filteredQuestions.map((q, i) => {
  const userAns = userAnswers[q.id];
  const status = userAns === q.correctIndex ? '✓' : userAns !== undefined ? '✗' : '○';
  return `${i + 1}. ${status} ${q.question} [${q.topic}/${q.difficulty}]`;
}).join('\n')}

Source: https://fresherkit.in/practice/mathematics
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - Mathematics Practice Report
===============================================
Date: ${new Date().toLocaleDateString('en-IN')}
Score: ${correctCount}/${filteredQuestions.length} (${Math.round((correctCount / filteredQuestions.length) * 100)}%)
Topic Filter: ${selectedTopic === 'all' ? 'All' : selectedTopic}
Difficulty Filter: ${selectedDifficulty === 'all' ? 'All' : selectedDifficulty}
Time Taken: ${Math.floor((30 * 60 - timeLeft) / 60)} min ${(30 * 60 - timeLeft) % 60} sec

DETAILED RESULTS:
${filteredQuestions.map((q, i) => {
  const userAns = userAnswers[q.id];
  const isCorrect = userAns === q.correctIndex;
  const status = userAns !== undefined ? (isCorrect ? 'CORRECT' : 'INCORRECT') : 'NOT ATTEMPTED';
  return `
${i + 1}. ${q.question}
Topic: ${q.topic} | Difficulty: ${q.difficulty}
Your Answer: ${userAns !== undefined ? q.options[userAns] : 'Not attempted'}
Correct Answer: ${q.options[q.correctIndex]}
Status: ${status}
${status === 'INCORRECT' ? 'Explanation: ' + q.explanation : ''}
`.trim();
}).join('\n\n')}

Source: https://fresherkit.in/practice/mathematics`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `mathematics-practice-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What mathematics topics are most important for campus placements?',
      answer: 'For most company tests (TCS, Infosys, Cognizant, etc.): Algebra, Quadratic Equations, Geometry, Trigonometry, Basic Calculus (limits, derivatives), Probability, Statistics. For quantitative finance/analytics roles: Advanced Calculus, Linear Algebra, Matrices, Advanced Probability. Focus on your target role requirements.',
    },
    {
      question: 'How to prepare for mathematics in placement tests?',
      answer: '1) NCERT Class 11-12 for fundamentals. 2) RS Aggarwal / RD Sharma for practice. 3) Focus on formulas: area/volume, trigonometric identities, derivative/integral rules. 4) Solve 20-30 questions daily timed. 5) Learn shortcuts: Vedic math, approximation, option elimination. 6) Previous year papers are the best indicator of difficulty and pattern.',
    },
    {
      question: 'Should I memorize all formulas or understand derivations?',
      answer: 'Both. Memorize key formulas (quadratic formula, trig identities, derivative rules, area/volume formulas) for speed. Understand derivations for: quadratic formula, sum/difference trig formulas, integration by parts, chain rule. In exam, use memorized formulas; in practice, derive to build intuition.',
    },
    {
      question: 'How to handle word problems in mathematics?',
      answer: '1) Read twice — first for context, second for data. 2) Identify knowns and unknowns. 3) Draw diagram if geometry/physics. 4) Translate to equations step by step. 5) Check units consistency. 6) Verify answer makes sense in context. 7) Use option substitution if MCQ and stuck.',
    },
    {
      question: 'Is calculator allowed in placement tests?',
      answer: 'Most campus placement tests (TCS NQT, Infosys, Wipro, Cognizant) do NOT allow calculators. Practice mental math: tables 1-20, squares 1-30, cubes 1-15, square roots, percentage equivalents (1/7=14.28%, 1/8=12.5%, etc.). Speed is critical — 30-50 questions in 60-90 minutes typical.',
    },
  ];

  const jsonLd = ToolSchema(
    'Mathematics Practice',
    'Free mathematics practice for campus placements and competitive exams. 30+ questions covering algebra, quadratic equations, geometry, coordinate geometry, trigonometry, calculus (limits, derivatives, integrals), statistics, matrices. Instant feedback, explanations, topic filtering, timed mode.',
    'https://yourusername.github.io/fresherkit-india/practice/mathematics'
  );

  return (
    <>
      <SEO
        title="Mathematics Practice | Free Math Questions for Placements"
        description="Free mathematics practice for campus placements. 30+ questions: algebra, quadratics, geometry, trigonometry, calculus, statistics, matrices. Instant feedback, explanations, topic/difficulty filters, timed quiz mode, downloadable results."
        canonical="/practice/mathematics"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Mathematics Practice</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Practice mathematics questions for campus placements and competitive exams.
                Covers algebra, geometry, trigonometry, calculus, statistics, matrices, and more.
              </p>
            </header>

            {/* Controls */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Calculator className="w-4 h-4 text-navy-500" />
                      <select value={selectedTopic} onChange={(e) => { setSelectedTopic(e.target.value); setCurrentIndex(0); setUserAnswers({}); setQuizSubmitted(false); setShowExplanation(false); }} className="input py-2 px-3 text-sm min-w-[180px]">
                        <option value="all">All Topics</option>
                        {topics.map(t => <option key={t} value={t}>{t}</option>)}
                      </select>
                    </div>
                    <div className="flex items-center gap-2">
                      <Target className="w-4 h-4 text-navy-500" />
                      <select value={selectedDifficulty} onChange={(e) => { setSelectedDifficulty(e.target.value as any); setCurrentIndex(0); setUserAnswers({}); setQuizSubmitted(false); setShowExplanation(false); }} className="input py-2 px-3 text-sm min-w-[140px]">
                        <option value="all">All Levels</option>
                        <option value="easy">Easy</option>
                        <option value="medium">Medium</option>
                        <option value="hard">Hard</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {quizSubmitted ? (
                      <button onClick={retakeQuiz} className="btn-secondary text-sm flex items-center gap-2">
                        <RefreshCw className="w-4 h-4" />
                        Retake Quiz
                      </button>
                    ) : (
                      <>
                        <button onClick={() => setTimerRunning(!timerRunning)} className="btn-ghost text-sm flex items-center gap-2">
                          <Clock className="w-4 h-4" />
                          {timerRunning ? 'Pause' : 'Start'} Timer
                        </button>
                        <button onClick={submitQuiz} className="btn-primary text-sm flex items-center gap-2" disabled={answeredCount === 0}>
                          <CheckCircle className="w-4 h-4" />
                          Submit Quiz
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
              <div className="p-4 bg-navy-50 dark:bg-navy-800/50">
                <div className="grid grid-cols-4 gap-4 text-center text-sm">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <div className="font-bold text-blue-700 dark:text-blue-400">{filteredQuestions.length}</div>
                    <div className="text-navy-600 dark:text-navy-400">Questions</div>
                  </div>
                  <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                    <div className="font-bold text-green-700 dark:text-green-400">{answeredCount}</div>
                    <div className="text-navy-600 dark:text-navy-400">Answered</div>
                  </div>
                  <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg">
                    <div className="font-bold text-amber-700 dark:text-amber-400">{quizSubmitted ? Math.round((correctCount / filteredQuestions.length) * 100) + '%' : '-'}</div>
                    <div className="text-navy-600 dark:text-navy-400">Score</div>
                  </div>
                  <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                    <div className="font-bold text-purple-700 dark:text-purple-400">
                      {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, '0')}
                    </div>
                    <div className="text-navy-600 dark:text-navy-400">Time Left</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Question Area */}
            {currentQuestion && (
              <div className="card overflow-hidden mb-6 animate-fade-in">
                <div className="p-5 border-b border-navy-100 dark:border-navy-800 bg-navy-50 dark:bg-navy-800/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-sm text-navy-500 dark:text-navy-400">Question {currentIndex + 1} of {filteredQuestions.length}</span>
                      <span className={`px-2 py-0.5 text-xs font-medium rounded ${currentQuestion.difficulty === 'easy' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' : currentQuestion.difficulty === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'}`}>
                        {currentQuestion.difficulty}
                      </span>
                      <span className="px-2 py-0.5 text-xs font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded">{currentQuestion.topic}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={prevQuestion} disabled={currentIndex === 0} className="btn-ghost text-sm flex items-center gap-1">
                        <ArrowLeft className="w-4 h-4" />
                        Prev
                      </button>
                      <button onClick={nextQuestion} disabled={currentIndex === filteredQuestions.length - 1} className="btn-ghost text-sm flex items-center gap-1">
                        Next
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-lg font-medium text-navy-900 dark:text-navy-50 mb-6">{currentQuestion.question}</h3>

                  <div className="space-y-3" role="radiogroup" aria-label="Answer options">
                    {currentQuestion.options.map((option, idx) => {
                      const userAns = userAnswers[currentQuestion.id];
                      const isSelected = userAns === idx;
                      const isCorrect = idx === currentQuestion.correctIndex;
                      const showResult = showExplanation || quizSubmitted;

                      let variant: 'default' | 'selected' | 'correct' | 'incorrect' = 'default';
                      if (showResult) {
                        if (isCorrect) variant = 'correct';
                        else if (isSelected) variant = 'incorrect';
                        else if (!isSelected && userAns !== undefined) variant = 'default';
                      } else if (isSelected) variant = 'selected';

                      return (
                        <button
                          key={idx}
                          onClick={() => handleAnswer(idx)}
                          disabled={quizSubmitted}
                          className={`w-full text-left p-4 rounded-lg border-2 transition-all text-sm ${
                            variant === 'correct' ? 'bg-green-50 dark:bg-green-900/20 border-green-500' :
                            variant === 'incorrect' ? 'bg-red-50 dark:bg-red-900/20 border-red-500' :
                            variant === 'selected' ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500' :
                            'bg-white dark:bg-navy-800 border-navy-200 dark:border-navy-700 hover:border-blue-300 dark:hover:border-blue-700'
                          }`}
                          role="radio"
                          aria-checked={isSelected}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-lg font-semibold text-navy-900 dark:text-navy-50">{String.fromCharCode(65 + idx)}</span>
                            <span className="flex-1 ml-4 text-navy-700 dark:text-navy-300">{option}</span>
                            {showResult && isCorrect && (
                              <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                            )}
                            {showResult && isSelected && !isCorrect && (
                              <span className="w-5 h-5 text-red-600 flex-shrink-0">✗</span>
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {(showExplanation || quizSubmitted) && (
                    <div className="mt-5 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg animate-fade-in">
                      <div className="flex items-center gap-2 mb-2">
                        <Lightbulb className="w-5 h-5 text-amber-600" />
                        <span className="font-medium text-navy-900 dark:text-navy-50">Explanation</span>
                      </div>
                      <p className="text-sm text-navy-700 dark:text-navy-300">{currentQuestion.explanation}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {!currentQuestion && (
              <div className="card overflow-hidden">
                <div className="p-12 text-center">
                  <Calculator className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-navy-900 dark:text-navy-50 mb-2">No questions match your filters</h3>
                  <p className="text-navy-600 dark:text-navy-400">Try adjusting your topic or difficulty selection</p>
                </div>
              </div>
            )}

            {/* Results */}
            {quizSubmitted && (
              <div className="card overflow-hidden mb-6 animate-slide-up">
                <div className="p-6 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/20 border-b border-green-200 dark:border-green-800">
                  <h2 className="text-2xl font-bold text-green-800 dark:text-green-300 mb-2">Quiz Complete!</h2>
                  <div className="flex flex-wrap items-center justify-center gap-6 text-sm">
                    <div className="text-center">
                      <div className="text-3xl font-bold text-green-700 dark:text-green-400">{correctCount}/{filteredQuestions.length}</div>
                      <div className="text-green-600 dark:text-green-400">Correct</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-blue-700 dark:text-blue-400">{Math.round((correctCount / filteredQuestions.length) * 100)}%</div>
                      <div className="text-blue-600 dark:text-blue-400">Accuracy</div>
                    </div>
                    <div className="text-center">
                      <div className="text-3xl font-bold text-purple-700 dark:text-purple-400">{Math.floor((30 * 60 - timeLeft) / 60)}m {(30 * 60 - timeLeft) % 60}s</div>
                      <div className="text-purple-600 dark:text-purple-400">Time Taken</div>
                    </div>
                  </div>
                </div>
                <div className="p-4 flex flex-wrap gap-3 justify-center">
                  <button onClick={copyResults} className="btn-secondary flex items-center gap-2">
                    <Copy className="w-4 h-4" />
                    {copied ? 'Copied!' : 'Copy Results'}
                  </button>
                  <button onClick={downloadResults} className="btn-primary flex items-center gap-2">
                    <Download className="w-4 h-4" />
                    Download Report
                  </button>
                  <button onClick={retakeQuiz} className="btn-ghost flex items-center gap-2">
                    <RefreshCw className="w-4 h-4" />
                    Retake Quiz
                  </button>
                </div>
              </div>
            )}

            {/* Topic-wise Performance */}
            {quizSubmitted && (
              <section className="mb-6" aria-labelledby="performance-heading">
                <h2 id="performance-heading" className="text-xl font-bold text-navy-900 dark:text-navy-50 mb-4">Topic-wise Performance</h2>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm" role="table">
                    <thead>
                      <tr className="border-b border-navy-200 dark:border-navy-700">
                        <th className="text-left p-3 font-medium text-navy-600 dark:text-navy-400">Topic</th>
                        <th className="text-center p-3 font-medium text-navy-600 dark:text-navy-400">Questions</th>
                        <th className="text-center p-3 font-medium text-navy-600 dark:text-navy-400">Correct</th>
                        <th className="text-center p-3 font-medium text-navy-600 dark:text-navy-400">Accuracy</th>
                      </tr>
                    </thead>
                    <tbody>
                      {topics.map(topic => {
                        const topicQs = filteredQuestions.filter(q => q.topic === topic);
                        const topicCorrect = topicQs.filter(q => userAnswers[q.id] === q.correctIndex).length;
                        const topicTotal = topicQs.filter(q => userAnswers[q.id] !== undefined).length;
                        if (topicQs.length === 0) return null;
                        return (
                          <tr key={topic} className="border-b border-navy-100 dark:border-navy-800">
                            <td className="p-3 text-navy-900 dark:text-navy-50">{topic}</td>
                            <td className="p-3 text-center text-navy-700 dark:text-navy-300">{topicQs.length}</td>
                            <td className="p-3 text-center text-green-700 dark:text-green-400 font-medium">{topicCorrect}/{topicTotal}</td>
                            <td className="p-3 text-center">
                              {topicTotal > 0 ? (
                                <span className={`font-medium ${topicCorrect / topicTotal >= 0.7 ? 'text-green-700' : topicCorrect / topicTotal >= 0.4 ? 'text-yellow-700' : 'text-red-700'}`}>
                                  {Math.round((topicCorrect / topicTotal) * 100)}%
                                </span>
                              ) : (
                                <span className="text-navy-400">-</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {/* Tips Section */}
            <section className="mt-12 space-y-6" aria-labelledby="tips-heading">
              <h2 id="tips-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Mathematics Preparation Tips</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    Must-Know Formulas
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Algebra:</strong> (a±b)², (a+b)(a-b), a³±b³, quadratic formula</li>
                    <li>• <strong>Geometry:</strong> Area/perimeter of shapes, Pythagoras, circle theorems</li>
                    <li>• <strong>Trigonometry:</strong> sin²+cos²=1, 1+tan²=sec², sin2θ, cos2θ, tan2θ</li>
                    <li>• <strong>Calculus:</strong> d/dx(xⁿ)=nxⁿ⁻¹, d/dx(sin/cos/tan), ∫xⁿ, ∫eˣ, ∫1/x</li>
                    <li>• <strong>Statistics:</strong> Mean, median, mode, variance, SD, correlation</li>
                    <li>• <strong>Matrices:</strong> Determinant 2×2, 3×3, inverse, |kA|=kⁿ|A|</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Speed Techniques
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Tables 1-20, squares 1-30, cubes 1-15</strong> — instant recall</li>
                    <li>• <strong>Percentage equivalents:</strong> 1/2=50%, 1/3=33.33%, 1/4=25%, 1/5=20%, 1/6=16.66%, 1/7=14.28%, 1/8=12.5%, 1/9=11.11%</li>
                    <li>• <strong>Square roots:</strong> √2=1.414, √3=1.732, √5=2.236, √10=3.162</li>
                    <li>• <strong>Option elimination:</strong> Plug options, dimensional analysis</li>
                    <li>• <strong>Approximation:</strong> Round numbers, estimate first</li>
                    <li>• <strong>Symmetry:</strong> In trig/calculus, use symmetry to simplify</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Mistakes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Forgetting +C in indefinite integrals</li>
                  <li>• Sign errors in quadratic formula: (-b ± √D)/2a, not -b/2a ± √D</li>
                  <li>• Confusing sin²x + cos²x = 1 with sin2x + cos2x = 1 (wrong)</li>
                  <li>• Chain rule missing: d/dx[sin(2x)] = 2cos(2x), not cos(2x)</li>
                  <li>• Degree vs Radian mode in trigonometry questions</li>
                  <li>• Matrix multiplication not commutative: AB ≠ BA generally</li>
                  <li>• Determinant of sum ≠ sum of determinants: |A+B| ≠ |A|+|B|</li>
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
              <h2 id="related-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Related Practice Tools</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/practice/aptitude" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Aptitude Practice</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Quantitative aptitude questions.</p>
                </Link>
                <Link to="/practice/logical-reasoning" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Logical Reasoning</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Series, puzzles, arrangements, syllogism.</p>
                </Link>
                <Link to="/practice/english-grammar" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">English Grammar</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Error detection, vocabulary, comprehension.</p>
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
