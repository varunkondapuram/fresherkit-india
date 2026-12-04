import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Info, Download, Copy, ChevronRight, CheckCircle, AlertTriangle, Lightbulb, Target, Mail, Send, FileText, User, Building2, Hash, Smile, ArrowUpRight } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

type EmailType = 'cold-application' | 'referral' | 'follow-up' | 'recruiter-outreach' | 'thank-you' | 'salary-negotiation' | 'withdrawal' | 'rejection-response';

interface EmailTemplate {
  id: EmailType;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  subject: string;
  body: string;
  placeholders: string[];
  tips: string[];
}

const templates: EmailTemplate[] = [
  {
    id: 'cold-application',
    title: 'Cold Application Email',
    description: 'Applying directly without a referral or prior contact',
    icon: Send,
    subject: 'Application for [Role Title] — [Your Name] — [X] Years Experience',
    body: `Hi [Hiring Manager Name / Recruiting Team],

I came across the [Role Title] position at [Company Name] on [source: LinkedIn / Company Careers / Job Board] and was immediately drawn to [specific thing: your work in X / mission to Y / recent launch of Z].

With [X] years of experience in [key skill 1], [key skill 2], and [key skill 3], I\'ve [top achievement relevant to role: e.g., built scalable systems handling 1M+ requests/day / led team of 5 delivering $2M revenue feature / reduced infrastructure costs 40%].

In my current role at [Current Company], I [2–3 bullet points of relevant impact:
• Achievement 1 with metric
• Achievement 2 with metric
• Achievement 3 with metric]

I\'d love to bring my experience in [specific relevant area] to [Company Name]\'s [team name / mission]. My [resume/portfolio] is attached for your review.

Would you be open to a brief conversation about how I could contribute to [specific team goal or challenge]?

Best regards,
[Your Full Name]
[Phone: +91 XXXXX XXXXX]
[LinkedIn: linkedin.com/in/yourname]
[Portfolio/GitHub: yourlink.com]
[Current Notice Period: X weeks / Immediate]`,
    placeholders: [
      'Hiring Manager Name / Recruiting Team',
      'Role Title',
      'Company Name',
      'source',
      'specific thing about company',
      'X years of experience',
      'key skill 1, 2, 3',
      'top achievement',
      'Current Company',
      'Achievement 1, 2, 3 with metrics',
      'specific relevant area',
      'team name / mission',
      'Your Full Name',
      'Phone',
      'LinkedIn',
      'Portfolio/GitHub',
      'Notice Period',
    ],
    tips: [
      'Find the hiring manager\'s name on LinkedIn — "Hi [Name]" beats "Hi Team"',
      'Reference something specific: a blog post, product launch, tech talk, value',
      'Lead with your strongest, most relevant achievement (with numbers)',
      'Keep it under 150 words — hiring managers scan, don\'t read',
      'Attach PDF resume named: FirstName_LastName_Role.pdf',
      'Send Tuesday–Thursday, 10 AM–11 AM local time for best open rates',
    ],
  },
  {
    id: 'referral',
    title: 'Referral Request Email',
    description: 'Asking a connection for a referral to their company',
    icon: Users,
    subject: 'Referral Request — [Role Title] at [Company Name] — [Your Name]',
    body: `Hi [Connection Name],

Hope you\'re doing well! I saw that [Company Name] is hiring for a [Role Title] position and given your experience there, I wanted to reach out.

I\'ve been following [Company Name]\'s work in [specific area] and the role aligns perfectly with my background in [key skills]. In my current role at [Current Company], I [top relevant achievement with metric].

Would you be comfortable referring me for this position? I\'ve attached my resume and would be happy to share more context on my fit. The referral link/process is [if known: internal portal / email to hiring team / just forward this].

Either way, would love to catch up soon — how\'s [something personal: their project / team / life]?

Thanks!
[Your Name]
[LinkedIn: linkedin.com/in/yourname]
[Phone: +91 XXXXX XXXXX]`,
    placeholders: [
      'Connection Name',
      'Company Name',
      'Role Title',
      'specific area',
      'key skills',
      'Current Company',
      'top relevant achievement',
      'referral process details',
      'something personal',
      'Your Name',
      'LinkedIn',
      'Phone',
    ],
    tips: [
      'Only ask connections you genuinely know — cold referral requests have low success',
      'Make it easy: attach resume, include role link, explain why you\'re a fit in 2 lines',
      'Give them an out: "No pressure if not comfortable"',
      'Follow up with thank you regardless of outcome',
      'Offer to reciprocate: "Happy to refer you if you ever need"',
    ],
  },
  {
    id: 'follow-up',
    title: 'Application Follow-up Email',
    description: 'Following up after applying with no response',
    icon: Clock,
    subject: 'Following up: Application for [Role Title] — [Your Name]',
    body: `Hi [Hiring Manager Name / Recruiting Team],

I applied for the [Role Title] position on [date applied] and wanted to follow up on my application.

I remain very interested in [Company Name] because [specific reason: mission / product / team / challenge]. My background in [key skills] and experience [top achievement] align well with what you\'re looking for.

Since applying, I\'ve [optional: new relevant update: completed certification / launched project / earned award]. Thought this might strengthen my candidacy.

Could you let me know if there\'s any update on the process or if you need any additional information from my side?

Thank you for your time.

Best regards,
[Your Full Name]
[Phone: +91 XXXXX XXXXX]
[LinkedIn: linkedin.com/in/yourname]`,
    placeholders: [
      'Hiring Manager Name / Recruiting Team',
      'Role Title',
      'date applied',
      'Company Name',
      'specific reason',
      'key skills',
      'top achievement',
      'optional new update',
      'Your Full Name',
      'Phone',
      'LinkedIn',
    ],
    tips: [
      'Wait 7–10 business days after applying before following up',
      'Reply to your original application email (keeps thread intact)',
      'Add value: new certification, project, article, not just "checking in"',
      'Keep it short — 3–4 sentences max',
      'Maximum 2 follow-ups total. Then move on.',
    ],
  },
  {
    id: 'recruiter-outreach',
    title: 'Recruiter Outreach (LinkedIn/Email)',
    description: 'Proactively reaching out to a recruiter at target company',
    icon: Search,
    subject: '[Your Name] — [Current Title] — Interested in [Company Name] Opportunities',
    body: `Hi [Recruiter Name],

I came across your profile and saw you recruit for [Company Name]\'s [engineering/product/design] team. I\'m a [Current Title] with [X] years experience in [key skills], currently at [Current Company].

I\'ve been impressed by [Company Name]\'s [specific: tech blog / product / engineering culture / mission] and would love to explore opportunities on your team.

Highlights from my background:
• [Achievement 1 with metric]
• [Achievement 2 with metric]
• [Achievement 3 with metric]

My resume is attached / LinkedIn: linkedin.com/in/yourname. Open to a brief chat if there\'s a potential fit.

Thanks for your time!
[Your Name]
[Phone: +91 XXXXX XXXXX]`,
    placeholders: [
      'Recruiter Name',
      'Company Name',
      'team type',
      'Current Title',
      'X years experience',
      'key skills',
      'Current Company',
      'specific thing about company',
      'Achievement 1, 2, 3',
      'Your Name',
      'Phone',
    ],
    tips: [
      'Personalize: mention their recent post, company news, or shared connection',
      'Recruiters get 50+ messages/day — be concise and specific',
      'Include 3 quantified bullets — they scan for keywords',
      'Make next step easy: "Open to 15-min call this week?"',
      'Connect on LinkedIn first if no email — higher response rate',
    ],
  },
  {
    id: 'thank-you',
    title: 'Post-Interview Thank You Email',
    description: 'Sending after each interview round',
    icon: Heart,
    subject: 'Thank you — [Role Title] Interview — [Your Name]',
    body: `Hi [Interviewer Name],

Thank you for taking the time to speak with me today about the [Role Title] position. I enjoyed learning more about [specific topic discussed: team\'s challenge / project / culture / technology].

Our conversation about [specific detail] particularly resonated with me because [why it connects to your experience/values]. It reinforced my excitement about the opportunity to contribute to [team goal / challenge mentioned].

As discussed, my experience with [specific skill] and [achievement] would allow me to [specific contribution]. I\'m also eager to learn [something they mentioned: technology / process / domain].

Please don\'t hesitate to reach out if you need any additional information. I look forward to hearing about next steps.

Best regards,
[Your Full Name]
[Phone: +91 XXXXX XXXXX]
[LinkedIn: linkedin.com/in/yourname]`,
    placeholders: [
      'Interviewer Name',
      'Role Title',
      'specific topic discussed',
      'specific detail',
      'why it connects',
      'team goal / challenge',
      'specific skill',
      'achievement',
      'specific contribution',
      'something to learn',
      'Your Full Name',
      'Phone',
      'LinkedIn',
    ],
    tips: [
      'Send within 24 hours (ideally same day)',
      'Personalize per interviewer — reference specific discussion points',
      'Reiterate fit: connect your experience to their needs',
      'Ask for next steps timeline if not provided',
      'Send individual emails to each interviewer, not group',
    ],
  },
  {
    id: 'salary-negotiation',
    title: 'Salary Negotiation Email',
    description: 'Negotiating offer after receiving it',
    icon: Briefcase,
    subject: 'Offer Discussion — [Role Title] — [Your Name]',
    body: `Hi [Hiring Manager / Recruiter Name],

Thank you for extending the offer for the [Role Title] position. I\'m excited about the opportunity to join [Company Name] and contribute to [specific team goal/mission].

After reviewing the offer, I\'d like to discuss the compensation package. Based on my research (Levels.fyi, Glassdoor, industry peers) and my [X] years of experience delivering [key value: e.g., scalable architectures / revenue-generating features / team leadership], I was targeting a base salary in the range of ₹[X]–[Y] LPA.

Specifically, I\'d like to propose:
• Base Salary: ₹[Target] LPA (current offer: ₹[Offer] LPA)
• [Optional: Signing Bonus / Equity / Remote Flexibility / Learning Budget]

I\'m flexible on the total package structure and value [equity / learning / work-life balance / growth] as well. Could we schedule a brief call to discuss?

I want to make this work and join the team — [Company Name] is my top choice because [specific reason].

Thank you,
[Your Full Name]
[Phone: +91 XXXXX XXXXX]`,
    placeholders: [
      'Hiring Manager / Recruiter Name',
      'Role Title',
      'Company Name',
      'specific team goal/mission',
      'X years experience',
      'key value',
      'Target range X-Y',
      'Offer amount',
      'Optional components',
      'specific reason',
      'Your Full Name',
      'Phone',
    ],
    tips: [
      'Always negotiate — expected and respected. First offer is rarely final.',
      'Give a RANGE (15–20% spread), not a single number',
      'Anchor with market data: Levels.fyi, Glassdoor, Blind, peer data',
      'Consider total comp: base + bonus + equity + benefits + flexibility',
      'Be collaborative: "I want to make this work" not adversarial',
      'Get final offer in writing before accepting',
    ],
  },
  {
    id: 'withdrawal',
    title: 'Application Withdrawal Email',
    description: 'Politely withdrawing from the process',
    icon: AlertTriangle,
    subject: 'Withdrawal: Application for [Role Title] — [Your Name]',
    body: `Hi [Hiring Manager / Recruiter Name],

Thank you for your time and consideration throughout the interview process for the [Role Title] position.

After careful consideration, I\'ve decided to withdraw my application at this time. [Optional brief reason: I\'ve accepted another offer / decided to stay at current role / personal circumstances / role isn\'t the right fit].

I have great respect for [Company Name]\'s [mission / team / product] and appreciated the opportunity to learn more about the role. [Optional: I\'d love to stay in touch for future opportunities.]

Wishing you and the team the best.

Best regards,
[Your Full Name]
[LinkedIn: linkedin.com/in/yourname]`,
    placeholders: [
      'Hiring Manager / Recruiter Name',
      'Role Title',
      'Optional brief reason',
      'Company Name',
      'specific positive note',
      'Your Full Name',
      'LinkedIn',
    ],
    tips: [
      'Send as soon as decision is made — don\'t ghost',
      'Keep reason brief and professional',
      'Express genuine appreciation',
      'Leave door open for future if interested',
      'Burn no bridges — tech world is small',
    ],
  },
  {
    id: 'rejection-response',
    title: 'Rejection Response Email',
    description: 'Responding gracefully to a rejection',
    icon: Smile,
    subject: 'Re: [Role Title] Application — [Your Name]',
    body: `Hi [Hiring Manager / Recruiter Name],

Thank you for letting me know and for the opportunity to interview for the [Role Title] position.

While I\'m disappointed, I appreciate the time you and the team invested in the process. I enjoyed learning about [Company Name]\'s [mission / team / challenge] and remain impressed by [specific positive].

If possible, I\'d be grateful for any brief feedback on areas I could strengthen for future opportunities — even one sentence helps.

I\'d love to stay connected and wish you and the team continued success.

Best regards,
[Your Full Name]
[LinkedIn: linkedin.com/in/yourname]`,
    placeholders: [
      'Hiring Manager / Recruiter Name',
      'Role Title',
      'Company Name',
      'specific positive',
      'Your Full Name',
      'LinkedIn',
    ],
    tips: [
      'Always respond — 90% of candidates don\'t, you\'ll be remembered',
      'Ask for feedback — rare but valuable when given',
      'Stay gracious — you may reapply later or cross paths',
      'Connect on LinkedIn with interviewer if conversation was good',
      'Use rejection as data: what to improve for next time',
    ],
  },
];

export function EmailGenerator() {
  const [selectedTemplate, setSelectedTemplate] = useState<EmailType>('cold-application');
  const [formData, setFormData] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState(false);
  const [generatedEmail, setGeneratedEmail] = useState('');

  const template = templates.find(t => t.id === selectedTemplate)!;

  const generateEmail = () => {
    let subject = template.subject;
    let body = template.body;

    template.placeholders.forEach(placeholder => {
      const value = formData[placeholder] || `[${placeholder}]`;
      const regex = new RegExp(`\\[${placeholder.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\]`, 'g');
      subject = subject.replace(regex, value);
      body = body.replace(regex, value);
    });

    const fullEmail = `Subject: ${subject}\n\n${body}`;
    setGeneratedEmail(fullEmail);
    return fullEmail;
  };

  const handlePlaceholderChange = (placeholder: string, value: string) => {
    setFormData(prev => ({ ...prev, [placeholder]: value }));
  };

  const copyEmail = () => {
    if (!generatedEmail) generateEmail();
    navigator.clipboard.writeText(generatedEmail);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadEmail = () => {
    if (!generatedEmail) generateEmail();
    const blob = new Blob([generatedEmail], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate}-email-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const copyTemplate = () => {
    const text = `FresherKit India - Email Template: ${template.title}
==========================================

SUBJECT: ${template.subject}

BODY:
${template.body}

PLACEHOLDERS TO FILL:
${template.placeholders.map(p => '• ' + p).join('\n')}

TIPS:
${template.tips.map(t => '• ' + t).join('\n')}

Source: https://fresherkit.in/career/email-generator
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadTemplate = () => {
    const text = `FresherKit India - Email Template: ${template.title}
==========================================
Date: ${new Date().toLocaleDateString('en-IN')}

SUBJECT: ${template.subject}

BODY:
${template.body}

PLACEHOLDERS TO FILL:
${template.placeholders.map(p => '• ' + p).join('\n')}

TIPS FOR SUCCESS:
${template.tips.map(t => '• ' + t).join('\n')}

---
GENERAL EMAIL BEST PRACTICES:
• Subject line: Clear, specific, includes your name and role
• Salutation: Use name if known, otherwise "Hi [Team Name] Team"
• Length: 100–150 words max for cold emails
• Call to action: Clear next step ("Open to 15-min call?")
• Signature: Name, phone, LinkedIn, portfolio, notice period
• Attachments: PDF resume named FirstName_LastName_Role.pdf
• Timing: Tue-Thu, 10-11 AM for best open rates
• Follow-up: Wait 7-10 business days, max 2 follow-ups
• Proofread: No typos, correct company/role names

Source: https://fresherkit.in/career/email-generator`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${selectedTemplate}-template-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'How do I find the hiring manager\'s name?',
      answer: 'Search LinkedIn: "[Company Name] [Department] hiring manager" or "[Company Name] [Role] team lead". Check company website "Team" or "Leadership" pages. If truly unknown, use "Hi [Team Name] Team" or "Hi Hiring Team" — avoid "To Whom It May Concern" or "Dear Sir/Madam".',
    },
    {
      question: 'Should I attach my resume or link to LinkedIn?',
      answer: 'Attach PDF resume (named FirstName_LastName_Role.pdf) AND include LinkedIn link in signature. Some ATS don\'t parse LinkedIn. PDF ensures formatting. LinkedIn allows quick profile view. Both is best.',
    },
    {
      question: 'How long should a cold email be?',
      answer: '100–150 words max. Hiring managers spend 6–10 seconds scanning. Lead with: who you are, why this company, your #1 relevant achievement (with numbers), call to action. Cut fluff: "I am writing to apply..." — they know.',
    },
    {
      question: 'When is the best time to send job application emails?',
      answer: 'Tuesday–Thursday, 10 AM–11 AM in recipient\'s timezone. Avoid Monday (inbox overload), Friday (weekend mindset), weekends. If applying via portal, timing matters less but weekday mornings still better for human review.',
    },
    {
      question: 'How many follow-ups are appropriate?',
      answer: 'Maximum 2 follow-ups after initial application. First: 7–10 business days. Second: 7–10 days after first. Add value each time (new project, cert, article). Then move on. For post-interview: 1 thank you (24 hrs), 1 follow-up if timeline passed (3–5 days).',
    },
  ];

  const jsonLd = ToolSchema(
    'Job Application Email Generator',
    'Free email generator for job applications. 8 professional templates: cold application, referral request, follow-up, recruiter outreach, thank you, salary negotiation, withdrawal, rejection response. Fill placeholders, copy/download instantly.',
    'https://yourusername.github.io/fresherkit-india/career/email-generator'
  );

  return (
    <>
      <SEO
        title="Job Application Email Generator | 8 Professional Templates"
        description="Free job application email generator with 8 templates: cold application, referral, follow-up, recruiter outreach, thank you, salary negotiation, withdrawal, rejection response. Fill placeholders, copy/download instantly."
        canonical="/career/email-generator"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Job Application Email Generator</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                8 professional email templates for every stage of your job search. Fill in placeholders, generate personalized emails instantly, copy or download.
              </p>
            </header>

            {/* Template Selector */}
            <div className="card overflow-hidden mb-6">
              <div className="p-4 border-b border-navy-100 dark:border-navy-800">
                <h2 className="font-semibold text-navy-900 dark:text-navy-50 mb-3">Select Email Template</h2>
              </div>
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
                  {templates.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => { setSelectedTemplate(t.id); setFormData({}); setGeneratedEmail(''); }}
                      className={`relative p-4 rounded-xl text-left transition-all border-2 ${
                        selectedTemplate === t.id
                          ? 'bg-blue-50 dark:bg-blue-900/30 border-blue-500 shadow-sm'
                          : 'bg-white dark:bg-navy-800 border-navy-200 dark:border-navy-700 hover:border-blue-300 dark:hover:border-blue-700'
                      }`}
                    >
                      {selectedTemplate === t.id && (
                        <CheckCircle className="absolute top-2 right-2 w-5 h-5 text-blue-500" />
                      )}
                      <div className="flex items-start gap-3">
                        <div className={`p-2 rounded-lg ${selectedTemplate === t.id ? 'bg-blue-100 dark:bg-blue-900/50' : 'bg-navy-100 dark:bg-navy-700'}`}>
                          <t.icon className={`w-5 h-5 ${selectedTemplate === t.id ? 'text-blue-600' : 'text-navy-600 dark:text-navy-400'}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-navy-900 dark:text-navy-50 text-sm">{t.title}</h4>
                          <p className="text-xs text-navy-500 dark:text-navy-400 truncate">{t.description}</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Form & Preview */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left: Form */}
              <div className="card overflow-hidden">
                <div className="p-6">
                  <h2 className="text-lg font-semibold text-navy-900 dark:text-navy-50 mb-5 flex items-center gap-2">
                    <FileText className="w-5 h-5 text-blue-600" />
                    Fill Placeholders
                  </h2>

                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2">
                    {template.placeholders.map((placeholder) => (
                      <div key={placeholder}>
                        <label className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">
                          {placeholder}
                        </label>
                        <input
                          type="text"
                          className="input"
                          value={formData[placeholder] || ''}
                          onChange={(e) => handlePlaceholderChange(placeholder, e.target.value)}
                          placeholder={`Enter ${placeholder.toLowerCase()}`}
                        />
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3">
                    <button onClick={generateEmail} className="btn-primary flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      Generate Email
                    </button>
                    <button onClick={copyTemplate} className="btn-secondary flex items-center gap-2">
                      <Copy className="w-4 h-4" />
                      Copy Template
                    </button>
                    <button onClick={downloadTemplate} className="btn-secondary flex items-center gap-2">
                      <Download className="w-4 h-4" />
                      Download Template
                    </button>
                  </div>
                </div>
              </div>

              {/* Right: Preview */}
              <div className="card overflow-hidden">
                <div className="p-5 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 border-b border-blue-200 dark:border-blue-800 flex items-center justify-between">
                  <h2 className="font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                    <Mail className="w-5 h-5 text-blue-600" />
                    Generated Email Preview
                  </h2>
                  <span className="text-xs text-blue-700 dark:text-blue-400 bg-white/50 dark:bg-navy-800/50 px-2 py-1 rounded">
                    {template.title}
                  </span>
                </div>
                <div className="p-5">
                  {generatedEmail ? (
                    <div className="bg-white dark:bg-navy-800 rounded-lg border border-navy-200 dark:border-navy-700 p-5 max-h-[500px] overflow-y-auto font-mono text-sm leading-relaxed">
                      {generatedEmail.split('\n').map((line, idx) => (
                        <div key={idx} className={idx === 0 ? 'font-semibold text-navy-900 dark:text-navy-50 mb-2' : ''}>
                          {line}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12 text-navy-500 dark:text-navy-400">
                      <Mail className="w-12 h-12 mx-auto mb-3 opacity-50" />
                      <p>Fill placeholders and click "Generate Email" to preview</p>
                    </div>
                  )}

                  {generatedEmail && (
                    <div className="mt-5 flex flex-wrap gap-3">
                      <button onClick={copyEmail} className="btn-primary flex items-center gap-2">
                        <Copy className="w-4 h-4" />
                        {copied ? 'Copied!' : 'Copy Email'}
                      </button>
                      <button onClick={downloadEmail} className="btn-secondary flex items-center gap-2">
                        <Download className="w-4 h-4" />
                        Download Email
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Tips Section */}
            <section className="mt-12" aria-labelledby="tips-heading">
              <h2 id="tips-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Email Best Practices</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Lightbulb className="w-5 h-5 text-blue-600" />
                    Before Sending
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Subject line:</strong> Role + Your Name + Experience (e.g., "Senior Frontend Engineer — Jane Doe — 4 yrs React")</li>
                    <li>• <strong>Salutation:</strong> Name if known, else "Hi [Team] Team"</li>
                    <li>• <strong>Length:</strong> 100–150 words for cold emails</li>
                    <li>• <strong>CTA:</strong> Clear ask: "Open to 15-min call this week?"</li>
                    <li>• <strong>Signature:</strong> Name, phone (+91), LinkedIn, portfolio, notice period</li>
                    <li>• <strong>Attachment:</strong> PDF named FirstName_LastName_Role.pdf</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-blue-600" />
                    Personalization Checklist
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• Company name spelled correctly throughout</li>
                    <li>• Role title matches job posting exactly</li>
                    <li>• Reference specific: blog post, product, tech talk, value</li>
                    <li>• Hiring manager name (LinkedIn search)</li>
                    <li>• Your achievement maps to their stated need</li>
                    <li>• No template artifacts: [brackets], "your company", "the position"</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600" />
                  Common Mistakes to Avoid
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Generic "I am writing to apply for the position..." opening (waste of first line)</li>
                  <li>• "To Whom It May Concern" or "Dear Sir/Madam" (instant delete signal)</li>
                  <li>• Resume repeat — email should highlight, not duplicate</li>
                  <li>• Typos in company name, role title, or your own contact info</li>
                  <li>• No call to action — "Let me know if interested" is weak</li>
                  <li>• Sending same email to multiple companies without customization</li>
                  <li>• Following up before 7 business days (looks desperate)</li>
                  <li>• Asking for feedback in cold email (presumptuous)</li>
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
              <h2 id="related-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6">Related Career Tools</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Link to="/career/ats-checklist" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Resume ATS Checklist</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Optimize resume before emailing.</p>
                </Link>
                <Link to="/career/interview-prep" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Interview Preparation Guide</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Prepare for interviews after applying.</p>
                </Link>
                <Link to="/career/hr-questions" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">HR Interview Questions</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Common questions with sample answers.</p>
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
