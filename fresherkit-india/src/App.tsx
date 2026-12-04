import { Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import NotFound from './pages/NotFound';

// Calculator pages
import { SalaryCalculator } from './pages/calculators/SalaryCalculator';
import { CTCToInHandCalculator } from './pages/calculators/CTCToInHandCalculator';
import { EMICalculator } from './pages/calculators/EMICalculator';
import { PercentageCalculator } from './pages/calculators/PercentageCalculator';
import { CGPAConverter } from './pages/calculators/CGPAConverter';
import { AgeCalculator } from './pages/calculators/AgeCalculator';
import { DateDifferenceCalculator } from './pages/calculators/DateDifferenceCalculator';

// Career pages
import { ATSChecklist } from './pages/career/ATSChecklist';
import { InterviewPrepGuide } from './pages/career/InterviewPrepGuide';
import { HRInterviewQuestions } from './pages/career/HRInterviewQuestions';
import { EmailGenerator } from './pages/career/EmailGenerator';
import { FresherSalaryInfo } from './pages/career/FresherSalaryInfo';

// Practice pages
import { AptitudePractice } from './pages/practice/AptitudePractice';
import { LogicalReasoningPractice } from './pages/practice/LogicalReasoningPractice';
import { EnglishGrammarPractice } from './pages/practice/EnglishGrammarPractice';
import { MathematicsPractice } from './pages/practice/MathematicsPractice';

// Legal pages
import { About } from './pages/legal/About';
import { Contact } from './pages/legal/Contact';
import { Privacy } from './pages/legal/Privacy';
import { Terms } from './pages/legal/Terms';
import { Disclaimer } from './pages/legal/Disclaimer';
import { Sitemap } from './pages/legal/Sitemap';

// Homepage
import { HomePage } from './pages/HomePage';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<HomePage />} />

        {/* Calculators */}
        <Route path="calculators/salary" element={<SalaryCalculator />} />
        <Route path="calculators/ctc-to-inhand" element={<CTCToInHandCalculator />} />
        <Route path="calculators/emi" element={<EMICalculator />} />
        <Route path="calculators/percentage" element={<PercentageCalculator />} />
        <Route path="calculators/cgpa" element={<CGPAConverter />} />
        <Route path="calculators/age" element={<AgeCalculator />} />
        <Route path="calculators/date-difference" element={<DateDifferenceCalculator />} />

        {/* Career */}
        <Route path="career/ats-checklist" element={<ATSChecklist />} />
        <Route path="career/interview-prep" element={<InterviewPrepGuide />} />
        <Route path="career/hr-questions" element={<HRInterviewQuestions />} />
        <Route path="career/email-generator" element={<EmailGenerator />} />
        <Route path="career/fresher-salary" element={<FresherSalaryInfo />} />

        {/* Practice */}
        <Route path="practice/aptitude" element={<AptitudePractice />} />
        <Route path="practice/logical-reasoning" element={<LogicalReasoningPractice />} />
        <Route path="practice/english-grammar" element={<EnglishGrammarPractice />} />
        <Route path="practice/mathematics" element={<MathematicsPractice />} />

        {/* Legal */}
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="terms" element={<Terms />} />
        <Route path="disclaimer" element={<Disclaimer />} />
        <Route path="sitemap" element={<Sitemap />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

export default App;
