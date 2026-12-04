import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, AlertCircle, Info, Download, Copy, ChevronRight, FileText, Search, Shield, Zap, Award, Lightbulb, Code } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, ToolSchema, FAQSchema, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

interface ChecklistItem {
  id: string;
  category: string;
  title: string;
  description: string;
  critical: boolean;
  checked: boolean;
}

const checklistData: ChecklistItem[] = [
  // Format & Structure
  { id: 'format-1', category: 'Format & Structure', title: 'Standard file format (PDF or DOCX)', description: 'Use PDF for guaranteed formatting preservation, or DOCX if specifically requested. Avoid .pages, .odt, or .txt formats.', critical: true, checked: false },
  { id: 'format-2', category: 'Format & Structure', title: 'Single-column layout', description: 'ATS parsers read top-to-bottom, left-to-right. Multi-column layouts confuse parsing order.', critical: true, checked: false },
  { id: 'format-3', category: 'Format & Structure', title: 'No headers/footers with critical info', description: 'Contact details in headers/footers may be missed. Put name, phone, email in main document body.', critical: true, checked: false },
  { id: 'format-4', category: 'Format & Structure', title: 'No text boxes, tables, or columns', description: 'These elements break ATS parsing. Use simple line breaks and tabs for alignment.', critical: true, checked: false },
  { id: 'format-5', category: 'Format & Structure', title: 'Standard fonts (Arial, Calibri, Helvetica)', description: 'Uncommon fonts may not render correctly. Stick to web-safe fonts. Minimum 10pt, maximum 12pt for body.', critical: false, checked: false },
  { id: 'format-6', category: 'Format & Structure', title: 'Consistent formatting throughout', description: 'Same bullet style, date format, spacing, and capitalization across all sections.', critical: false, checked: false },

  // Contact Information
  { id: 'contact-1', category: 'Contact Information', title: 'Full name at top (no nicknames)', description: 'Use your legal name as it appears on documents. Match LinkedIn profile.', critical: true, checked: false },
  { id: 'contact-2', category: 'Contact Information', title: 'Phone number with country code (+91)', description: 'Format: +91 XXXXX XXXXX. Include WhatsApp if same number.', critical: true, checked: false },
  { id: 'contact-3', category: 'Contact Information', title: 'Professional email address', description: 'firstname.lastname@domain.com. Avoid funky emails. Use a dedicated job-search email.', critical: true, checked: false },
  { id: 'contact-4', category: 'Contact Information', title: 'LinkedIn profile URL (customized)', description: 'linkedin.com/in/yourname. Ensure profile matches resume. Set to public.', critical: true, checked: false },
  { id: 'contact-5', category: 'Contact Information', title: 'Portfolio/GitHub/Behance (if relevant)', description: 'Include for tech, design, writing roles. Ensure links work and content is current.', critical: false, checked: false },
  { id: 'contact-6', category: 'Contact Information', title: 'City, State (no full address needed)', description: 'Bengaluru, Karnataka. Full street address unnecessary and poses privacy risk.', critical: false, checked: false },

  // Professional Summary
  { id: 'summary-1', category: 'Professional Summary', title: '3–4 lines, tailored to target role', description: 'Highlight years of experience, key skills, and value proposition. No generic objectives.', critical: true, checked: false },
  { id: 'summary-2', category: 'Professional Summary', title: 'Keywords from job description included', description: 'Mirror terminology from JD: "React developer" not "frontend engineer" if JD says React.', critical: true, checked: false },
  { id: 'summary-3', category: 'Professional Summary', title: 'Quantifiable achievement mentioned', description: 'e.g., "Increased sales 27% in 6 months" not "Good sales performance".', critical: false, checked: false },

  // Work Experience
  { id: 'exp-1', category: 'Work Experience', title: 'Reverse chronological order', description: 'Most recent role first. Include company name, location, dates (MM/YYYY), title.', critical: true, checked: false },
  { id: 'exp-2', category: 'Work Experience', title: 'Action verbs start each bullet', description: 'Led, Developed, Managed, Created, Improved, Reduced, Increased, Delivered, Designed.', critical: true, checked: false },
  { id: 'exp-3', category: 'Work Experience', title: 'Quantifiable results (numbers, %, $)', description: 'Every bullet should answer: How much? How many? What %? What $ value?', critical: true, checked: false },
  { id: 'exp-4', category: 'Work Experience', title: 'Keywords from JD in experience bullets', description: 'Naturally incorporate: specific technologies, methodologies, tools, certifications mentioned in JD.', critical: true, checked: false },
  { id: 'exp-5', category: 'Work Experience', title: 'No unexplained employment gaps >6 months', description: 'If gaps exist, add a line: "Career Break (2022–2023) — Upskilling in Data Science"', critical: false, checked: false },
  { id: 'exp-6', category: 'Work Experience', title: 'Internships/projects for freshers', description: 'If no full-time experience, treat internships, major projects, freelance as experience.', critical: false, checked: false },

  // Education
  { id: 'edu-1', category: 'Education', title: 'Degree, college, graduation year', description: 'B.Tech Computer Science, IIT Delhi, 2024. Include CGPA if ≥7.0/10 or 3.0/4.0.', critical: true, checked: false },
  { id: 'edu-2', category: 'Education', title: 'Relevant coursework (for freshers)', description: 'List 4–6 courses matching target role: Data Structures, ML, Database Systems, etc.', critical: false, checked: false },
  { id: 'edu-3', category: 'Education', title: 'Academic achievements/awards', description: 'Dean\'s list, hackathon wins, scholarships, rank in university/entrance exams.', critical: false, checked: false },

  // Skills
  { id: 'skills-1', category: 'Skills', title: 'Hard skills grouped by category', description: 'Languages: Python, Java. Frameworks: React, Django. Tools: Git, Docker, AWS. Databases: PostgreSQL, MongoDB.', critical: true, checked: false },
  { id: 'skills-2', category: 'Skills', title: 'Proficiency levels indicated', description: 'Expert / Advanced / Intermediate / Beginner. Or years of experience per skill.', critical: false, checked: false },
  { id: 'skills-3', category: 'Skills', title: 'Keywords match job description', description: 'If JD mentions "REST APIs", "Microservices", "CI/CD" — include these exact terms.', critical: true, checked: false },
  { id: 'skills-4', category: 'Skills', title: 'No outdated/irrelevant skills', description: 'Remove: MS Office (assumed), Windows 95, Flash, jQuery (unless relevant), basic email.', critical: false, checked: false },

  // Projects (for tech roles)
  { id: 'proj-1', category: 'Projects', title: 'Project name, tech stack, your role', description: 'E-commerce App — React, Node.js, MongoDB — Full Stack Developer (Solo)', critical: false, checked: false },
  { id: 'proj-2', category: 'Projects', title: 'One-line impact/result per project', description: 'Processed 10K+ orders/month, 99.9% uptime, reduced load time 40%.', critical: false, checked: false },
  { id: 'proj-3', category: 'Projects', title: 'Live demo / GitHub link (if public)', description: 'Recruiters click links. Ensure repos have README, clean code, no secrets.', critical: false, checked: false },

  // Certifications & Extras
  { id: 'cert-1', category: 'Certifications', title: 'Relevant certifications with dates', description: 'AWS Solutions Architect (2024), PMP (2023), Google Analytics (2024). Exclude expired/irrelevant.', critical: false, checked: false },
  { id: 'cert-2', category: 'Certifications', title: 'Language proficiency (if multilingual)', description: 'English (Fluent), Hindi (Native), German (B1). Use CEFR levels.', critical: false, checked: false },
  { id: 'cert-3', category: 'Certifications', title: 'Volunteer/leadership (if space permits)', description: 'Club president, NGO volunteer, event organizer — shows soft skills.', critical: false, checked: false },

  // ATS Technical
  { id: 'ats-1', category: 'ATS Technical', title: 'File name: FirstName_LastName_Role.pdf', description: 'Not "resume_final_v3.pdf". Helps recruiters identify files instantly.', critical: true, checked: false },
  { id: 'ats-2', category: 'ATS Technical', title: 'No images, graphics, charts, logos', description: 'ATS cannot read visual elements. Icons for phone/email may become garbage characters.', critical: true, checked: false },
  { id: 'ats-3', category: 'ATS Technical', title: 'No special characters (★, ●, →, emojis)', description: 'Use plain text bullets (• or -). Special chars may corrupt parsing.', critical: true, checked: false },
  { id: 'ats-4', category: 'ATS Technical', title: 'Standard section headings', description: 'Experience, Education, Skills, Projects, Certifications. Avoid creative headings like "My Journey".', critical: true, checked: false },
  { id: 'ats-5', category: 'ATS Technical', title: 'Tested with free ATS scanner', description: 'Run through: Jobscan, Resume Worded, TopResume free scan, or paste into plain text to verify readability.', critical: false, checked: false },
];

const categories = [...new Set(checklistData.map(item => item.category))];

export function ATSChecklist() {
  const [items, setItems] = useState<ChecklistItem[]>(checklistData);
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>(
    Object.fromEntries(categories.map(c => [c, true]))
  );
  const [copied, setCopied] = useState(false);

  const stats = useMemo(() => {
    const total = items.length;
    const checked = items.filter(i => i.checked).length;
    const critical = items.filter(i => i.critical).length;
    const criticalChecked = items.filter(i => i.critical && i.checked).length;
    return { total, checked, critical, criticalChecked, score: Math.round((checked / total) * 100) };
  }, [items]);

  const toggleItem = (id: string) => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, checked: !item.checked } : item));
  };

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({ ...prev, [category]: !prev[category] }));
  };

  const resetAll = () => {
    setItems(prev => prev.map(item => ({ ...item, checked: false })));
  };

  const checkAll = () => {
    setItems(prev => prev.map(item => ({ ...item, checked: true })));
  };

  const copyResults = () => {
    const text = `FresherKit India - Resume ATS Checklist Results
Score: ${stats.score}% (${stats.checked}/${stats.total} items)
Critical Items: ${stats.criticalChecked}/${stats.critical}

CHECKED ITEMS:
${items.filter(i => i.checked).map(i => `✓ [${i.category}] ${i.title}`).join('\n')}

UNCHECKED ITEMS:
${items.filter(i => !i.checked).map(i => `✗ [${i.category}] ${i.title} ${i.critical ? '(CRITICAL)' : ''}`).join('\n')}

DISCLAIMER: This checklist is a self-assessment guide based on common ATS parsing practices.
It does NOT guarantee any specific ATS score or employer shortlisting.
Different ATS systems (Workday, Greenhouse, Lever, iCIMS, Taleo, etc.) have varying parsing capabilities.
Always test your actual resume with the target company's application portal if possible.

Source: https://fresherkit.in/career/ats-checklist
Generated: ${new Date().toLocaleDateString('en-IN')}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const downloadResults = () => {
    const text = `FresherKit India - Resume ATS Checklist Report
==============================================
Date: ${new Date().toLocaleDateString('en-IN')}
Time: ${new Date().toLocaleTimeString('en-IN')}

OVERALL SCORE: ${stats.score}% (${stats.checked}/${stats.total} items passed)
CRITICAL ITEMS: ${stats.criticalChecked}/${stats.critical} passed

${stats.criticalChecked === stats.critical ? '✓ ALL CRITICAL ITEMS PASSED' : `⚠ ${stats.critical - stats.criticalChecked} CRITICAL ITEMS NEED ATTENTION`}

DETAILED BREAKDOWN:
${categories.map(cat => {
  const catItems = items.filter(i => i.category === cat);
  const catChecked = catItems.filter(i => i.checked).length;
  const catCritical = catItems.filter(i => i.critical).length;
  const catCriticalChecked = catItems.filter(i => i.critical && i.checked).length;
  return `\n=== ${cat.toUpperCase()} (${catChecked}/${catItems.length}) ===\n` +
    catItems.map(i => `${i.checked ? '✓' : '✗'} ${i.title} ${i.critical ? '[CRITICAL]' : ''}\n  ${i.description}`).join('\n');
}).join('')}

---
IMPORTANT DISCLAIMERS:
1. This is a SELF-ASSESSMENT CHECKLIST based on general ATS best practices.
2. It does NOT simulate any specific ATS software (Workday, Greenhouse, Lever, iCIMS, Taleo, etc.).
3. Different ATS systems have different parsing capabilities and scoring algorithms.
4. Passing this checklist does NOT guarantee a high ATS score or interview shortlisting.
5. Employer ATS configurations vary — some are strict, some lenient.
6. Always test your actual resume by applying to a test application or using free ATS scanners.
7. Content quality, relevance to the specific job, and human review matter more than ATS parsing alone.

RECOMMENDED NEXT STEPS:
• Fix all CRITICAL items first (marked [CRITICAL] above)
• Run your actual resume through: Jobscan.co (free), ResumeWorded.com, TopResume free review
• Tailor resume for EACH application using keywords from that specific job description
• Keep a master resume; create targeted versions per role
• Test by copying resume text into Notepad — if it reads logically, ATS will likely parse it

Source: https://fresherkit.in/career/ats-checklist`;

    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ats-checklist-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const faqs = [
    {
      question: 'Does this checklist guarantee my resume will pass ATS?',
      answer: 'NO. This is a self-assessment guide based on common ATS parsing best practices. It does not simulate any specific ATS software. Different companies use different ATS systems (Workday, Greenhouse, Lever, iCIMS, Taleo, BambooHR, etc.) with varying parsing capabilities and configurations. A resume that passes this checklist may still face issues with a particular ATS. Always test your actual resume with free ATS scanners like Jobscan or Resume Worded.',
    },
    {
      question: 'What is an "ATS score" and can you calculate mine?',
      answer: 'An "ATS score" is a proprietary metric calculated by specific ATS software when your resume is parsed against a job description. It considers keyword match, formatting, experience relevance, and more. This tool CANNOT calculate an ATS score — no external tool can accurately replicate a specific company\'s ATS scoring. Any website claiming to give you an "ATS score" is estimating at best. Focus on the checklist fundamentals instead.',
    },
    {
      question: 'Should I use a resume template or build from scratch?',
      answer: 'Use a clean, single-column template from Google Docs, Overleaf (LaTeX), or Canva (export as PDF). Avoid complex templates with columns, graphics, or sidebars. LaTeX templates (like Deedy, Awesome-CV) produce excellent ATS-friendly PDFs. If using Word, keep it simple: standard fonts, no text boxes, no tables for layout.',
    },
    {
      question: 'How many keywords should I include from the job description?',
      answer: 'Include the most important 10–15 keywords naturally in your summary, skills, and experience bullets. Don\'t keyword stuff — ATS and human reviewers detect this. Mirror the JD\'s terminology: if they say "React.js", use "React.js" not "React". If they say "Project Management", use that phrase. Prioritize hard skills (tools, technologies, methodologies) over soft skills.',
    },
    {
      question: 'Is PDF or Word better for ATS?',
      answer: 'PDF is generally safer for formatting preservation. Modern ATS parsers handle PDF well. However, some older systems prefer .docx. If the application portal accepts both, upload PDF. If it only accepts .docx, use that. Avoid .pages, .odt, .txt, or .rtf. Test by opening your PDF in a text editor (or copy-paste to Notepad) — if text extracts cleanly, ATS will likely read it.',
    },
  ];

  const jsonLd = ToolSchema(
    'Resume ATS Checklist',
    'Free ATS resume checklist for job seekers. 40+ point self-assessment covering format, contact info, experience, skills, keywords, and technical ATS compatibility. Includes critical vs optional items, progress tracking, and downloadable report. Disclaimer: Does not guarantee ATS score.',
    'https://yourusername.github.io/fresherkit-india/career/ats-checklist'
  );

  return (
    <>
      <SEO
        title="Resume ATS Checklist | 40+ Point Self-Assessment for Job Seekers"
        description="Free ATS resume checklist with 40+ points covering format, keywords, experience, skills, and technical compatibility. Track critical vs optional items, get downloadable report. Self-assessment guide — does not guarantee ATS score."
        canonical="/career/ats-checklist"
        jsonLd={[jsonLd, FAQSchema(faqs), WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-8 text-center">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300 text-sm font-medium mb-4">
                <AlertCircle className="w-4 h-4" />
                Self-Assessment Guide — Not an ATS Score Guarantee
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-3">Resume ATS Checklist</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                40+ point self-assessment to optimize your resume for Applicant Tracking Systems.
                Covers format, keywords, experience, skills, and technical compatibility.
                <strong className="text-amber-700 dark:text-amber-400"> Does not guarantee any ATS score or employer shortlisting.</strong>
              </p>
            </header>

            {/* Score Card */}
            <div className="card overflow-hidden mb-6">
              <div className="p-6 bg-gradient-to-r from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/20 border-b border-blue-200 dark:border-blue-800">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                  <div>
                    <div className="text-3xl font-bold text-blue-700 dark:text-blue-400">{stats.score}%</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400">Overall Score</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-navy-900 dark:text-navy-50">{stats.checked}/{stats.total}</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400">Items Passed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-red-600 dark:text-red-400">{stats.criticalChecked}/{stats.critical}</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400">Critical Passed</div>
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-green-600 dark:text-green-400">{stats.total - stats.critical - (stats.checked - stats.criticalChecked)}</div>
                    <div className="text-sm text-navy-600 dark:text-navy-400">Optional Remaining</div>
                  </div>
                </div>
                <div className="mt-4 h-2 bg-navy-200 dark:bg-navy-700 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600 transition-all duration-500" style={{ width: `${stats.score}%` }} />
                </div>
                <p className="text-xs text-navy-500 dark:text-navy-400 mt-2 text-center">
                  {stats.criticalChecked === stats.critical
                    ? '✓ All critical items passed — focus on optional improvements'
                    : `⚠ ${stats.critical - stats.criticalChecked} critical item(s) need attention — fix these first`}
                </p>
              </div>
              <div className="p-4 flex flex-wrap gap-2">
                <button onClick={checkAll} className="btn-secondary text-sm">Check All</button>
                <button onClick={resetAll} className="btn-ghost text-sm text-red-600 dark:text-red-400">Reset All</button>
                <button onClick={copyResults} className="btn-secondary text-sm flex items-center gap-2 ml-auto">
                  <Copy className="w-4 h-4" />
                  {copied ? 'Copied!' : 'Copy Report'}
                </button>
                <button onClick={downloadResults} className="btn-secondary text-sm flex items-center gap-2">
                  <Download className="w-4 h-4" />
                  Download
                </button>
              </div>
            </div>

            {/* Disclaimer Banner */}
            <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/30 border border-amber-200 dark:border-amber-800 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-sm text-amber-800 dark:text-amber-200">
                  <strong className="block mb-1">Important Disclaimer:</strong>
                  This checklist is a <strong>self-assessment guide</strong> based on general ATS best practices.
                  It does <strong>NOT</strong> simulate any specific ATS software (Workday, Greenhouse, Lever, iCIMS, Taleo, etc.),
                  does <strong>NOT</strong> calculate an "ATS score", and does <strong>NOT</strong> guarantee employer shortlisting.
                  Different ATS systems have different parsing capabilities. Always test your actual resume with free scanners
                  (Jobscan, Resume Worded, TopResume) and tailor for each specific job application.
                </div>
              </div>
            </div>

            {/* Checklist Categories */}
            <div className="space-y-4" role="list" aria-label="ATS Checklist Categories">
              {categories.map((category) => {
                const catItems = items.filter(i => i.category === category);
                const catChecked = catItems.filter(i => i.checked).length;
                const catTotal = catItems.length;
                const catCritical = catItems.filter(i => i.critical).length;
                const catCriticalChecked = catItems.filter(i => i.critical && i.checked).length;
                const isExpanded = expandedCategories[category];

                return (
                  <div key={category} className="card overflow-hidden" role="listitem">
                    <button
                      onClick={() => toggleCategory(category)}
                      className="w-full p-4 flex items-center justify-between bg-navy-50 dark:bg-navy-800/50 hover:bg-navy-100 dark:hover:bg-navy-800 transition-colors text-left"
                      aria-expanded={isExpanded}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                          {category === 'Format & Structure' && <FileText className="w-5 h-5 text-blue-600" />}
                          {category === 'Contact Information' && <Shield className="w-5 h-5 text-blue-600" />}
                          {category === 'Professional Summary' && <Lightbulb className="w-5 h-5 text-blue-600" />}
                          {category === 'Work Experience' && <Award className="w-5 h-5 text-blue-600" />}
                          {category === 'Education' && <GraduationCap className="w-5 h-5 text-blue-600" />}
                          {category === 'Skills' && <Zap className="w-5 h-5 text-blue-600" />}
                          {category === 'Projects' && <Code className="w-5 h-5 text-blue-600" />}
                          {category === 'Certifications' && <Award className="w-5 h-5 text-blue-600" />}
                          {category === 'ATS Technical' && <Search className="w-5 h-5 text-blue-600" />}
                        </div>
                        <div>
                          <h3 className="font-semibold text-navy-900 dark:text-navy-50">{category}</h3>
                          <p className="text-sm text-navy-500 dark:text-navy-400">
                            {catChecked}/{catTotal} passed {catCritical > 0 && `• ${catCriticalChecked}/${catCritical} critical`}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-2 bg-navy-200 dark:bg-navy-700 rounded-full overflow-hidden">
                          <div className="h-full bg-blue-600 transition-all duration-300" style={{ width: `${Math.round((catChecked / catTotal) * 100)}%` }} />
                        </div>
                        <ChevronRight className={`w-5 h-5 text-navy-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                      </div>
                    </button>

                    {isExpanded && (
                      <div className="p-4 space-y-3 animate-fade-in">
                        {catItems.map((item) => (
                          <label key={item.id} className="flex items-start gap-3 p-3 rounded-lg bg-white dark:bg-navy-800 border border-navy-100 dark:border-navy-700 hover:border-blue-200 dark:hover:border-blue-800 cursor-pointer transition-colors">
                            <input
                              type="checkbox"
                              checked={item.checked}
                              onChange={() => toggleItem(item.id)}
                              className="mt-1 w-5 h-5 text-blue-600 border-navy-300 rounded focus:ring-blue-500 cursor-pointer"
                              aria-label={item.title}
                            />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-navy-900 dark:text-navy-50">{item.title}</span>
                                {item.critical && (
                                  <span className="px-2 py-0.5 text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded">CRITICAL</span>
                                )}
                              </div>
                              <p className="text-sm text-navy-600 dark:text-navy-400 mt-1">{item.description}</p>
                            </div>
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Info Section */}
            <section className="mt-12 space-y-6" aria-labelledby="info-heading">
              <h2 id="info-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50">ATS Optimization Guide</h2>

              <div className="grid md:grid-cols-2 gap-6">
                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    How ATS Actually Works
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Parsing:</strong> ATS extracts text from your file (PDF/DOCX) into a database</li>
                    <li>• <strong>Sectioning:</strong> Identifies sections by standard headings (Experience, Education, Skills)</li>
                    <li>• <strong>Keyword matching:</strong> Compares extracted text against JD keywords</li>
                    <li>• <strong>Scoring:</strong> Proprietary algorithm weights matches, recency, relevance</li>
                    <li>• <strong>Ranking:</strong> Candidates ranked; top N sent to human recruiter</li>
                    <li>• <strong>Human review:</strong> Recruiter spends 6–10 seconds scanning top resumes</li>
                  </ul>
                </article>

                <article className="card-hover p-6">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                    <Info className="w-5 h-5 text-blue-600" />
                    Top 5 Reasons Resumes Fail ATS
                  </h3>
                  <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                    <li>• <strong>Multi-column layout:</strong> Text extracted in wrong order</li>
                    <li>• <strong>Graphics/icons:</strong> Become garbage characters or are ignored</li>
                    <li>• <strong>Non-standard headings:</strong> "My Journey" not recognized as Experience</li>
                    <li>• <strong>Missing keywords:</strong> JD requires "Python" but resume says "Programming"</li>
                    <li>• <strong>Headers/footers:</strong> Contact info in header missed by parser</li>
                  </ul>
                </article>
              </div>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-red-600" />
                  What This Checklist Does NOT Do
                </h3>
                <ul className="space-y-2 text-sm text-navy-600 dark:text-navy-300">
                  <li>• Does NOT connect to any employer\'s ATS system</li>
                  <li>• Does NOT calculate a proprietary ATS score (no tool can accurately do this)</li>
                  <li>• Does NOT guarantee interview calls or job offers</li>
                  <li>• Does NOT replace tailoring your resume for each specific job description</li>
                  <li>• Does NOT account for company-specific ATS configurations or custom knock-out questions</li>
                  <li>• Does NOT evaluate content quality, truthfulness, or relevance beyond formatting/keywords</li>
                </ul>
              </article>

              <article className="card-hover p-6">
                <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-3 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                  Recommended Next Steps
                </h3>
                <ol className="space-y-2 text-sm text-navy-600 dark:text-navy-300 list-decimal list-inside">
                  <li>Fix all CRITICAL items in this checklist first</li>
                  <li>Run your actual resume through Jobscan.co (free tier) or ResumeWorded.com</li>
                  <li>For each application, tailor keywords from THAT specific job description</li>
                  <li>Keep a master resume; create targeted 1-page versions per role</li>
                  <li>Test: copy resume text into Notepad — if it reads logically, ATS will likely parse it</li>
                  <li>Focus on human readability too — recruiters make the final decision</li>
                </ol>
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
                <Link to="/career/interview-prep" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Interview Preparation Guide</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Comprehensive guide for technical and behavioral interviews.</p>
                </Link>
                <Link to="/career/hr-questions" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">HR Interview Questions</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Common HR questions with sample answers and tips.</p>
                </Link>
                <Link to="/career/email-generator" className="card-hover p-5">
                  <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-2">Job Application Email Generator</h3>
                  <p className="text-sm text-navy-600 dark:text-navy-300">Generate professional emails for applications, follow-ups.</p>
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
