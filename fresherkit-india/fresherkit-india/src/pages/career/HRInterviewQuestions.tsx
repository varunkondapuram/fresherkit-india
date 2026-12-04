import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Users, Heart, Brain, Briefcase, Star, ArrowUpRight, Quote, History, Clock, TrendingUp } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

interface HRQuestion {
  id: string;
  question: string;
  whyAsked: string;
  sampleAnswer: string;
  keyPoints: string[];
  category: string;
  difficulty: 'easy' | 'medium' | 'hard';
}

const hrQuestions: HRQuestion[] = [
  {
    id: 'tell-about-yourself',
    question: 'Tell me about yourself',
    category: 'Opening',
    difficulty: 'easy',
    whyAsked: 'Sets the tone. Tests communication skills, self-awareness, and relevance to role. First impression maker.',
    sampleAnswer: 'I\'m a [current role] with [X] years of experience in [key skills]. Most recently at [company], I [key achievement with metrics]. Before that, I [previous role/education highlight]. I\'m passionate about [domain/tech] and excited about this role because [specific reason tied to company].',
    keyPoints: [
      'Keep it under 90 seconds',
      'Present → Past → Future structure',
      'Highlight 2–3 relevant achievements with numbers',
      'End with why THIS role/company',
      'Avoid personal details (family, hobbies) unless relevant',
    ],
  },
  {
    id: 'why-this-company',
    question: 'Why do you want to work here? / Why this company?',
    category: 'Motivation',
    difficulty: 'easy',
    whyAsked: 'Tests genuine interest, research depth, and cultural alignment. Filters candidates applying everywhere.',
    sampleAnswer: 'I\'ve followed [company]\'s work in [specific area] for a while. Your recent [product launch/initiative/values] resonates with me because [personal connection]. I want to contribute to [specific challenge/goal] using my experience in [relevant skill]. The [culture value/engineering blog/tech talk] shows you value [thing you care about], which matches how I work.',
    keyPoints: [
      'Mention 2–3 specific things: product, mission, tech, culture, people',
      'Connect to your values/goals',
      'Show you\'ve done research beyond the homepage',
      'Avoid generic answers like "great reputation" or "learning opportunity"',
    ],
  },
  {
    id: 'why-leaving',
    question: 'Why are you leaving your current job? / Why did you leave your last role?',
    category: 'Motivation',
    difficulty: 'medium',
    whyAsked: 'Red flag check: badmouthing, flight risk, misalignment. Wants to know if same issues exist here.',
    sampleAnswer: 'I\'ve learned a lot at [current company], especially [positive]. However, I\'m looking for [growth area: scale, tech stack, leadership, domain] which isn\'t available in my current role due to [structural reason: team size, product focus, reorg]. This role offers exactly that through [specific aspect of new role].',
    keyPoints: [
      'Never badmouth current/former employer',
      'Focus on pull factors (what you\'re moving TO)',
      'Be honest but diplomatic',
      'If laid off: "Role eliminated due to restructuring, proud of what we built"',
      'If fired: "Wasn\'t the right fit, learned X, improved Y"',
    ],
  },
  {
    id: 'strengths',
    question: 'What are your greatest strengths?',
    category: 'Self-Assessment',
    difficulty: 'easy',
    whyAsked: 'Confidence check, relevance to role, self-awareness. Wants evidence, not adjectives.',
    sampleAnswer: 'My top strength is [skill/behavior] — for example, in my last project I [specific situation with metrics]. Another is [second strength] — demonstrated when I [example]. Both are directly relevant to this role because [connection to job requirements].',
    keyPoints: [
      'Pick 2–3 strengths matching job description',
      'Use STAR: Situation, Task, Action, Result for each',
      'Quantify: "Reduced deployment time 80%" not "Good at automation"',
      'Avoid clichés: "Hardworking", "Perfectionist", "Fast learner" without proof',
    ],
  },
  {
    id: 'weaknesses',
    question: 'What is your greatest weakness?',
    category: 'Self-Assessment',
    difficulty: 'medium',
    whyAsked: 'Self-awareness, growth mindset, honesty. "Perfectionism" is a red flag — shows lack of real reflection.',
    sampleAnswer: 'I\'ve struggled with [genuine weakness: e.g., delegating, public speaking, saying no, technical depth in X]. I recognized this when [specific situation]. Since then, I\'ve been [concrete action: course, mentor, practice, framework]. Recently, I [evidence of improvement]. It\'s still a growth area, but I\'ve made significant progress.',
    keyPoints: [
      'Choose a REAL weakness that\'s not a core job requirement',
      'Show self-awareness: how you identified it',
      'Show action: specific steps taken to improve',
      'Show progress: recent evidence of improvement',
      'Never say "I work too hard" or "I\'m a perfectionist"',
    ],
  },
  {
    id: 'five-years',
    question: 'Where do you see yourself in 5 years?',
    category: 'Career Goals',
    difficulty: 'medium',
    whyAsked: 'Ambition, retention risk, alignment with company growth. Wants someone who grows WITH the company.',
    sampleAnswer: 'In 5 years, I want to be [senior/lead/architect level] in [domain], driving [type of impact: technical strategy, team growth, product innovation]. I see this role as the ideal step because [specific learning/growth opportunity]. Long-term, I want to [broader goal] and believe this company\'s [trajectory/values/projects] is the right environment for that.',
    keyPoints: [
      'Show ambition but realistic progression',
      'Align with company\'s growth path (IC vs management tracks)',
      'Emphasize learning and contribution, not just title',
      'Avoid: "I want your job", "Starting my own company", "Not sure"',
    ],
  },
  {
    id: 'challenge-conflict',
    question: 'Tell me about a time you faced a difficult challenge / conflict at work',
    category: 'Behavioral',
    difficulty: 'medium',
    whyAsked: 'Problem-solving, emotional intelligence, collaboration, resilience. Core behavioral competency.',
    sampleAnswer: 'Situation: [Brief context — project, stakes, people]. Task: My role and what needed to be resolved. Action: I [specific steps: listened, gathered data, proposed solution, mediated, escalated appropriately]. Result: [Quantified outcome — resolved in X days, saved $Y, improved relationship, shipped on time]. Learned: [Key takeaway applied since].',
    keyPoints: [
      'Use STAR method strictly',
      'Focus on YOUR actions ("I", not "we")',
      'Choose professional conflict, not personal',
      'Show empathy and collaboration',
      'End with quantified result and learning',
    ],
  },
  {
    id: 'failure-mistake',
    question: 'Tell me about a time you failed or made a significant mistake',
    category: 'Behavioral',
    difficulty: 'hard',
    whyAsked: 'Accountability, learning agility, resilience, humility. How you handle failure predicts future performance.',
    sampleAnswer: 'Situation: [Context — what you were responsible for]. Mistake: I [specific error — own it completely, no excuses]. Impact: [Consequences — delayed launch, bug in prod, missed deadline, cost]. Action: I immediately [owned it, communicated, fixed, implemented prevention]. Result: [Resolution + systemic fix: process change, automation, checklist]. Since then, I [how you\'ve applied this lesson].',
    keyPoints: [
      'Own it fully — no "team failed" or "unclear requirements" excuses',
      'Show immediate accountability and communication',
      'Focus on systemic fix, not just patch',
      'Demonstrate growth: how you\'re different now',
      'Choose a real failure with real consequences',
    ],
  },
  {
    id: 'leadership',
    question: 'Describe a time you showed leadership / led a project',
    category: 'Behavioral',
    difficulty: 'medium',
    whyAsked: 'Influence without authority, initiative, team enablement, results. Not just title-based leadership.',
    sampleAnswer: 'Situation: [Project/initiative context, gap/opportunity identified]. Task: I took ownership to [goal]. Action: I [rallied stakeholders, defined vision, broke down work, unblocked team, made tough calls, mentored]. Result: [Delivered X, improved Y metric, team grew, adopted as standard]. This was informal leadership — I wasn\'t the manager but drove outcome.',
    keyPoints: [
      'Leadership ≠ management. Focus on influence and outcomes',
      'Include: vision setting, enabling others, decision making',
      'Quantify team/business impact',
      'Mention mentoring or growing others if applicable',
    ],
  },
  {
    id: 'prioritization',
    question: 'How do you handle competing priorities / tight deadlines?',
    category: 'Behavioral',
    difficulty: 'medium',
    whyAsked: 'Time management, decision making under pressure, communication, stakeholder management.',
    sampleAnswer: 'I use [framework: Eisenhower, RICE, MoSCoW, OKRs] to prioritize. For example, recently [situation: multiple urgent requests]. I [assessed impact/urgency, aligned with manager/stakeholders, communicated trade-offs, delegated, time-boxed]. Result: [Delivered top priorities on time, negotiated scope on others]. Key: proactive communication and clear criteria.',
    keyPoints: [
      'Name your prioritization framework',
      'Show stakeholder alignment (not solo decisions)',
      'Demonstrate saying "no" or "not now" professionally',
      'Show how you communicate trade-offs',
    ],
  },
  {
    id: 'salary-expectations',
    question: 'What are your salary expectations?',
    category: 'Compensation',
    difficulty: 'hard',
    whyAsked: 'Budget fit, negotiation anchor, market awareness. Often asked early to screen out mismatches.',
    sampleAnswer: 'Based on my research (Levels.fyi, Glassdoor, peer data) and my [X] years experience in [domain], I\'m targeting ₹[X]–[Y] LPA base. I\'m flexible on the total package — equity, bonus, learning budget, remote flexibility matter too. What\'s the band for this role?',
    keyPoints: [
      'Always give a RANGE, not a single number',
      'Base range on research (Levels.fyi, Glassdoor, Blind, peers)',
      'Make range realistic: 15–20% spread',
      'Mention total comp flexibility',
      'Flip the question: "What\'s the budgeted range?"',
      'Never say "As per company norms" or "Negotiable"',
    ],
  },
  {
    id: 'notice-period',
    question: 'What is your notice period? / When can you join?',
    category: 'Logistics',
    difficulty: 'easy',
    whyAsked: 'Planning, urgency, counter-offer risk. Standard: 30–90 days in India.',
    sampleAnswer: 'My notice period is [X] days/weeks as per contract. I\'m currently [serving/not serving] notice. Earliest joining: [date]. If needed, I can explore [buyout option / early release discussion] but would prefer to honor my commitment.',
    keyPoints: [
      'Be precise: exact days or date',
      'Mention if already serving notice',
      'Discuss buyout only if asked/needed',
      'Honor current commitment — shows integrity',
    ],
  },
  {
    id: 'questions-for-us',
    question: 'Do you have any questions for us?',
    category: 'Closing',
    difficulty: 'easy',
    whyAsked: 'Engagement, preparation, critical thinking, genuine interest. "No questions" = low interest red flag.',
    sampleAnswer: 'Yes, a few: (1) Team: "How is the [team] structured, and what\'s the current biggest technical challenge?" (2) Growth: "What does success look like in first 6 months? How is growth supported?" (3) Culture: "How are decisions made on technical direction? Example of recent debate?" (4) Next steps: "What\'s the timeline for next steps?"',
    keyPoints: [
      'Prepare 3–5 questions in advance',
      'Ask about: team, challenges, growth, culture, process',
      'Avoid: benefits, salary (unless they bring it up), basic info on website',
      'Tailor to interviewer role (technical vs HR vs hiring manager)',
      'Listen actively — ask follow-ups',
    ],
  },
  {
    id: 'gap-explanation',
    question: 'Can you explain the gap in your employment?',
    category: 'Background',
    difficulty: 'medium',
    whyAsked: 'Red flag check: skills decay, motivation, honesty. Common and acceptable if explained well.',
    sampleAnswer: 'The gap from [date] to [date] was due to [reason: upskilling, family care, health, sabbatical, job market, layoff]. During this time, I [productive activity: courses, certifications, freelance, volunteering, caregiving, recovery]. I\'m now fully ready and excited to return because [motivation]. My skills in [area] are current — I recently [project/certification].',
    keyPoints: [
      'Be honest but brief — don\'t overshare personal details',
      'Emphasize productive use of time',
      'Show skills are current',
      'Pivot quickly to enthusiasm for the role',
      'Layoff: "Company-wide restructuring, role eliminated" — no shame',
    ],
  },
  {
    id: 'hobbies-interests',
    question: 'What do you do outside of work? / What are your hobbies?',
    category: 'Culture Fit',
    difficulty: 'easy',
    whyAsked: 'Personality, work-life balance, cultural add, conversation starter. Not a trick question.',
    sampleAnswer: 'I enjoy [hobby 1: e.g., running, reading, cooking, gaming, hiking] — it helps me [recharge/learn/connect]. Recently I [specific: completed marathon, read 20 books, built side project]. I also [hobby 2]. It gives me balance and [perspective/creativity/energy] that helps at work.',
    keyPoints: [
      'Be genuine — don\'t fake "side projects" if you don\'t have them',
      'Show balance and self-awareness',
      'Mention something with depth/consistency',
      'Connect to soft skills if natural (discipline, creativity, learning)',
      'It\'s okay to say "I prioritize rest and family time"',
    ],
  },
  {
    id: 'why-hire-you',
    question: 'Why should we hire you? / What makes you unique?',
    category: 'Closing',
    difficulty: 'medium',
    whyAsked: 'Summary pitch, differentiation, confidence, alignment. Your closing argument.',
    sampleAnswer: 'Three reasons: (1) Direct experience: I\'ve [specific relevant achievement] which maps to your [key challenge from JD]. (2) [Differentiator: rare skill combo, domain expertise, proven scale, unique background]. (3) Cultural alignment: I value [company value] — demonstrated when I [example]. I\'m not just qualified — I\'ll hit the ground running and elevate the team.',
    keyPoints: [
      'Structure: 3 clear reasons',
      'Reason 1: Direct role fit with evidence',
      'Reason 2: Unique differentiator',
      'Reason 3: Culture/values alignment',
      'Confident but not arrogant',
      'Reference specific things from interview conversation',
    ],
  },
];

const categories = [...new Set(hrQuestions.map(q => q.category))];

export function HRInterviewQuestions() {
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(categories.map(c => [c, true]))
  );
  const [filterDifficulty, setFilterDifficulty] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  const [copied, setCopied] = useState(false);

  const filteredQuestions = hrQuestions.filter(q =>
    filterDifficulty === 'all' || q.difficulty === filterDifficulty
  );

  const copyAll = () => {
    const text = `FresherKit India - HR Interview Questions & Answers
===============================================
${filteredQuestions.map(q => `
=== ${q.question.toUpperCase()} ===
Category: ${q.category} | Difficulty: ${q.difficulty}

WHY ASKED: ${q.whyAsked}

SAMPLE ANSWER: ${q.sampleAnswer}

KEY POINTS:
${q.keyPoints.map(kp => '• ' + kp).join('\n')}
`).join('\n')}

Source: https://fresherkit.in/career/hr-questions
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadAll = () => {
    const text = `FresherKit India - Complete HR Interview Questions Guide
========================================================
Date: ${new Date().toLocaleDateString('en-IN')}

${filteredQuestions.map(q => `
${'='.repeat(60)}
QUESTION: ${q.question}
CATEGORY: ${q.category} | DIFFICULTY: ${q.difficulty.toUpperCase()}

WHY INTERVIEWERS ASK THIS:
${q.whyAsked}

SAMPLE ANSWER FRAMEWORK:
${q.sampleAnswer}

KEY POINTS TO COVER:
${q.keyPoints.map(kp => '• ' + kp).join('\n')}

STAR METHOD REMINDER:
Situation → Task → Action → Result (quantified)

`).join('\n')}

=== QUICK REFERENCE: ALL QUESTIONS ===
${hrQuestions.map((q, i) => `${i + 1}. ${q.question} [${q.category}/${q.difficulty}]`).join('\n')}

=== INTERVIEW PREP CHECKLIST ===
□ Research company thoroughly (products, mission, tech, culture, news)
□ Prepare STAR stories for: Challenge, Failure, Leadership, Conflict, Prioritization
□ Practice "Tell me about yourself" (90 sec, Present→Past→Future)
□ Research salary range (Levels.fyi, Glassdoor, peers) — have a range ready
□ Prepare 3–5 questions for interviewer
□ Know your notice period and earliest joining date
□ Review your resume — be ready to discuss every line
□ Practice with mock interviews (Pramp, Interviewing.io, peers)
□ Prepare outfit/tech setup for virtual interviews
□ Get good sleep before interview day

Source: https://fresherkit.in/career/hr-questions`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `hr-interview-questions-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'How many STAR stories should I prepare?',
      answer: 'Prepare 8–10 core stories that can be adapted. Essential stories: (1) Technical challenge solved, (2) Failure/mistake and learning, (3) Leadership/initiative, (4) Conflict resolution, (5) Competing priorities/deadline pressure, (6) Cross-functional collaboration, (7) Learning new technology quickly, (8) Process improvement/innovation. Each story can answer multiple question variations.',
    },
    {
      question: 'What if I don\'t have a "leadership" example because I\'m a fresher?',
      answer: 'Leadership isn\'t about title. Use: college club president, hackathon team lead, group project coordinator, volunteer organizer, mentoring juniors, taking initiative on a class assignment, starting a study group. Frame it: "I noticed X wasn\'t working, so I Y, resulting in Z." Focus on influence, initiative, and outcome.',
    },
    {
      question: 'How do I answer "What\'s your weakness?" without hurting my chances?',
      answer: 'Pick a real weakness that\'s NOT a core job requirement. Example for developer: "I\'ve struggled with public speaking — I joined Toastmasters 6 months ago and now present at team meetings monthly." Example for PM: "I used to say yes to everything — now I use RICE framework to prioritize and communicate trade-offs." Key: self-awareness + concrete action + measurable progress.',
    },
    {
      question: 'Should I disclose my current salary when asked?',
      answer: 'In many jurisdictions (including some Indian states), employers cannot legally ask for current salary. You can politely redirect: "I prefer to focus on the value I bring and the market rate for this role. Based on my research, I\'m targeting ₹X–Y LPA." If pressed, you can share a range or say "My current package is in the range of ₹X–Y LPA including variable components." Never lie — background verification may check.',
    },
    {
      question: 'What questions should I ask the interviewer?',
      answer: 'Ask questions that show you\'re thinking like a team member: (1) "What\'s the biggest technical challenge the team is facing right now?" (2) "How do you measure success for this role in the first 6 months?" (3) "How does the team handle technical debt vs new features?" (4) "What\'s the engineering culture like — code reviews, testing, deployment process?" (5) "How are decisions made on architecture/tech stack?" Avoid: benefits, basic info on website, "when will I hear back" (ask at end).',
    },
  ];

  const jsonLd = ToolSchema(
    'HR Interview Questions and Answers',
    'Comprehensive HR interview questions with sample answers, STAR method frameworks, and key points. Covers 15+ common questions: Tell me about yourself, Why this company, Strengths/Weaknesses, Salary expectations, Behavioral questions. Free downloadable guide.',
    'https://yourusername.github.io/fresherkit-india/career/hr-questions'
  );

  return (
    <>
      <SEO
        title="HR Interview Questions & Answers | Sample Responses + STAR Method"
        description="Complete HR interview questions guide with 15+ common questions, sample answers using STAR method, key points, and why interviewers ask each. Covers: Tell me about yourself, Why this company, Strengths/Weaknesses, Salary, Behavioral questions. Free download."
        canonical="/career/hr-questions"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">HR Interview Questions & Answers</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                15+ most common HR interview questions with sample answers, STAR method frameworks, and insider tips on what interviewers actually look for.
                Free downloadable guide included.
              </p>
            </header>

            {/* Quick Stats & Actions */}
            <div className="card overflow-hidden mb-6">
              <div className="p-5 bg-gradient-to-r from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/20 border-b border-purple-200 dark:border-purple-800">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-4 text-sm">
                    <span className="font-medium text-navy-900 dark:text-navy-50">{filteredQuestions.length} Questions</span>
                    <span className="px-2 py-0.5 bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400 rounded text-xs font-medium">
                      {filterDifficulty === 'all' ? 'All' : filterDifficulty.charAt(0).toUpperCase() + filterDifficulty.slice(1)}
                    </span>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={copyAll} className="btn-secondary text-sm flex items-center gap-2">
                      <Copy className="w-4 h-4" />
                      {copied ? 'Copied!' : 'Copy All'}
                    </button>
                    <button onClick={downloadAll} className="btn-primary text-sm flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Guide
                    </button>
                  </div>
                </div>
              </div>
              <div className="p-4">
                <div className="flex flex-wrap gap-2">
                  {['all', 'easy', 'medium', 'hard'].map((diff) => (
                    <button
                      key={diff}
                      onClick={() => setFilterDifficulty(diff as any)}
                      className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                        filterDifficulty === diff
                          ? 'bg-purple-600 text-white'
                          : 'bg-navy-100 dark:bg-navy-800 text-navy-700 dark:text-navy-300 hover:bg-navy-200 dark:hover:bg-navy-700'
                      }`}
                    >
                      {diff === 'all' ? 'All' : diff.charAt(0).toUpperCase() + diff.slice(1)}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* STAR Method Reminder */}
            <div className="card overflow-hidden mb-6 border-l-4 border-purple-500">
              <div className="p-5 bg-purple-50 dark:bg-purple-900/20">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <Brain className="w-5 h-5 text-purple-600" />
                  STAR Method — Use for ALL Behavioral Questions
                </h3>
                <div className="grid md:grid-cols-4 gap-4 text-sm">
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <div className="font-bold text-purple-700 dark:text-purple-400">S — Situation</div>
                    <div className="text-navy-700 dark:text-navy-300">Brief context (1–2 lines)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <div className="font-bold text-purple-700 dark:text-purple-400">T — Task</div>
                    <div className="text-navy-700 dark:text-navy-300">Your responsibility</div>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <div className="font-bold text-purple-700 dark:text-purple-400">A — Action</div>
                    <div className="text-navy-700 dark:text-navy-300">What YOU did (focus on I)</div>
                  </div>
                  <div className="p-3 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                    <div className="font-bold text-purple-700 dark:text-purple-400">R — Result</div>
                    <div className="text-navy-700 dark:text-navy-300">Quantified outcome</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Questions by Category */}
            <div className="space-y-6" role="list" aria-label="HR Interview Questions">
              {categories.map((category) => {
                const catQuestions = filteredQuestions.filter(q => q.category === category);
                if (catQuestions.length === 0) return null;
                const isExpanded = expandedCategories[category];

                return (
                  <div key={category} className="card overflow-hidden" role="listitem">
                    <button
                      onClick={() => setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }))}
                      className="w-full p-4 flex items-center justify-between bg-navy-50 dark:bg-navy-800/50 hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors text-left"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30">
                          {category === 'Opening' && <ArrowUpRight className="w-5 h-5 text-purple-600" />}
                          {category === 'Motivation' && <Target className="w-5 h-5 text-purple-600" />}
                          {category === 'Self-Assessment' && <Lightbulb className="w-5 h-5 text-purple-600" />}
                          {category === 'Career Goals' && <TrendingUp className="w-5 h-5 text-purple-600" />}
                          {category === 'Behavioral' && <Users className="w-5 h-5 text-purple-600" />}
                          {category === 'Compensation' && <Briefcase className="w-5 h-5 text-purple-600" />}
                          {category === 'Logistics' && <Clock className="w-5 h-5 text-purple-600" />}
                          {category === 'Closing' && <CheckCircle className="w-5 h-5 text-purple-600" />}
                          {category === 'Background' && <History className="w-5 h-5 text-purple-600" />}
                          {category === 'Culture Fit' && <Heart className="w-5 h-5 text-purple-600" />}
                        </div>
                        <div>
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50">{category}</h3>
                          <p className="text-sm text-navy-500 dark:text-navy-400">{catQuestions.length} question(s)</p>
                        </div>
                      </div>
                      <ChevronRight className={`w-5 h-5 text-navy-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                    </button>

                    {isExpanded && (
                      <div className="p-4 space-y-4 animate-fade-in">
                        {catQuestions.map((q) => (
                          <details key={q.id} className="group card-hover border border-navy-100 dark:border-navy-700" defaultOpen>
                            <summary className="p-4 list-none cursor-pointer flex items-start justify-between gap-4">
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium text-navy-900 dark:text-navy-50">{q.question}</span>
                                  <span className={`px-2 py-0.5 text-xs font-medium rounded ${
                                    q.difficulty === 'easy' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                                    q.difficulty === 'medium' ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' :
                                    'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                                  }`}>
                                    {q.difficulty}
                                  </span>
                                </div>
                                <p className="text-sm text-navy-600 dark:text-navy-400"><strong>Why asked:</strong> {q.whyAsked}</p>
                              </div>
                              <Quote className="w-5 h-5 text-navy-300 dark:text-navy-600 flex-shrink-0" />
                            </summary>
                            <div className="px-4 pb-4 space-y-4 animate-fade-in">
                              <div className="p-4 bg-navy-50 dark:bg-navy-800/50 rounded-lg">
                                <h5 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                                  <Lightbulb className="w-4 h-4 text-amber-600" />
                                  Sample Answer Framework
                                </h5>
                                <p className="text-sm text-navy-700 dark:text-navy-300 italic">{q.sampleAnswer}</p>
                              </div>
                              <div>
                                <h5 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                  Key Points to Cover
                                </h5>
                                <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300">
                                  {q.keyPoints.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-2">
                                      <span className="text-purple-600 dark:text-purple-400">→</span>
                                      {point}
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            </div>
                          </details>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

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
              <h2 id="related-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Related Career Tools</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/career/ats-checklist" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Resume ATS Checklist</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Optimize resume before interviews.</p>
                </Link>
                <Link to="/career/interview-prep" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Interview Preparation Guide</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Complete technical + behavioral prep roadmap.</p>
                </Link>
                <Link to="/career/email-generator" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Job Application Email Generator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Professional emails for applications & follow-ups.</p>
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
