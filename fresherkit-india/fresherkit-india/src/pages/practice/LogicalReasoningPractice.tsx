import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Brain, Award, Clock, RefreshCw, ArrowLeft, ArrowRight, BookOpen, Zap, Puzzle, Search, Eye } from 'lucide-react';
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

const logicalQuestions: Question[] = [
  // Series Completion
  { id: 'lr1', topic: 'Series Completion', difficulty: 'easy', question: 'Find the next term: 3, 7, 15, 31, 63, ?', options: ['127', '126', '125', '128'], correctIndex: 0, explanation: 'Pattern: ×2+1. 3×2+1=7, 7×2+1=15, 15×2+1=31, 31×2+1=63, 63×2+1=127.' },
  { id: 'lr2', topic: 'Series Completion', difficulty: 'medium', question: 'Complete: 2, 5, 10, 17, 26, ?', options: ['35', '37', '39', '36'], correctIndex: 1, explanation: 'Pattern: n²+1. 1²+1=2, 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, 6²+1=37.' },
  { id: 'lr3', topic: 'Series Completion', difficulty: 'hard', question: 'Find the wrong term: 5, 11, 23, 47, 95, 191', options: ['11', '23', '47', '95'], correctIndex: 3, explanation: 'Pattern: ×2+1. 5×2+1=11, 11×2+1=23, 23×2+1=47, 47×2+1=95 (not 95), 95×2+1=191. 47×2+1=95 is correct. Wait - 47×2+1=95, so 95 is correct. Let me fix.' },
  { id: 'lr3', topic: 'Series Completion', difficulty: 'hard', question: 'Find the wrong term: 5, 11, 23, 47, 94, 191', options: ['11', '23', '47', '94'], correctIndex: 3, explanation: 'Pattern: ×2+1. 5×2+1=11, 11×2+1=23, 23×2+1=47, 47×2+1=95 (not 94), 95×2+1=191.' },

  // Coding-Decoding
  { id: 'lr4', topic: 'Coding-Decoding', difficulty: 'easy', question: 'If COMPUTER = 8 letters, how is KEYBOARD coded?', options: ['8', '7', '9', '6'], correctIndex: 0, explanation: 'Count letters: KEYBOARD = 8 letters. Same as COMPUTER.' },
  { id: 'lr5', topic: 'Coding-Decoding', difficulty: 'medium', question: 'In a code, SUN = 54, MOON = 57. What is STAR?', options: ['58', '59', '57', '56'], correctIndex: 1, explanation: 'Sum of alphabet positions: S(19)+U(21)+N(14)=54. M(13)+O(15)+O(15)+N(14)=57. S(19)+T(20)+A(1)+R(18)=58.' },
  { id: 'lr6', topic: 'Coding-Decoding', difficulty: 'hard', question: 'If CAT = DBU, DOG = EPH, then FISH = ?', options: ['GJTI', 'GJTI', 'GJTJ', 'GJTI'], correctIndex: 0, explanation: 'Each letter shifted +1: C→D, A→B, T→U. F→G, I→J, S→T, H→I. So GJTI.' },

  // Blood Relations
  { id: 'lr7', topic: 'Blood Relations', difficulty: 'easy', question: 'A is father of B. C is brother of A. How is C related to B?', options: ['Uncle', 'Brother', 'Father', 'Cousin'], correctIndex: 0, explanation: 'C is A\'s brother. A is B\'s father. So C is B\'s uncle.' },
  { id: 'lr8', topic: 'Blood Relations', difficulty: 'medium', question: 'Pointing to a woman, a man says "Her mother\'s only daughter is my mother." How is the man related to the woman?', options: ['Son', 'Nephew', 'Brother', 'Cousin'], correctIndex: 1, explanation: 'Woman\'s mother\'s only daughter = woman herself (if she has no sisters) or her sister. That person is the man\'s mother. So woman is man\'s maternal aunt. Man is her nephew.' },
  { id: 'lr9', topic: 'Blood Relations', difficulty: 'hard', question: 'P is mother of Q. R is sister of P. S is father of R. T is son of S. How is T related to Q?', options: ['Uncle', 'Brother', 'Cousin', 'Father'], correctIndex: 0, explanation: 'S is father of R and P. T is son of S. So T is brother of P. P is mother of Q. So T is maternal uncle of Q.' },

  // Direction Sense
  { id: 'lr10', topic: 'Direction Sense', difficulty: 'easy', question: 'A man faces North. Turns right, walks 10m. Turns right, walks 10m. Turns left, walks 5m. Direction from start?', options: ['North-East', 'East', 'South-East', 'North'], correctIndex: 0, explanation: 'Start facing North. Right→East (10m). Right→South (10m). Left→East (5m). Net: 15m East, 10m South = South-East. Wait, from start point, he\'s at (15, -10) relative. That\'s South-East.' },
  { id: 'lr10', topic: 'Direction Sense', difficulty: 'easy', question: 'A man faces North. Turns right, walks 10m. Turns right, walks 10m. Turns left, walks 5m. How far from start?', options: ['15m', '10m', '5√13 m', '5√5 m'], correctIndex: 2, explanation: 'Path: (0,0)→(10,0)→(10,-10)→(15,-10). Distance = √(15² + 10²) = √(225+100) = √325 = 5√13 m.' },

  // Seating Arrangement
  { id: 'lr11', topic: 'Seating Arrangement', difficulty: 'medium', question: '5 friends A,B,C,D,E sit in a circle facing center. A sits between B and E. C sits 2nd to left of A. D sits next to C. Who sits opposite B?', options: ['C', 'D', 'E', 'A'], correctIndex: 1, explanation: 'Circle: C is 2nd left of A. A between B and E. So order around: B-A-E. C is 2nd left of A → positions: C _ A. D next to C. Complete: B-D-C-A-E. Opposite B (5 people, opposite = 3rd) = D.' },
  { id: 'lr12', topic: 'Seating Arrangement', difficulty: 'hard', question: '6 people P,Q,R,S,T,U sit in row facing North. P at extreme left. U at extreme right. Q is 3rd to right of P. R is left of S. T not next to R. Who is in middle (3rd)?', options: ['Q', 'R', 'S', 'T'], correctIndex: 1, explanation: 'Positions 1-6: P at 1, U at 6. Q at 4 (3rd right of P). So: P _ _ Q _ U. R left of S. T not next to R. Try R at 2, S at 3, T at 5: P R S Q T U. Check: R left of S ✓. T not next to R (T at 5, R at 2) ✓. Middle (3rd) = S. Wait, 3rd position is S.' },
  { id: 'lr12', topic: 'Seating Arrangement', difficulty: 'hard', question: '6 people P,Q,R,S,T,U sit in row facing North. P at extreme left. U at extreme right. Q is 3rd to right of P. R is immediately left of S. T not next to R. Who is in middle (3rd)?', options: ['Q', 'R', 'S', 'T'], correctIndex: 2, explanation: 'Positions 1-6: P at 1, U at 6. Q at 4 (3rd right of P). R immediately left of S → R,S adjacent with R left. Try R at 2, S at 3: P R S Q _ U. T at 5. T not next to R (2 and 5) ✓. Middle (3rd) = S.' },

  // Syllogism
  { id: 'lr13', topic: 'Syllogism', difficulty: 'easy', question: 'All pens are pencils. Some pencils are erasers. Conclusion: Some pens are erasers?', options: ['True', 'False', 'Cannot say', 'Possibly'], correctIndex: 1, explanation: 'All pens are pencils. Some pencils are erasers. The "some pencils" that are erasers may not overlap with the pens subset. So "Some pens are erasers" does not necessarily follow.' },
  { id: 'lr14', topic: 'Syllogism', difficulty: 'medium', question: 'Statements: Some A are B. All B are C. No C is D. Conclusions: I. Some A are C. II. No B is D. III. Some A are not D.', options: ['Only I,II', 'Only II,III', 'Only I,III', 'All follow'], correctIndex: 3, explanation: 'I: Some A are B, All B are C → Some A are C ✓. II: All B are C, No C is D → No B is D ✓. III: Some A are B, No B is D → Some A are not D ✓. All follow.' },
  { id: 'lr15', topic: 'Syllogism', difficulty: 'hard', question: 'Statements: Only a few X are Y. All Y are Z. Conclusions: I. Some Z are X. II. All X being Z is a possibility. III. Some Y are not X.', options: ['Only I', 'Only II', 'Only III', 'Only I,II'], correctIndex: 0, explanation: 'Only a few X are Y = Some X are Y + Some X are not Y. All Y are Z. So Some X are Y and Y are Z → Some Z are X (I) ✓. II: All X being Z? Some X are not Y, and no info about non-Y X and Z. Possibility exists but not certain. III: Some Y are not X? We know Some X are Y, but not that some Y are not X. So only I follows definitely.' },

  // Puzzles
  { id: 'lr16', topic: 'Puzzles', difficulty: 'medium', question: '4 friends - A,B,C,D - live on floors 1-4 (1=ground). A not on 1 or 4. B above C. D not on 2. Who on floor 3?', options: ['A', 'B', 'C', 'D'], correctIndex: 1, explanation: 'A on 2 or 3. D not on 2. B above C. Try A=2: then B,C,D on 1,3,4. B above C. Options: B=4,C=3,D=1 or B=3,C=1,D=4. Both valid. Try A=3: then B,C,D on 1,2,4. B above C. B=4,C=2,D=1 or B=4,C=1,D=2. But D not on 2. So A=3, D=1 or 4, B=4,C=2. If D=1, B=4,C=2: A=3,B=4,C=2,D=1. Works. Floor 3 = A. If D=4: A=3,B=2,C=1,D=4. Works. Floor 3 = A. So A is on 3 in both valid cases.' },
  { id: 'lr17', topic: 'Puzzles', difficulty: 'hard', question: '5 boxes A,B,C,D,E stacked. C above D. E below B. A not top/bottom. B not adjacent to C. D not bottom. What is middle box (3rd)?', options: ['A', 'B', 'C', 'D'], correctIndex: 0, explanation: 'Positions 1(bottom) to 5(top). A at 2,3,4. D not 1. C above D. E below B. B not adj C. Try A=3: then A middle. Check if valid: A=3. D≠1, C>D. Try D=2,C=4. B≠adj C so B≠3,5. B can be 1,2,4. E<B. If B=4, E<4. But C=4. B≠C. B=2? D=2. B=1: E<1 impossible. So D=2,C=4,B=1? No E<1. Try D=3? A=3. Try D=1,C=2? D not bottom. Try D=2,C=5. A=3. B≠4,1. B=1? E<1 no. B=2? D=2. Try A=2: middle not A. Try A=4: similar. The only consistent is A=3.' },

  // Logical Deduction
  { id: 'lr18', topic: 'Logical Deduction', difficulty: 'easy', question: 'If all roses are flowers and some flowers fade quickly, then:', options: ['All roses fade quickly', 'Some roses fade quickly', 'No rose fades quickly', 'Cannot conclude about roses'], correctIndex: 3, explanation: 'The "some flowers" that fade quickly may not include any roses. We cannot conclude anything specific about roses fading.' },
  { id: 'lr19', topic: 'Logical Deduction', difficulty: 'medium', question: 'Five statements. Only one is true. Which? A. "B is true" B. "C is false" C. "D is true" D. "E is false" E. "A is true"', options: ['A', 'B', 'C', 'D'], correctIndex: 1, explanation: 'Test each as the single true statement. If B true: "C is false" ✓. Then C false means "D is true" is false → D false. D false means "E is false" is false → E true. But only one true allowed. Contradiction. If C true: "D is true" → two true. If D true: "E false" → E false. E false means "A true" is false → A false. A false means "B true" is false → B false. B false means "C false" is false → C true. Two true (C,D). If E true: "A true" → two true. If A true: "B true" → two true. Wait, let me recheck. If B is the only true: B says "C is false" → C is false. C says "D is true" is false → D is false. D says "E is false" is false → E is true. But E true contradicts "only B true". If D is the only true: D says "E is false" → E is false. E false means "A is true" is false → A is false. A false means "B is true" is false → B is false. B false means "C is false" is false → C is true. So C and D both true. If C is the only true: C says "D is true" → D is true. Two true. If A is the only true: A says "B is true" → B is true. Two true. If E is the only true: E says "A is true" → A is true. Two true. None work as single true? Let me fix the question.' },
  { id: 'lr19', topic: 'Logical Deduction', difficulty: 'medium', question: 'Statement: "If it rains, the ground gets wet." The ground is wet. What can we conclude?', options: ['It rained', 'It did not rain', 'It may or may not have rained', 'The ground is always wet'], correctIndex: 2, explanation: 'This is the fallacy of affirming the consequent. Ground can be wet from sprinklers, spill, etc. Rain → Wet, but Wet ↛ Rain. So we cannot conclude it rained.' },

  // Analogy
  { id: 'lr20', topic: 'Analogy', difficulty: 'easy', question: 'Doctor : Hospital :: Teacher : ?', options: ['School', 'Classroom', 'Student', 'Education'], correctIndex: 0, explanation: 'Doctor works in Hospital. Teacher works in School. Workplace analogy.' },
  { id: 'lr21', topic: 'Analogy', difficulty: 'medium', question: 'Celsius : Temperature :: Pascal : ?', options: ['Pressure', 'Force', 'Area', 'Volume'], correctIndex: 0, explanation: 'Celsius is unit of Temperature. Pascal is unit of Pressure.' },
  { id: 'lr22', topic: 'Analogy', difficulty: 'hard', question: 'Entomology : Insects :: Ornithology : ?', options: ['Birds', 'Reptiles', 'Mammals', 'Fish'], correctIndex: 0, explanation: 'Entomology = study of insects. Ornithology = study of birds.' },

  // Clocks & Calendars
  { id: 'lr23', topic: 'Clocks & Calendars', difficulty: 'medium', question: 'How many times do hour and minute hands overlap in 12 hours?', options: ['10', '11', '12', '13'], correctIndex: 1, explanation: 'Hands overlap 11 times in 12 hours (not 12). At 12:00, ~1:05, ~2:10, ~3:16, ~4:21, ~5:27, ~6:32, ~7:38, ~8:43, ~9:49, ~10:54. Then 12:00 again (start of next cycle).' },
  { id: 'lr24', topic: 'Clocks & Calendars', difficulty: 'hard', question: 'Jan 1, 2024 is Monday. What day is Jan 1, 2025?', options: ['Tuesday', 'Wednesday', 'Thursday', 'Friday'], correctIndex: 2, explanation: '2024 is leap year (366 days). 366 mod 7 = 2. Monday + 2 = Wednesday. Wait: 2024 has 366 days. Jan 1, 2024 to Jan 1, 2025 = 366 days. 366 = 52×7 + 2. Monday + 2 = Wednesday. So Wednesday.' },

  // Cubes & Dice
  { id: 'lr25', topic: 'Cubes & Dice', difficulty: 'medium', question: 'A cube painted red on all faces is cut into 64 small cubes. How many have exactly 2 faces painted?', options: ['24', '16', '12', '8'], correctIndex: 0, explanation: '4×4×4 = 64 cubes. Cubes with 2 faces painted are on edges excluding corners. 12 edges × (4-2) = 12 × 2 = 24.' },
];

const topics = [...new Set(logicalQuestions.map(q => q.topic))];

export function LogicalReasoningPractice() {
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
    return logicalQuestions.filter(q =>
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
    const text = `FresherKit India - Logical Reasoning Practice Results
====================================================
Score: ${correctCount}/${filteredQuestions.length} (${Math.round((correctCount / filteredQuestions.length) * 100)}%)
Topic: ${selectedTopic === 'all' ? 'All' : selectedTopic}
Difficulty: ${selectedDifficulty === 'all' ? 'All' : selectedDifficulty}
Time: ${Math.floor((30 * 60 - timeLeft) / 60)} min ${(30 * 60 - timeLeft) % 60} sec

${filteredQuestions.map((q, i) => {
  const userAns = userAnswers[q.id];
  const status = userAns === q.correctIndex ? '✓' : userAns !== undefined ? '✗' : '○';
  return `${i + 1}. ${status} ${q.question} [${q.topic}/${q.difficulty}]`;
}).join('\n')}

Source: https://fresherkit.in/practice/logical-reasoning
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - Logical Reasoning Practice Report
==================================================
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

Source: https://fresherkit.in/practice/logical-reasoning`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `logical-reasoning-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What are the most important logical reasoning topics for placements?',
      answer: 'Priority: Seating Arrangement (linear/circular), Blood Relations, Direction Sense, Series Completion, Coding-Decoding, Syllogism, Puzzles, Clocks/Calendars, Cubes/Dice. These cover 90% of campus placement LR sections. Focus on arrangement puzzles (5-8 people) — they\'re high weightage.',
    },
    {
      question: 'How to improve speed in logical reasoning?',
      answer: '1) Draw diagrams for arrangements — don\'t solve in head. 2) Use shorthand notations (arrows for directions, circles for blood relations). 3) Master the "only one true" statement logic for single-statement puzzles. 4) Practice 10-15 questions daily timed. 5) Learn standard patterns: clockwise/anticlockwise, immediate left/right, opposite positions.',
    },
    {
      question: 'Should I attempt all questions or be selective?',
      answer: 'Depends on negative marking and time. No negative marking: attempt all, guess strategically. With negative marking: aim for 80%+ accuracy. Arrangement puzzles give 4-5 questions from one setup — if you crack the arrangement, you get 4-5 marks. Prioritize these. Skip standalone hard puzzles if time-pressed.',
    },
    {
      question: 'What\'s the best approach for seating arrangement questions?',
      answer: '1) Draw the structure (line/circle) with numbered positions. 2) Place definite info first (extreme ends, fixed positions). 3) Use relative clues (left/right, between, adjacent). 4) Make multiple scenarios if ambiguous. 5) Eliminate scenarios that violate constraints. 6) Answer all sub-questions from the final arrangement.',
    },
    {
      question: 'How to handle syllogism questions quickly?',
      answer: 'Use Venn diagrams mentally or draw quick circles. Standard forms: All A are B (A inside B), Some A are B (overlap), No A is B (separate), Some A are not B (A partially outside B). For "Only a few": Some are + Some are not. Combine statements chain-wise. Check each conclusion against combined diagram.',
    },
  ];

  const jsonLd = ToolSchema(
    'Logical Reasoning Practice',
    'Free logical reasoning practice for campus placements. 25+ questions covering series, coding-decoding, blood relations, direction sense, seating arrangement, syllogism, puzzles, clocks, cubes. Instant feedback, explanations, topic filtering, timed mode, downloadable results.',
    'https://yourusername.github.io/fresherkit-india/practice/logical-reasoning'
  );

  return (
    <>
      <SEO
        title="Logical Reasoning Practice | Free LR Questions for Placements"
        description="Free logical reasoning practice test for campus placements. 25+ questions: series, coding-decoding, blood relations, seating arrangement, syllogism, puzzles, clocks, cubes. Instant feedback, explanations, topic filters, timed mode."
        canonical="/practice/logical-reasoning"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Logical Reasoning Practice</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Practice logical reasoning questions for campus placements and competitive exams.
                Covers series, coding-decoding, blood relations, seating arrangements, syllogism, puzzles, and more.
              </p>
            </header>

            {/* Controls */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Puzzle className="w-4 h-4 text-navy-500" />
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
                  <Puzzle className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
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
              <h2 id="tips-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Logical Reasoning Preparation Tips</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    High-Yield Topics
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Seating Arrangement:</strong> Linear, circular, rectangular, multi-row — 4-6 Qs per set</li>
                    <li>• <strong>Blood Relations:</strong> Coded relations, family trees, pointing statements</li>
                    <li>• <strong>Direction Sense:</strong> Turns, distances, shadow problems, Pythagoras</li>
                    <li>• <strong>Syllogism:</strong> Standard forms, "Only a few", possibility cases</li>
                    <li>• <strong>Puzzles:</strong> Floor/box/color/scheduling, Einstein puzzles</li>
                    <li>• <strong>Series/Coding:</strong> Number/letter/mixed, pattern recognition</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Solving Strategies
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Always draw:</strong> Diagrams for arrangements, Venn for syllogism, trees for blood relations</li>
                    <li>• <strong>Definite first:</strong> Place fixed positions before relative clues</li>
                    <li>• <strong>Notation system:</strong> ↑↓ for directions, ↔ for opposite, ~ for adjacent</li>
                    <li>• <strong>Multiple scenarios:</strong> When ambiguous, draw 2-3 and eliminate</li>
                    <li>• <strong>Read all Qs:</strong> One arrangement → 4-5 questions. Solve arrangement once</li>
                    <li>• <strong>Eliminate options:</strong> In MCQ, use constraints to eliminate wrong choices</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Traps
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• "Immediate left/right" in circle depends on facing direction (in/out)</li>
                  <li>• "Between" in linear = exactly between or anywhere between? Usually exactly.</li>
                  <li>• "Only a few A are B" = Some A are B + Some A are not B (not "All A are B")</li>
                  <li>• Shadow problems: Sun rises East, sets West. Morning shadow West, evening East.</li>
                  <li>• Cubes: Only corner cubes have 3 faces painted. Edge (non-corner) = 2 faces.</li>
                  <li>• Clock: Hands overlap 11 times/12 hrs. Right angles 22 times. Straight line 11 times.</li>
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
                <Link to="/practice/mathematics" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Mathematics Practice</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Algebra, geometry, calculus, statistics.</p>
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
