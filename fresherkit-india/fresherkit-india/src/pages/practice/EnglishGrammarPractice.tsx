import { useState, useMemo, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Brain, Award, Clock, RefreshCw, ArrowLeft, ArrowRight, BookOpen, Zap, Type, SpellCheck, Languages } from 'lucide-react';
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

const grammarQuestions: Question[] = [
  // Subject-Verb Agreement
  { id: 'eg1', topic: 'Subject-Verb Agreement', difficulty: 'easy', question: 'Choose the correct sentence:', options: ['The list of items are on the table.', 'The list of items is on the table.', 'The list of items were on the table.', 'The list of items have been on the table.'], correctIndex: 1, explanation: 'Subject is "list" (singular), not "items". Singular subject takes singular verb "is".' },
  { id: 'eg2', topic: 'Subject-Verb Agreement', difficulty: 'medium', question: 'Neither the students nor the teacher ______ responsible.', options: ['is', 'are', 'were', 'have been'], correctIndex: 0, explanation: 'With "neither...nor", verb agrees with the nearer subject ("teacher" - singular).' },
  { id: 'eg3', topic: 'Subject-Verb Agreement', difficulty: 'hard', question: 'Each of the boys ______ given a prize.', options: ['were', 'was', 'are', 'have been'], correctIndex: 1, explanation: '"Each of" + plural noun takes singular verb. "Each" is the subject, singular.' },

  // Tenses
  { id: 'eg4', topic: 'Tenses', difficulty: 'easy', question: 'By the time I reached the station, the train ______.', options: ['left', 'had left', 'has left', 'leaves'], correctIndex: 1, explanation: 'Past perfect ("had left") for earlier of two past actions. Reaching station (past) happened after train leaving (past perfect).' },
  { id: 'eg5', topic: 'Tenses', difficulty: 'medium', question: 'I ______ this book since morning.', options: ['read', 'am reading', 'have been reading', 'had read'], correctIndex: 2, explanation: 'Present perfect continuous for action started in past and continuing. "Since morning" indicates duration.' },
  { id: 'eg6', topic: 'Tenses', difficulty: 'hard', question: 'If I ______ you, I would accept the offer.', options: ['am', 'was', 'were', 'had been'], correctIndex: 2, explanation: 'Second conditional: "If I were you" (subjunctive mood for hypothetical situations).' },

  // Articles
  { id: 'eg7', topic: 'Articles', difficulty: 'easy', question: '______ honest man is ______ asset to society.', options: ['A / a', 'An / an', 'The / the', 'An / a'], correctIndex: 1, explanation: '"Honest" starts with vowel sound /ɒ/ → "an". "Asset" starts with vowel sound /æ/ → "an".' },
  { id: 'eg8', topic: 'Articles', difficulty: 'medium', question: 'She wants to become ______ engineer.', options: ['a', 'an', 'the', 'no article'], correctIndex: 1, explanation: '"Engineer" starts with vowel sound /ɛ/ → "an".' },
  { id: 'eg9', topic: 'Articles', difficulty: 'hard', question: '______ Himalayas are ______ highest mountain range.', options: ['The / the', 'A / a', 'No article / the', 'The / a'], correctIndex: 0, explanation: 'Mountain ranges take "the" (the Himalayas). Superlative "highest" takes "the".' },

  // Prepositions
  { id: 'eg10', topic: 'Prepositions', difficulty: 'easy', question: 'She is good ______ mathematics.', options: ['in', 'at', 'on', 'for'], correctIndex: 1, explanation: '"Good at" is the correct collocation for skills/subjects.' },
  { id: 'eg11', topic: 'Prepositions', difficulty: 'medium', question: 'The meeting is scheduled ______ Monday ______ 10 AM.', options: ['on / at', 'in / on', 'at / in', 'for / at'], correctIndex: 0, explanation: 'Days → "on", specific time → "at". "On Monday at 10 AM".' },
  { id: 'eg12', topic: 'Prepositions', difficulty: 'hard', question: 'He insisted ______ going despite the rain.', options: ['on', 'for', 'to', 'in'], correctIndex: 0, explanation: '"Insist on" + gerund is the correct structure.' },

  // Active/Passive Voice
  { id: 'eg13', topic: 'Active-Passive Voice', difficulty: 'easy', question: 'Passive of "She writes a letter":', options: ['A letter is written by her.', 'A letter was written by her.', 'A letter has been written by her.', 'A letter is being written by her.'], correctIndex: 0, explanation: 'Simple present active → simple present passive: "writes" → "is written".' },
  { id: 'eg14', topic: 'Active-Passive Voice', difficulty: 'medium', question: 'Active of "The work will be completed by them":', options: ['They complete the work.', 'They will complete the work.', 'They completed the work.', 'They are completing the work.'], correctIndex: 1, explanation: 'Future passive "will be completed" → future active "will complete".' },
  { id: 'eg15', topic: 'Active-Passive Voice', difficulty: 'hard', question: 'Passive of "Who wrote this book?":', options: ['By whom was this book written?', 'By whom is this book written?', 'Who was this book written by?', 'This book was written by whom?'], correctIndex: 0, explanation: 'Question word "who" → "by whom" in passive. Past simple "wrote" → "was written".' },

  // Direct/Indirect Speech
  { id: 'eg16', topic: 'Direct-Indirect Speech', difficulty: 'easy', question: 'He said, "I am tired." → Indirect:', options: ['He said that he is tired.', 'He said that he was tired.', 'He said that I am tired.', 'He said that I was tired.'], correctIndex: 1, explanation: 'Present continuous "am" → past continuous "was". Pronoun "I" → "he".' },
  { id: 'eg17', topic: 'Direct-Indirect Speech', difficulty: 'medium', question: 'She said, "I will call you tomorrow." → Indirect (reporting next day):', options: ['She said she would call me the next day.', 'She said she will call me tomorrow.', 'She said she would call me tomorrow.', 'She said she will call me the next day.'], correctIndex: 0, explanation: '"Will" → "would", "tomorrow" → "the next day" (reporting next day).' },
  { id: 'eg18', topic: 'Direct-Indirect Speech', difficulty: 'hard', question: '"Please help me," he said to her. → Indirect:', options: ['He requested her to help him.', 'He asked her to help him.', 'He told her to help him.', 'He ordered her to help him.'], correctIndex: 0, explanation: '"Please" + imperative → "requested" + object + to-infinitive.' },

  // Error Detection
  { id: 'eg19', topic: 'Error Detection', difficulty: 'easy', question: 'Find the error: "Each of the students have submitted their assignment."', options: ['Each of the students', 'have submitted', 'their assignment', 'No error'], correctIndex: 1, explanation: '"Each of" takes singular verb → "has submitted". Also "their" should be "his/her" but singular "they" is now accepted.' },
  { id: 'eg20', topic: 'Error Detection', difficulty: 'medium', question: 'Find the error: "Despite of his hard work, he failed."', options: ['Despite of his', 'hard work', 'he failed', 'No error'], correctIndex: 0, explanation: '"Despite" never takes "of". Correct: "Despite his hard work" or "In spite of his hard work".' },
  { id: 'eg21', topic: 'Error Detection', difficulty: 'hard', question: 'Find the error: "Not only he is intelligent but also hardworking."', options: ['Not only he is', 'intelligent', 'but also hardworking', 'No error'], correctIndex: 0, explanation: '"Not only...but also" requires inversion: "Not only is he intelligent but also hardworking."' },

  // Vocabulary - Synonyms/Antonyms
  { id: 'eg22', topic: 'Vocabulary', difficulty: 'easy', question: 'Synonym of "EPHEMERAL":', options: ['Eternal', 'Temporary', 'Permanent', 'Lasting'], correctIndex: 1, explanation: 'Ephemeral = lasting for a very short time = Temporary.' },
  { id: 'eg23', topic: 'Vocabulary', difficulty: 'medium', question: 'Antonym of "OBDURATE":', options: ['Stubborn', 'Yielding', 'Adamant', 'Inflexible'], correctIndex: 1, explanation: 'Obdurate = stubborn, refusing to change. Antonym = Yielding (willing to compromise).' },
  { id: 'eg24', topic: 'Vocabulary', difficulty: 'hard', question: 'Choose the word closest in meaning to "PERSPICACITY":', options: ['Foolishness', 'Keenness of judgment', 'Transparency', 'Complexity'], correctIndex: 1, explanation: 'Perspicacity = keenness of mental perception, understanding, insight.' },

  // Idioms & Phrases
  { id: 'eg25', topic: 'Idioms & Phrases', difficulty: 'easy', question: '"Break the ice" means:', options: ['Break a glass', 'Start a conversation', 'Make a mistake', 'End a relationship'], correctIndex: 1, explanation: 'Break the ice = to initiate conversation in a social setting, relieve tension.' },
  { id: 'eg26', topic: 'Idioms & Phrases', difficulty: 'medium', question: '"Burn the midnight oil" means:', options: ['Waste oil', 'Work late into the night', 'Light a lamp', 'Sleep early'], correctIndex: 1, explanation: 'Burn the midnight oil = to work or study late into the night.' },
  { id: 'eg27', topic: 'Idioms & Phrases', difficulty: 'hard', question: '"A blessing in disguise" means:', options: ['A hidden curse', 'A good thing that seemed bad at first', 'A religious blessing', 'A disguised person'], correctIndex: 1, explanation: 'Blessing in disguise = something that seems bad initially but turns out to be beneficial.' },

  // Sentence Improvement
  { id: 'eg28', topic: 'Sentence Improvement', difficulty: 'medium', question: 'Improve: "He is more taller than his brother."', options: ['He is taller than his brother.', 'He is more tall than his brother.', 'He is the tallest than his brother.', 'No improvement'], correctIndex: 0, explanation: 'Comparative "taller" already includes "more". Double comparative "more taller" is incorrect.' },
  { id: 'eg29', topic: 'Sentence Improvement', difficulty: 'hard', question: 'Improve: "Scarcely had he arrived than it started raining."', options: ['Scarcely had he arrived when it started raining.', 'Scarcely he had arrived than it started raining.', 'Scarcely had he arrived then it started raining.', 'No improvement'], correctIndex: 0, explanation: '"Scarcely...when" is the correct correlative. "Scarcely...than" is wrong.' },

  // Para Jumbles
  { id: 'eg30', topic: 'Para Jumbles', difficulty: 'hard', question: 'Arrange in logical order:\nA. The company announced huge losses.\nB. Consequently, the stock price plummeted.\nC. Investors lost confidence.\nD. The CEO resigned.', options: ['A-B-C-D', 'A-C-B-D', 'A-C-D-B', 'A-D-C-B'], correctIndex: 0, explanation: 'Logical flow: Announcement (A) → Loss of confidence (C) → Stock falls (B) → CEO resigns (D).' },
];

const topics = [...new Set(grammarQuestions.map(q => q.topic))];

export function EnglishGrammarPractice() {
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
    return grammarQuestions.filter(q =>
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
    const text = `FresherKit India - English Grammar Practice Results
==================================================
Score: ${correctCount}/${filteredQuestions.length} (${Math.round((correctCount / filteredQuestions.length) * 100)}%)
Topic: ${selectedTopic === 'all' ? 'All' : selectedTopic}
Difficulty: ${selectedDifficulty === 'all' ? 'All' : selectedDifficulty}
Time: ${Math.floor((30 * 60 - timeLeft) / 60)} min ${(30 * 60 - timeLeft) % 60} sec

${filteredQuestions.map((q, i) => {
  const userAns = userAnswers[q.id];
  const status = userAns === q.correctIndex ? '✓' : userAns !== undefined ? '✗' : '○';
  return `${i + 1}. ${status} ${q.question} [${q.topic}/${q.difficulty}]`;
}).join('\n')}

Source: https://fresherkit.in/practice/english-grammar
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - English Grammar Practice Report
================================================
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

Source: https://fresherkit.in/practice/english-grammar`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `english-grammar-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'What are the most important grammar topics for placement tests?',
      answer: 'Priority: Subject-Verb Agreement, Tenses, Articles, Prepositions, Active/Passive Voice, Direct/Indirect Speech, Error Detection, Vocabulary (Synonyms/Antonyms/Idioms), Sentence Improvement, Para Jumbles. These 10 topics cover 95% of verbal ability sections in campus placements (TCS, Infosys, Cognizant, etc.).',
    },
    {
      question: 'How to improve English grammar for competitive exams?',
      answer: '1) Master the 8 parts of speech thoroughly. 2) Learn tense rules with timeline visualization. 3) Memorize 50+ common preposition collocations (good at, interested in, etc.). 4) Practice error detection daily (10 questions). 5) Read The Hindu editorial daily for vocabulary + sentence structures. 6) Solve previous year papers of target exams (CAT, SSC, Bank PO, company tests).',
    },
    {
      question: 'What\'s the best way to tackle error detection questions?',
      answer: 'Systematic approach: (1) Read entire sentence for meaning. (2) Check subject-verb agreement first. (3) Check tense consistency. (4) Check prepositions/collocations. (5) Check pronouns/antecedents. (6) Check parallelism. (7) Check word order. (8) Check articles. Don\'t just "spot" — verify each grammatical element.',
    },
    {
      question: 'How to build vocabulary effectively?',
      answer: '1) Root words + prefixes/suffixes (learn 10 roots = 100+ words). 2) Contextual learning: read editorials, note unknown words, lookup, use in sentences. 3) Spaced repetition: Anki/Quizlet. 4) Word groups: synonyms/antonyms clusters. 5) Idioms: learn 5 daily with context. 6) Previous year vocab lists for target exam.',
    },
    {
      question: 'Any tips for para jumbles / sentence rearrangement?',
      answer: '1) Find opening sentence (introduces topic, no pronouns referring back). 2) Find closing sentence (concludes, summarizes). 3) Link pronouns to antecedents. 4) Look for transition words (however, therefore, consequently). 5) Chronological/logical order. 6) Mandatory pairs (A must come before B). 7) Read the sequence for flow.',
    },
  ];

  const jsonLd = ToolSchema(
    'English Grammar Practice',
    'Free English grammar practice for campus placements and competitive exams. 30+ questions covering subject-verb agreement, tenses, articles, prepositions, voice, speech, error detection, vocabulary, idioms, sentence improvement, para jumbles. Instant feedback, explanations, topic filtering, timed mode.',
    'https://yourusername.github.io/fresherkit-india/practice/english-grammar'
  );

  return (
    <>
      <SEO
        title="English Grammar Practice | Free Verbal Ability Questions"
        description="Free English grammar practice for campus placements. 30+ questions: subject-verb agreement, tenses, articles, prepositions, active/passive, direct/indirect, error detection, vocabulary, idioms, sentence improvement, para jumbles. Instant feedback, timed mode."
        canonical="/practice/english-grammar"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">English Grammar Practice</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Practice verbal ability questions for campus placements and competitive exams.
                Covers grammar rules, error detection, vocabulary, idioms, sentence improvement, and para jumbles.
              </p>
            </header>

            {/* Controls */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 flex-wrap">
                    <div className="flex items-center gap-2">
                      <Type className="w-4 h-4 text-navy-500" />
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
                  <Type className="w-16 h-16 text-navy-300 dark:text-navy-600 mx-auto mb-4" />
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
              <h2 id="tips-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">English Grammar Preparation Tips</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    High-Yield Grammar Rules
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Subject-Verb:</strong> Ignore phrases between subject and verb</li>
                    <li>• <strong>Tenses:</strong> Timeline method — Past, Present, Future + Perfect/Continuous</li>
                    <li>• <strong>Articles:</strong> Vowel SOUND not letter (an hour, a university)</li>
                    <li>• <strong>Prepositions:</strong> Collocations (interested IN, good AT, depend ON)</li>
                    <li>• <strong>Voice:</strong> Object becomes subject, verb form changes (be + V3)</li>
                    <li>• <strong>Speech:</strong> Tense backshift, pronoun change, time/place shift</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Error Detection Strategy
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• Read for meaning first — context reveals errors</li>
                    <li>• Split long sentences at conjunctions</li>
                    <li>• Check: S-V agreement → Tense → Prep → Pronoun → Parallelism</li>
                    <li>• "No error" option: re-read 2x before selecting</li>
                    <li>• Common traps: despite OF, not ONLY...but, each OF + plural verb</li>
                    <li>• Inversion: Not only / Hardly / Scarcely / Seldom + auxiliary</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Indian English Errors
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• "Myself Rahul" → "I am Rahul" / "My name is Rahul"</li>
                  <li>• "Prepone" → "Reschedule to an earlier time" (not standard)</li>
                  <li>• "Revert back" → "Reply" / "Get back" (revert = return to previous state)</li>
                  <li>• "Do the needful" → "Please do what is necessary"</li>
                  <li>• "Pass out" (graduate) → "Graduate" / "Complete"</li>
                  <li>• "Out of station" → "Away" / "Out of town"</li>
                  <li>• "Cousin brother/sister" → "Cousin" (gender-neutral)</li>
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
                <Link to="/practice/mathematics" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Mathematics Practice</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Algebra, geometry, calculus, statistics.</p>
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
