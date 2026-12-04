import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, BookOpen, Zap, Users, Code2, Brain, Heart, Clock, TrendingUp } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

const interviewStages = [
  {
    id: 'research',
    title: 'Company Research',
    icon: BookOpen,
    color: 'blue',
    duration: '2–3 hours',
    items: [
      'Company mission, values, products, recent news',
      'Business model, competitors, market position',
      'Leadership team, org structure, team size',
      'Tech stack (from job description, GitHub, StackShare)',
      'Culture: Glassdoor, Blind, LinkedIn employee posts',
      'Recent funding, layoffs, acquisitions, product launches',
      'Interviewer backgrounds (LinkedIn) if names known',
    ],
    tips: [
      'Prepare 3 specific questions about their products/challenges',
      'Know their primary tech stack — be ready to discuss',
      'Find a genuine connection: shared alma mater, interest, project',
    ],
  },
  {
    id: 'technical',
    title: 'Technical Preparation',
    icon: Code2,
    color: 'green',
    duration: '1–2 weeks',
    items: [
      'Data Structures: Arrays, Strings, Linked Lists, Trees, Graphs, Heaps, Hash Maps',
      'Algorithms: Sorting, Searching, Two Pointers, Sliding Window, BFS/DFS, Dynamic Programming',
      'System Design: Scalability, CAP theorem, Load Balancing, Caching, Databases, Microservices',
      'Language-specific: Memory management, concurrency, standard library, common pitfalls',
      'Domain knowledge: Frontend (React/Vue, CSS, performance), Backend (APIs, DB, auth), DevOps (CI/CD, K8s, Cloud)',
      'SQL: Joins, indexes, transactions, normalization, query optimization',
      'Practice: LeetCode (150–200 problems), NeetCode 150, Blind 75',
    ],
    tips: [
      'Think aloud during coding — explain approach before coding',
      'Clarify constraints: input size, time/space limits, edge cases',
      'Write clean, modular code with meaningful variable names',
      'Test with examples: normal, edge, empty, large inputs',
      'Know time/space complexity of every solution',
    ],
  },
  {
    id: 'behavioral',
    title: 'Behavioral & Soft Skills',
    icon: Users,
    color: 'purple',
    duration: '3–5 days',
    items: [
      'STAR method: Situation, Task, Action, Result (quantify results)',
      'Prepare 8–10 stories covering: Leadership, Conflict, Failure, Success, Learning, Prioritization, Ambiguity, Teamwork',
      'Common questions: "Tell me about yourself", "Why this company?", "Strengths/Weaknesses", "Where in 5 years?"',
      'Salary negotiation: Research market rates (Levels.fyi, Glassdoor, Payscale), have a range ready',
      'Questions for interviewer: Team dynamics, tech challenges, growth path, onboarding, culture',
    ],
    tips: [
      'Keep stories to 2–3 minutes each',
      'Focus on YOUR actions and impact, not team\'s',
      'For weaknesses: show self-awareness and active improvement',
      'Salary: "Based on my research and experience, I\'m targeting ₹X–Y LPA"',
      'Always have 3–5 thoughtful questions ready',
    ],
  },
  {
    id: 'system-design',
    title: 'System Design (Senior+)',
    icon: Brain,
    color: 'orange',
    duration: '1–2 weeks',
    items: [
      'Fundamentals: CAP theorem, Consistency models, PACELC, Scaling patterns',
      'Components: Load balancers, API Gateway, Service mesh, Message queues, CDN',
      'Databases: SQL vs NoSQL, Sharding, Replication, Read replicas, Caching strategies',
      'Distributed systems: Consensus (Raft/Paxos), Distributed transactions, Idempotency',
      'Practice designs: URL shortener, Rate limiter, Notification system, Feed, Chat, Ride-sharing',
      'Trade-off analysis: Latency vs Consistency, Cost vs Performance, Build vs Buy',
    ],
    tips: [
      'Clarify requirements: Scale, latency, consistency, availability needs',
      'Start high-level, then dive deep into 2–3 components',
      'Draw architecture diagram — explain data flow',
      'Discuss bottlenecks, failure scenarios, monitoring',
      'Justify every technology choice',
    ],
  },
  {
    id: 'domain',
    title: 'Domain-Specific Prep',
    icon: Target,
    color: 'pink',
    duration: '3–7 days',
    categories: [
      { role: 'Frontend', topics: ['React/Vue internals, Virtual DOM, Hooks', 'CSS: Flexbox, Grid, Animations, Responsive', 'Performance: Bundle size, Lazy loading, Memoization', 'Testing: Jest, React Testing Library, Cypress', 'State management: Redux, Zustand, Context', 'Accessibility (a11y), SEO, Web Vitals'] },
      { role: 'Backend', topics: ['API design: REST, GraphQL, gRPC', 'Auth: JWT, OAuth2, Sessions, RBAC', 'Databases: Indexing, Query optimization, ORM', 'Caching: Redis, Memcached, Cache invalidation', 'Message queues: Kafka, RabbitMQ, Pub/Sub', 'Observability: Logging, Metrics, Tracing (OpenTelemetry)'] },
      { role: 'Full Stack', topics: ['All frontend + backend topics', 'Architecture: Monolith vs Microservices', 'DevOps: Docker, CI/CD, Kubernetes basics', 'Cloud: AWS/GCP/Azure core services', 'Security: OWASP Top 10, Data protection'] },
      { role: 'Data Science/ML', topics: ['Statistics: Probability, Hypothesis testing, A/B testing', 'ML: Supervised/Unsupervised, Evaluation metrics', 'Deep Learning: CNN, RNN, Transformers, LLMs', 'Data: SQL, Pandas, Spark, Data pipelines', 'MLOps: Model deployment, Monitoring, Drift detection'] },
      { role: 'DevOps/SRE', topics: ['Linux internals, Networking, DNS, HTTP/HTTPS', 'Containerization: Docker, Kubernetes, Helm', 'CI/CD: GitHub Actions, GitLab CI, Jenkins', 'Cloud: AWS/GCP/Azure, Terraform, IaC', 'Observability: Prometheus, Grafana, ELK, Jaeger', 'Reliability: SLO/SLI, Error budgets, Incident response'] },
    ],
  },
  {
    id: 'mock',
    title: 'Mock Interviews & Practice',
    icon: TrendingUp,
    color: 'indigo',
    duration: '1–2 weeks',
    items: [
      'Platform: Pramp, Interviewing.io, LeetCode Mock, Peer mock interviews',
      'Frequency: 2–3 mocks per week, simulate real conditions (timer, no notes)',
      'Record yourself: Review communication, clarity, body language',
      'Feedback loop: Note weak areas, practice those specifically',
      'Whiteboard practice: Draw diagrams, write code by hand',
      'Time management: 45 min coding, 15 min questions (typical 60 min slot)',
    ],
    tips: [
      'Treat every mock like the real thing',
      'Ask for specific feedback: "What would you improve?"',
      'Practice with different interviewer styles (friendly, neutral, challenging)',
      'Simulate panel interviews if applicable',
    ],
  },
];

const commonQuestions = [
  { category: 'Opening', questions: ['Tell me about yourself', 'Walk me through your resume', 'Why are you looking for a change?', 'Why this company/role?'] },
  { category: 'Technical Depth', questions: ['Explain a complex project you built', 'How did you handle a difficult bug?', 'Describe a system you designed', 'How do you stay updated with technology?'] },
  { category: 'Behavioral (STAR)', questions: ['Tell me about a time you failed', 'Describe a conflict with a colleague', 'When did you go above and beyond?', 'How do you handle tight deadlines?', 'Give an example of leadership', 'Tell me about a mistake you made'] },
  { category: 'Closing', questions: ['Do you have questions for us?', 'What are your salary expectations?', 'When can you join?', 'Any concerns about the role?'] },
];

const quickTips = [
  { icon: Clock, title: 'Timing', desc: 'Arrive 10 min early (virtual: test link 15 min prior). Interview: 45–60 min typical.' },
  { icon: Lightbulb, title: 'Think Aloud', desc: 'Verbalize your thought process. Silence looks like stuck; talking shows problem-solving.' },
  { icon: CheckCircle, title: 'Clarify First', desc: 'Ask questions before coding: constraints, examples, edge cases, expected output.' },
  { icon: Brain, title: 'Trade-offs', desc: 'Always discuss alternatives: "I could use X for simplicity, but Y scales better."' },
  { icon: Heart, title: 'Be Honest', desc: 'Don\'t know? Say "I haven\'t used that, but I\'d approach it by..." — shows learning ability.' },
  { icon: Zap, title: 'Energy', desc: 'Enthusiasm matters. Sit up, smile, vary tone. Low energy = low interest signal.' },
];

export function InterviewPrepGuide() {
  const [copied, setCopied] = useState(false);

  const copyGuide = () => {
    const text = `FresherKit India - Interview Preparation Guide
===========================================

STAGE 1: COMPANY RESEARCH (2-3 hours)
${interviewStages[0].items.map(i => '• ' + i).join('\n')}

STAGE 2: TECHNICAL PREPARATION (1-2 weeks)
${interviewStages[1].items.map(i => '• ' + i).join('\n')}

STAGE 3: BEHAVIORAL & SOFT SKILLS (3-5 days)
${interviewStages[2].items.map(i => '• ' + i).join('\n')}

STAGE 4: SYSTEM DESIGN (1-2 weeks, Senior+)
${interviewStages[3].items.map(i => '• ' + i).join('\n')}

STAGE 5: DOMAIN-SPECIFIC PREP (3-7 days)
${interviewStages[4].categories.map(c => c.role + ':\n' + c.topics.map(t => '  • ' + t).join('\n')).join('\n\n')}

STAGE 6: MOCK INTERVIEWS (1-2 weeks)
${interviewStages[5].items.map(i => '• ' + i).join('\n')}

COMMON QUESTIONS:
${commonQuestions.map(c => c.category + ':\n' + c.questions.map(q => '  • ' + q).join('\n')).join('\n\n')}

QUICK TIPS:
${quickTips.map(t => '• ' + t.title + ': ' + t.desc).join('\n')}

Source: https://fresherkit.in/career/interview-prep
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadGuide = () => {
    const text = `FresherKit India - Complete Interview Preparation Guide
========================================================
Date: ${new Date().toLocaleDateString('en-IN')}

${interviewStages.map(stage => `
=== ${stage.title.toUpperCase()} ===
Duration: ${stage.duration}
${stage.items ? stage.items.map(i => '• ' + i).join('\n') : ''}
${stage.categories ? stage.categories.map(c => c.role + ':\n' + c.topics.map(t => '  • ' + t).join('\n')).join('\n\n') : ''}
${stage.tips ? '\nTIPS:\n' + stage.tips.map(t => '• ' + t).join('\n') : ''}
`).join('\n')}

=== COMMON INTERVIEW QUESTIONS ===
${commonQuestions.map(c => c.category + ':\n' + c.questions.map(q => '  • ' + q).join('\n')).join('\n\n')}

=== QUICK TIPS ===
${quickTips.map(t => '• ' + t.title + ': ' + t.desc).join('\n')}

=== STAR METHOD TEMPLATE ===
Situation: Brief context (1-2 sentences)
Task: What was your responsibility?
Action: What did YOU specifically do? (3-4 sentences, focus on your actions)
Result: Quantified outcome (metrics, %, $, time saved, impact)

=== SALARY NEGOTIATION CHECKLIST ===
• Research: Levels.fyi, Glassdoor, Payscale, Blind, LinkedIn Salary
• Know your range: Minimum acceptable, Target, Stretch
• Consider total comp: Base + Bonus + Equity + Benefits
• Practice: "Based on my research and X years experience, I'm targeting ₹X-Y LPA"
• Negotiate: Base salary, Signing bonus, Equity, Remote work, Learning budget

Source: https://fresherkit.in/career/interview-prep`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `interview-prep-guide-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'How long should I prepare for interviews?',
      answer: 'Freshers: 4–8 weeks (technical fundamentals + projects + mock interviews). Experienced (2–5 years): 3–6 weeks (system design + domain + behavioral). Senior (5+ years): 2–4 weeks (system design depth + leadership stories + architecture). Adjust based on target companies (FAANG needs more prep than startups).',
    },
    {
      question: 'How many LeetCode problems should I solve?',
      answer: 'Quality over quantity. Target: 150–200 well-understood problems covering all patterns (NeetCode 150 or Blind 75 are good curated lists). Focus on: understanding patterns, recognizing them in new problems, clean implementation, and explaining complexity. 50 problems deeply understood > 500 superficially solved.',
    },
    {
      question: 'What if I don\'t know the answer to a technical question?',
      answer: 'Stay calm. Say: "I haven\'t encountered this exact problem, but here\'s how I\'d approach it..." Then: clarify constraints, discuss brute force, optimize, mention similar concepts you know. Interviewers value problem-solving approach and honesty over perfect recall. Never fake knowledge — experienced interviewers will catch it.',
    },
    {
      question: 'How do I prepare for system design interviews?',
      answer: 'Study: "Designing Data-Intensive Applications" (Martin Kleppmann), System Design Primer (GitHub), Alex Xu\'s System Design Interview books. Practice: Design 10–15 systems end-to-end (URL shortener, rate limiter, notification service, chat app, Instagram feed). Focus on: requirements clarification, high-level design, deep-dive 2–3 components, trade-offs, failure handling.',
    },
    {
      question: 'Should I memorize answers to behavioral questions?',
      answer: 'No. Memorize the STAR structure and your 8–10 core stories, but deliver naturally. Memorized answers sound robotic. Practice telling stories conversationally. Adapt stories to the specific question asked. The same "failure" story can answer "mistake", "learning", or "feedback" questions with different emphasis.',
    },
  ];

  const jsonLd = ToolSchema(
    'Interview Preparation Guide',
    'Comprehensive interview preparation guide for software engineers. Covers company research, technical prep (DSA, system design), behavioral interviews (STAR method), domain-specific topics, mock interviews, and salary negotiation. Includes downloadable checklist and common questions.',
    'https://yourusername.github.io/fresherkit-india/career/interview-prep'
  );

  return (
    <>
      <SEO
        title="Interview Preparation Guide | Complete Roadmap for Software Engineers"
        description="Complete interview preparation guide for software engineers. Covers company research, technical preparation (DSA, system design), behavioral interviews (STAR method), domain-specific topics, mock interviews, salary negotiation. Free downloadable checklist."
        canonical="/career/interview-prep"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Interview Preparation Guide</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Comprehensive roadmap for software engineering interviews. Covers all stages from company research to salary negotiation.
                Structured timeline with actionable checklists for freshers to senior engineers.
              </p>
            </header>

            {/* Quick Tips */}
            <div className="card overflow-hidden mb-6">
              <div className="p-5 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 border-b border-blue-200 dark:border-blue-800">
                <h2 className="font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-blue-600" />
                  Quick Interview Tips
                </h2>
              </div>
              <div className="p-5">
                <div className="grid md:grid-cols-3 gap-4">
                  {quickTips.map((tip) => (
                    <div key={tip.title} className="flex items-start gap-3 p-3 rounded-lg bg-navy-50 dark:bg-navy-800/50">
                      <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30">
                        <tip.icon className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h4 className="font-medium text-navy-900 dark:text-navy-50">{tip.title}</h4>
                        <p className="text-sm text-navy-600 dark:text-navy-400">{tip.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 mb-8">
              <button onClick={copyGuide} className="btn-secondary flex items-center gap-2">
                <Copy className="w-4 h-4" />
                {copied ? 'Copied!' : 'Copy Guide'}
              </button>
              <button onClick={downloadGuide} className="btn-primary flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download Full Guide
              </button>
            </div>

            {/* Interview Stages */}
            <section aria-labelledby="stages-heading" className="space-y-6">
              <h2 id="stages-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Preparation Stages</h2>

              {interviewStages.map((stage) => (
                <article key={stage.id} className="card overflow-hidden">
                  <div className={`p-5 border-b border-${stage.color}-200 dark:border-${stage.color}-800 bg-${stage.color}-50 dark:bg-${stage.color}-900/20`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg bg-${stage.color}-100 dark:bg-${stage.color}-900/30`}>
                          <stage.icon className={`w-6 h-6 text-${stage.color}-600 dark:text-${stage.color}-400`} />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold text-navy-900 dark:text-navy-50">{stage.title}</h3>
                          <p className="text-sm text-navy-600 dark:text-navy-400">Estimated time: {stage.duration}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    {stage.items && (
                      <div>
                        <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-3">Checklist</h4>
                        <ul className="space-y-2">
                          {stage.items.map((item, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-navy-700 dark:text-navy-300">
                              <CheckCircle className={`w-4 h-4 text-${stage.color}-600 dark:text-${stage.color}-400 flex-shrink-0 mt-0.5`} />
                              {item}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {stage.categories && (
                      <div>
                        <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-3">By Role</h4>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                          {stage.categories.map((cat) => (
                            <div key={cat.role} className="p-3 rounded-lg bg-navy-50 dark:bg-navy-800/50">
                              <h5 className="font-medium text-navy-900 dark:text-navy-50 mb-2">{cat.role}</h5>
                              <ul className="space-y-1 text-sm text-navy-600 dark:text-navy-400">
                                {cat.topics.map((topic, idx) => (
                                  <li key={idx} className="flex items-start gap-1.5">
                                    <span className="text-${stage.color}-600 dark:text-${stage.color}-400">•</span>
                                    {topic}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {stage.tips && (
                      <div className="p-4 rounded-lg bg-${stage.color}-50 dark:bg-${stage.color}-900/20 border border-${stage.color}-200 dark:border-${stage.color}-800">
                        <h4 className="font-medium text-navy-900 dark:text-navy-50 mb-2 flex items-center gap-2">
                          <Lightbulb className={`w-4 h-4 text-${stage.color}-600`} />
                          Pro Tips
                        </h4>
                        <ul className="space-y-1 text-sm text-navy-700 dark:text-navy-300">
                          {stage.tips.map((tip, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-${stage.color}-600 dark:text-${stage.color}-400">→</span>
                              {tip}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </article>
              ))}
            </section>

            {/* Common Questions */}
            <section className="mt-12" aria-labelledby="questions-heading">
              <h2 id="questions-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Common Interview Questions</h2>
              <div className="grid md:grid-cols-2 gap-6">
                {commonQuestions.map((cat) => (
                  <div key={cat.category} className="card-hover p-5">
                    <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">{cat.category}</h3>
                    <ul className="space-y-2">
                      {cat.questions.map((q, idx) => (
                        <li key={idx} className="text-sm text-navy-700 dark:text-navy-300 flex items-start gap-2">
                          <span className="text-blue-600 dark:text-blue-400">•</span>
                          {q}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* STAR Method */}
            <section className="mt-12" aria-labelledby="star-heading">
              <h2 id="star-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">STAR Method for Behavioral Questions</h2>
              <div className="grid md:grid-cols-4 gap-4">
                {[
                  { letter: 'S', title: 'Situation', desc: 'Brief context — what, where, when. 1–2 sentences max.', color: 'blue' },
                  { letter: 'T', title: 'Task', desc: 'Your specific responsibility. What was required of YOU?', color: 'green' },
                  { letter: 'A', title: 'Action', desc: 'What YOU did. Focus on your actions. 3–4 sentences. Use "I", not "we".', color: 'orange' },
                  { letter: 'R', title: 'Result', desc: 'Quantified outcome. Metrics, %, $, time saved, impact. Numbers win.', color: 'red' },
                ].map((step) => (
                  <div key={step.letter} className={`card-hover p-5 border-l-4 border-${step.color}-500`}>
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-10 h-10 rounded-full bg-${step.color}-100 dark:bg-${step.color}-900/30 flex items-center justify-center`}>
                        <span className={`text-2xl font-bold text-${step.color}-600 dark:text-${step.color}-400`}>{step.letter}</span>
                      </div>
                      <h3 className="font-semibold text-navy-900 dark:text-navy-50">{step.title}</h3>
                    </div>
                    <p className="text-sm text-navy-600 dark:text-navy-400">{step.desc}</p>
                  </div>
                ))}
              </div>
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
              <h2 id="related-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Related Career Tools</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/career/ats-checklist" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Resume ATS Checklist</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Optimize your resume before applying.</p>
                </Link>
                <Link to="/career/hr-questions" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">HR Interview Questions</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Common HR questions with sample answers.</p>
                </Link>
                <Link to="/career/email-generator" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Job Application Email Generator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Generate professional application emails.</p>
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
