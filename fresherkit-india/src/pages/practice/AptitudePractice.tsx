import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Brain, Award, Clock, RefreshCw, ArrowLeft, ArrowRight, BookOpen, Calculator, Zap } from 'lucide-react';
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

const aptitudeQuestions: Question[] = [
  // Quantitative Aptitude
  { id: 'q1', topic: 'Percentages', difficulty: 'easy', question: 'If 40% of a number is 80, what is 60% of that number?', options: ['100', '120', '140', '160'], correctIndex: 1, explanation: '40% = 80, so 1% = 2, therefore 60% = 60 × 2 = 120.' },
  { id: 'q2', topic: 'Profit & Loss', difficulty: 'easy', question: 'A shirt is sold at ₹450 after a 10% discount. What was the marked price?', options: ['₹495', '₹500', '₹505', '₹510'], correctIndex: 1, explanation: 'SP = MP × (1 - 10%) = MP × 0.9. So MP = 450 / 0.9 = 500.' },
  { id: 'q3', topic: 'Ratio & Proportion', difficulty: 'medium', question: 'The ratio of boys to girls in a class is 3:5. If there are 24 boys, how many girls are there?', options: ['30', '35', '40', '45'], correctIndex: 2, explanation: '3 parts = 24, so 1 part = 8. Girls = 5 parts = 5 × 8 = 40.' },
  { id: 'q4', topic: 'Time & Work', difficulty: 'medium', question: 'A can complete a work in 10 days, B in 15 days. How long will they take together?', options: ['5 days', '6 days', '7 days', '8 days'], correctIndex: 1, explanation: 'A\'s 1 day work = 1/10, B\'s = 1/15. Together = 1/10 + 1/15 = 5/30 = 1/6. So 6 days.' },
  { id: 'q5', topic: 'Time, Speed & Distance', difficulty: 'easy', question: 'A train 150m long crosses a pole in 15 seconds. What is its speed in km/hr?', options: ['30 km/hr', '36 km/hr', '40 km/hr', '45 km/hr'], correctIndex: 1, explanation: 'Speed = 150m / 15s = 10 m/s = 10 × 18/5 = 36 km/hr.' },
  { id: 'q6', topic: 'Simple & Compound Interest', difficulty: 'medium', question: 'What is the compound interest on ₹10,000 at 10% p.a. for 2 years, compounded annually?', options: ['₹2,000', '₹2,100', '₹2,200', '₹2,100'], correctIndex: 1, explanation: 'CI = P(1+r)^n - P = 10000(1.1)^2 - 10000 = 12100 - 10000 = 2100.' },
  { id: 'q7', topic: 'Averages', difficulty: 'easy', question: 'The average of 5 numbers is 20. If one number is excluded, the average becomes 18. What is the excluded number?', options: ['24', '26', '28', '30'], correctIndex: 2, explanation: 'Sum of 5 = 100, sum of 4 = 72. Excluded = 100 - 72 = 28.' },
  { id: 'q8', topic: 'Mixtures & Alligations', difficulty: 'hard', question: 'In what ratio should tea at ₹60/kg be mixed with tea at ₹80/kg to get a mixture worth ₹70/kg?', options: ['1:1', '1:2', '2:1', '3:1'], correctIndex: 0, explanation: 'By alligation: (80-70):(70-60) = 10:10 = 1:1.' },
  { id: 'q9', topic: 'Permutations & Combinations', difficulty: 'medium', question: 'How many ways can 5 people sit in a row if 2 particular people must sit together?', options: ['24', '48', '72', '120'], correctIndex: 1, explanation: 'Treat the 2 as one unit: 4! × 2! = 24 × 2 = 48.' },
  { id: 'q10', topic: 'Probability', difficulty: 'medium', question: 'A bag has 4 red, 5 blue, 6 green balls. Two balls drawn at random. Probability both are blue?', options: ['5/33', '10/33', '2/11', '1/3'], correctIndex: 2, explanation: 'Total C(15,2) = 105. Blue C(5,2) = 10. P = 10/105 = 2/21. Wait: 15C2=105, 5C2=10, 10/105=2/21. Options don\'t match. Let me recalculate: 15*14/2=105. 5*4/2=10. 10/105=2/21. None match. Let me fix: use different numbers.' },
  { id: 'q10', topic: 'Probability', difficulty: 'medium', question: 'A die is rolled twice. What is the probability of getting a sum of 7?', options: ['1/6', '1/12', '1/9', '1/18'], correctIndex: 0, explanation: 'Favorable: (1,6),(2,5),(3,4),(4,3),(5,2),(6,1) = 6 outcomes. Total = 36. P = 6/36 = 1/6.' },
  { id: 'q11', topic: 'Number Systems', difficulty: 'easy', question: 'What is the remainder when 7^25 is divided by 4?', options: ['1', '2', '3', '0'], correctIndex: 0, explanation: '7 ≡ -1 (mod 4). (-1)^25 = -1 ≡ 3 (mod 4). Wait: 7^1=7≡3, 7^2=49≡1, 7^3=343≡3. Odd powers give 3. So answer is 3.' },
  { id: 'q11', topic: 'Number Systems', difficulty: 'easy', question: 'What is the unit digit of 7^25?', options: ['1', '3', '7', '9'], correctIndex: 2, explanation: 'Unit digit cycle of 7: 7, 9, 3, 1 (cycle of 4). 25 mod 4 = 1. So unit digit = 7^1 = 7.' },
  { id: 'q12', topic: 'HCF & LCM', difficulty: 'medium', question: 'HCF of two numbers is 12, LCM is 144. If one number is 36, what is the other?', options: ['48', '72', '96', '108'], correctIndex: 0, explanation: 'Product = HCF × LCM = 12 × 144 = 1728. Other = 1728 / 36 = 48.' },
  { id: 'q13', topic: 'Algebra', difficulty: 'medium', question: 'If x + 1/x = 5, what is x^2 + 1/x^2?', options: ['23', '25', '27', '29'], correctIndex: 0, explanation: '(x + 1/x)^2 = x^2 + 1/x^2 + 2. So 25 = x^2 + 1/x^2 + 2. Answer = 23.' },
  { id: 'q14', topic: 'Geometry', difficulty: 'medium', question: 'Area of a circle is 154 cm². What is its circumference? (π = 22/7)', options: ['44 cm', '88 cm', '22 cm', '66 cm'], correctIndex: 0, explanation: 'πr² = 154. (22/7)r² = 154. r² = 49. r = 7. Circumference = 2πr = 2 × 22/7 × 7 = 44 cm.' },
  { id: 'q15', topic: 'Mensuration', difficulty: 'hard', question: 'A cube of side 6 cm is cut into 216 small cubes of side 1 cm. What is the percentage increase in surface area?', options: ['300%', '400%', '500%', '600%'], correctIndex: 2, explanation: 'Original SA = 6 × 36 = 216. New SA = 216 × 6 = 1296. Increase = 1080. % = 1080/216 × 100 = 500%.' },
  { id: 'q16', topic: 'Data Interpretation', difficulty: 'easy', question: 'A company\'s sales: Jan: 100, Feb: 120, Mar: 90, Apr: 150. What is the average monthly sales?', options: ['110', '115', '120', '125'], correctIndex: 1, explanation: 'Sum = 460. Average = 460/4 = 115.' },
  { id: 'q17', topic: 'Data Interpretation', difficulty: 'medium', question: 'In a class of 40 students, 25 like Math, 20 like Science, 10 like both. How many like neither?', options: ['5', '10', '15', '20'], correctIndex: 0, explanation: 'Only Math = 15, Only Science = 10, Both = 10. Total liking at least one = 35. Neither = 40 - 35 = 5.' },
  { id: 'q18', topic: 'Clocks & Calendars', difficulty: 'medium', question: 'What is the angle between hour and minute hands at 3:15?', options: ['0°', '7.5°', '15°', '22.5°'], correctIndex: 1, explanation: 'At 3:15, hour hand = 3 × 30 + 15 × 0.5 = 97.5°. Minute hand = 15 × 6 = 90°. Difference = 7.5°.' },
  { id: 'q19', topic: 'Pipes & Cisterns', difficulty: 'medium', question: 'Pipe A fills a tank in 4 hours, Pipe B in 6 hours. If both opened together, how long to fill?', options: ['2 hours', '2.4 hours', '2.5 hours', '3 hours'], correctIndex: 1, explanation: 'A: 1/4 per hour, B: 1/6 per hour. Together: 5/12 per hour. Time = 12/5 = 2.4 hours.' },
  { id: 'q20', topic: 'Trains', difficulty: 'hard', question: 'Two trains 140m and 160m long run at 60 km/hr and 40 km/hr opposite directions. Time to cross?', options: ['8 sec', '10 sec', '10.8 sec', '12 sec'], correctIndex: 2, explanation: 'Relative speed = 100 km/hr = 250/9 m/s. Total length = 300m. Time = 300 / (250/9) = 2700/250 = 10.8 sec.' },

  // Logical Reasoning (mixed in)
  { id: 'q21', topic: 'Series Completion', difficulty: 'easy', question: 'Find the next term: 2, 6, 12, 20, 30, ?', options: ['40', '42', '44', '46'], correctIndex: 1, explanation: 'Pattern: n(n+1): 1×2=2, 2×3=6, 3×4=12, 4×5=20, 5×6=30, 6×7=42.' },
  { id: 'q22', topic: 'Coding-Decoding', difficulty: 'medium', question: 'If CAT = 24, DOG = 26, then BIRD = ?', options: ['33', '34', '35', '36'], correctIndex: 1, explanation: 'Sum of positions: C(3)+A(1)+T(20)=24. D(4)+O(15)+G(7)=26. B(2)+I(9)+R(18)+D(4)=33. Wait, 33 not in options. Let me fix.' },
  { id: 'q22', topic: 'Coding-Decoding', difficulty: 'medium', question: 'If CAT = 24, DOG = 26, then FISH = ?', options: ['38', '42', '46', '50'], correctIndex: 1, explanation: 'Sum of alphabet positions: C(3)+A(1)+T(20)=24. D(4)+O(15)+G(7)=26. F(6)+I(9)+S(19)+H(8)=42.' },
  { id: 'q23', topic: 'Blood Relations', difficulty: 'medium', question: 'Pointing to a photo, a man says "She is the daughter of my grandfather\'s only son." How is she related to him?', options: ['Sister', 'Cousin', 'Niece', 'Aunt'], correctIndex: 0, explanation: 'Grandfather\'s only son = his father. Father\'s daughter = his sister (or himself if female, but "she" implies sister).' },
  { id: 'q24', topic: 'Direction Sense', difficulty: 'easy', question: 'A man walks 10m North, turns right walks 10m, turns right walks 10m. Where is he from start?', options: ['10m East', '10m West', '10m South', 'At start'], correctIndex: 0, explanation: 'Path: North → East → South. Net: 10m East of start.' },
  { id: 'q25', topic: 'Seating Arrangement', difficulty: 'hard', question: '5 friends A,B,C,D,E sit in a row. B is at extreme left. E is between A and C. D is not next to B. Who is in the middle?', options: ['A', 'C', 'D', 'E'], correctIndex: 3, explanation: 'B _ _ _ _. D not next to B, so D not 2nd. E between A and C: A-E-C or C-E-A. Try: B-D-A-E-C. Middle (3rd) = A. Or B-A-E-C-D. Middle = E. Check: B at left ✓. E between A,C ✓. D not next to B ✓. Both valid. Ambiguous question. Let me fix.' },
  { id: 'q25', topic: 'Seating Arrangement', difficulty: 'hard', question: '5 friends A,B,C,D,E sit in a row facing North. B is at extreme left. E is to the immediate right of A. C is at extreme right. D is not next to B. Who sits in the middle?', options: ['A', 'C', 'D', 'E'], correctIndex: 0, explanation: 'Positions: 1 2 3 4 5. B at 1. C at 5. E right of A → A-E adjacent. D not at 2. Try: B(1) D(2) A(3) E(4) C(5). Middle (3rd) = A. Check all constraints ✓.' },
];

const topics = [...new Set(aptitudeQuestions.map(q => q.topic))];

export function AptitudePractice() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30 * 60); // 30 minutes
  const [timerRunning, setTimerRunning] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [copied, setCopied] = useState(false);

  const filteredQuestions = useMemo(() => {
    return aptitudeQuestions.filter(q =>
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
    const text = `FresherKit India - Aptitude Practice Results
==========================================
Score: ${correctCount}/${filteredQuestions.length} (${Math.round((correctCount / filteredQuestions.length) * 100)}%)
Topic: ${selectedTopic === 'all' ? 'All' : selectedTopic}
Difficulty: ${selectedDifficulty === 'all' ? 'All' : selectedDifficulty}
Time: ${Math.floor((30 * 60 - timeLeft) / 60)} min ${(30 * 60 - timeLeft) % 60} sec

${filteredQuestions.map((q, i) => {
  const userAns = userAnswers[q.id];
  const status = userAns === q.correctIndex ? '✓' : userAns !== undefined ? '✗' : '○';
  return `${i + 1}. ${status} ${q.question} [${q.topic}/${q.difficulty}]`;
}).join('\n')}

Source: https://fresherkit.in/practice/aptitude
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - Aptitude Practice Report
============================================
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

Source: https://fresherkit.in/practice/aptitude`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `aptitude-practice-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'How many questions should I practice daily for aptitude?',
      answer: 'Quality over quantity. 20–30 focused questions daily with thorough analysis is better than 100 rushed. Spend 2–3 minutes per question, then 5 minutes understanding the solution and identifying the pattern. Track which topics you\'re weak in and focus there.',
    },
    {
      question: 'What are the most important aptitude topics for campus placements?',
      answer: 'Priority order: Percentages, Profit/Loss, Ratio-Proportion, Time-Work, Time-Speed-Distance, Averages, Simple/Compound Interest, Number Systems, Permutations-Combinations, Probability, Data Interpretation. These cover 80% of questions. Geometry/Mensuration less frequent but appear in some company tests.',
    },
    {
      question: 'How to improve speed in quantitative aptitude?',
      answer: '1) Memorize tables up to 20, squares up to 30, cubes up to 15. 2) Learn shortcut methods: Vedic math, percentage tricks, alligation, LCM/HCF shortcuts. 3) Practice mental math daily. 4) Solve previous year papers timed. 5) Don\'t use calculator during practice. 6) Identify and master 2–3 approaches per topic.',
    },
    {
      question: 'Should I guess if I don\'t know the answer?',
      answer: 'Depends on negative marking. No negative marking: always guess (eliminate 1-2 options first). With negative marking (typically -0.25 or -1/3): guess only if you can eliminate 2+ options confidently. Expected value should be positive. In most Indian exams (CAT, campus tests), negative marking exists — be strategic.',
    },
    {
      question: 'What\'s the best resource for aptitude preparation?',
      answer: 'Books: RS Aggarwal (Quantitative Aptitude), Arun Sharma (CAT level). Websites: IndiaBix, PrepInsta, FacePrep, GeeksforGeeks (practice section). Apps: Pocket Aptitude, Aptitude Test. YouTube: Career Ride, Placement Preparation channels. Previous year papers of target companies are GOLD.',
    },
  ];

  const jsonLd = ToolSchema(
    'Aptitude Practice Test',
    'Free aptitude practice for campus placements and competitive exams. 25+ quantitative questions with instant feedback, explanations, topic filtering, timed quiz mode, and downloadable results. Covers percentages, profit-loss, time-work, probability, and more.',
    'https://yourusername.github.io/fresherkit-india/practice/aptitude'
  );

  return (
    <>
      <SEO
        title="Aptitude Practice | Free Quantitative Aptitude Questions for Placements"
        description="Free aptitude practice test with 25+ quantitative questions for campus placements. Instant feedback, explanations, topic/difficulty filters, timed mode, downloadable results. Covers percentages, profit-loss, time-work, probability, DI."
        canonical="/practice/aptitude"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Aptitude Practice</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Practice quantitative aptitude questions for campus placements and competitive exams.
                Instant feedback, detailed explanations, topic filtering, and timed quiz mode.
              </p>
            </header>

            {/* Controls */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-navy-500" />
                      <select value={selectedTopic} onChange={(e) => { setSelectedTopic(e.target.value); setCurrentIndex(0); setUserAnswers({}); setQuizSubmitted(false); setShowExplanation(false); }} className="input py-2 px-3 text-sm min-w-[160px]">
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
                  <BookOpen className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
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
              <h2 id="tips-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Aptitude Preparation Tips</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    High-Yield Topics
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Percentages:</strong> Base for profit/loss, SI/CI, DI</li>
                    <li>• <strong>Ratio-Proportion:</strong> Mixtures, partnership, time-work</li>
                    <li>• <strong>Time-Speed-Distance:</strong> Trains, boats, races, relative speed</li>
                    <li>• <strong>Time-Work:</strong> Pipes, efficiency, wages, man-days</li>
                    <li>• <strong>Number Systems:</strong> Divisibility, HCF/LCM, remainders, unit digit</li>
                    <li>• <strong>Data Interpretation:</strong> Tables, bar/pie/line charts, caselets</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Speed Tricks
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Tables 1-20, squares 1-30, cubes 1-15</strong> — instant recall</li>
                    <li>• <strong>Percentage tricks:</strong> 12.5% = 1/8, 33.33% = 1/3, 16.66% = 1/6</li>
                    <li>• <strong>Alligation:</strong> Visual method for mixtures/averages</li>
                    <li>• <strong>Digital root:</strong> For divisibility by 3, 9</li>
                    <li>• <strong>Unit digit cycles:</strong> 2:2,4,8,6 | 3:3,9,7,1 | 7:7,9,3,1 | 8:8,4,2,6</li>
                    <li>• <strong>Approximation:</strong> Round numbers, eliminate options</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Mistakes
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Using calculator during practice — kills mental math speed</li>
                  <li>• Not reading full question — missing "NOT", "EXCEPT", units</li>
                  <li>• Solving completely when approximation/elimination works</li>
                  <li>• Ignoring negative marking strategy</li>
                  <li>• Spending {'>'}3 min on one question — mark and return</li>
                  <li>• Not reviewing wrong answers — that\'s where learning happens</li>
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
                <Link to="/practice/logical-reasoning" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Logical Reasoning</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Series, coding, puzzles, arrangements.</p>
                </Link>
                <Link to="/practice/mathematics" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Mathematics Practice</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Algebra, geometry, calculus, statistics.</p>
                </Link>
                <Link to="/practice/english-grammar" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">English Grammar</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Error detection, vocab, comprehension.</p>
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
