import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Info, Mail, Github, Linkedin, Twitter, Send, CheckCircle, AlertTriangle, Clock, MapPin, Phone, MessageSquare, Loader2 } from 'lucide-react';
import { Breadcrumbs } from '../../components/Breadcrumbs';
import { SEO, WebSiteSchema } from '../../components/SEO';
import { AdSlotTop, AdSlotBottom } from '../../components/AdSlot';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('submitting');
    setStatusMessage('');

    // Simulate form submission (in production, this would call a backend API)
    await new Promise(resolve => setTimeout(resolve, 1500));

    // For demo purposes, always succeed
    setStatus('success');
    setStatusMessage('Thank you for your message! We\'ll get back to you within 2-3 business days.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact FresherKit India',
    description: 'Get in touch with FresherKit India. Contact form, email, and social links for feedback, suggestions, and business inquiries.',
    url: 'https://yourusername.github.io/fresherkit-india/contact',
  };

  return (
    <>
      <SEO
        title="Contact Us | FresherKit India"
        description="Contact FresherKit India for feedback, suggestions, bug reports, or business inquiries. We typically respond within 2-3 business days."
        canonical="/contact"
        jsonLd={[jsonLd, WebSiteSchema()]}
      />
      <div className="min-h-screen">
        <Breadcrumbs />
        <AdSlotTop />

        <div className="container py-8">
          <div className="max-w-4xl mx-auto">
            <header className="mb-12 text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-navy-900 dark:text-navy-50 mb-4">Contact Us</h1>
              <p className="text-lg text-navy-600 dark:text-navy-300 max-w-2xl mx-auto">
                Have feedback, found a bug, or want to suggest a new tool? We'd love to hear from you.
                We typically respond within 2-3 business days.
              </p>
            </header>

            <div className="grid lg:grid-cols-2 gap-8">
              {/* Contact Form */}
              <section className="card overflow-hidden" aria-labelledby="form-heading">
                <div className="p-6 border-b border-navy-100 dark:border-navy-800 bg-navy-50 dark:bg-navy-800/50">
                  <h2 id="form-heading" className="text-xl font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-blue-600" />
                    Send a Message
                  </h2>
                </div>
                <form onSubmit={handleSubmit} className="p-6 space-y-5" noValidate>
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="Your name"
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="input"
                      placeholder="you@example.com"
                      disabled={status === 'submitting'}
                    />
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">
                      Subject <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="input"
                      disabled={status === 'submitting'}
                    >
                      <option value="">Select a topic</option>
                      <option value="bug">Bug Report / Calculator Error</option>
                      <option value="feature">Feature Request / New Tool</option>
                      <option value="content">Content Correction / Suggestion</option>
                      <option value="career">Career Guidance Question</option>
                      <option value="partnership">Partnership / Business Inquiry</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium text-navy-700 dark:text-navy-300 mb-1.5">
                      Message <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={5}
                      className="input resize-y min-h-[120px]"
                      placeholder="Describe your query, feedback, or suggestion in detail..."
                      disabled={status === 'submitting'}
                    />
                  </div>

                  {status === 'success' && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg flex items-center gap-3 animate-fade-in">
                      <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                      <p className="text-green-800 dark:text-green-200 text-sm">{statusMessage}</p>
                    </div>
                  )}

                  {status === 'error' && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center gap-3 animate-fade-in">
                      <AlertTriangle className="w-5 h-5 text-red-600 flex-shrink-0" />
                      <p className="text-red-800 dark:text-red-200 text-sm">{statusMessage}</p>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                  >
                    {status === 'submitting' && <Loader2 className="w-5 h-5 animate-spin" />}
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                    <Send className="w-4 h-4" />
                  </button>

                  <p className="text-xs text-navy-500 dark:text-navy-400 text-center">
                    By submitting, you agree to our <Link to="/privacy" className="underline hover:text-blue-600">Privacy Policy</Link>.
                    We never share your email with third parties.
                  </p>
                </form>
              </section>

              {/* Contact Info */}
              <section className="space-y-6" aria-labelledby="info-heading">
                <div className="card overflow-hidden">
                  <div className="p-6 border-b border-navy-100 dark:border-navy-800 bg-navy-50 dark:bg-navy-800/50">
                    <h2 id="info-heading" className="text-xl font-semibold text-navy-900 dark:text-navy-50 flex items-center gap-2">
                      <Info className="w-5 h-5 text-blue-600" />
                      Other Ways to Reach Us
                    </h2>
                  </div>
                  <div className="p-6 space-y-6">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Mail className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-1">Email</h3>
                        <p className="text-navy-600 dark:text-navy-400">hello@fresherkit.in</p>
                        <p className="text-sm text-navy-500 dark:text-navy-400">Best for: detailed queries, business inquiries, privacy requests</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center flex-shrink-0">
                        <Github className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-1">GitHub</h3>
                        <p className="text-navy-600 dark:text-navy-400">github.com/yourusername/fresherkit-india</p>
                        <p className="text-sm text-navy-500 dark:text-navy-400">Best for: bug reports, feature requests, code contributions</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center flex-shrink-0">
                        <Linkedin className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-1">LinkedIn</h3>
                        <p className="text-navy-600 dark:text-navy-400">linkedin.com/company/fresherkit-india</p>
                        <p className="text-sm text-navy-500 dark:text-navy-400">Best for: professional networking, career content</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center flex-shrink-0">
                        <Twitter className="w-5 h-5 text-sky-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-navy-900 dark:text-navy-50 mb-1">Twitter / X</h3>
                        <p className="text-navy-600 dark:text-navy-400">@fresherkit</p>
                        <p className="text-sm text-navy-500 dark:text-navy-400">Best for: quick questions, updates, community</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Response Times */}
                <div className="card overflow-hidden border-l-4 border-blue-500">
                  <div className="p-6">
                    <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4 flex items-center gap-2">
                      <Clock className="w-5 h-5 text-blue-600" />
                      Expected Response Times
                    </h3>
                    <ul className="space-y-3 text-sm">
                      {[
                        { type: 'Bug Reports', time: '24-48 hours', icon: AlertTriangle },
                        { type: 'Feature Requests', time: '3-5 business days', icon: Lightbulb },
                        { type: 'General Inquiries', time: '2-3 business days', icon: MessageSquare },
                        { type: 'Business/Partnership', time: '3-5 business days', icon: Briefcase },
                        { type: 'Privacy/Data Requests', time: '7 business days', icon: Shield },
                      ].map((item, idx) => (
                        <li key={idx} className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                            <item.icon className="w-4 h-4 text-blue-600" />
                          </div>
                          <div>
                            <p className="font-medium text-navy-900 dark:text-navy-50">{item.type}</p>
                            <p className="text-navy-600 dark:text-navy-400">{item.time}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* FAQ about Contact */}
                <div className="card overflow-hidden">
                  <div className="p-6">
                    <h3 className="font-semibold text-navy-900 dark:text-navy-50 mb-4">Common Questions</h3>
                    <dl className="space-y-4 text-sm">
                      <div>
                        <dt className="font-medium text-navy-900 dark:text-navy-50">Can I request a new calculator or tool?</dt>
                        <dd className="text-navy-600 dark:text-navy-400 mt-1">Absolutely! Use the "Feature Request" subject in the form above. Tell us what you need and why — we prioritize based on user demand.</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-navy-900 dark:text-navy-50">I found an error in a calculator. What should I do?</dt>
                        <dd className="text-navy-600 dark:text-navy-400 mt-1">Please use "Bug Report" subject. Include: which calculator, what inputs you used, what result you got, and what you expected. Screenshots help!</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-navy-900 dark:text-navy-50">Can I contribute content or code?</dt>
                        <dd className="text-navy-600 dark:text-navy-400 mt-1">Yes! We welcome contributions. Check our GitHub repository for contribution guidelines. Content writers, translators, and developers are all welcome.</dd>
                      </div>
                      <div>
                        <dt className="font-medium text-navy-900 dark:text-navy-50">Do you offer career counseling services?</dt>
                        <dd className="text-navy-600 dark:text-navy-400 mt-1">No, we provide self-service tools and guides only. For personalized career counseling, please consult professional career counselors or mentorship platforms.</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </section>
            </div>
          </div>

          {/* Office Info (Generic) */}
          <section className="mt-12" aria-labelledby="office-heading">
            <h2 id="office-heading" className="text-2xl font-bold text-navy-900 dark:text-navy-50 mb-6 text-center">Project Information</h2>
            <div className="card overflow-hidden max-w-2xl mx-auto">
              <div className="p-6">
                <div className="flex items-center justify-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center">
                    <Globe className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <dl className="space-y-3 text-center text-navy-700 dark:text-navy-300">
                  <div className="flex justify-center gap-4 text-sm">
                    <dt className="text-navy-500 dark:text-navy-400">Type:</dt>
                    <dd className="font-medium">Open Source Educational Platform</dd>
                  </div>
                  <div className="flex justify-center gap-4 text-sm">
                    <dt className="text-navy-500 dark:text-navy-400">License:</dt>
                    <dd className="font-medium">MIT License</dd>
                  </div>
                  <div className="flex justify-center gap-4 text-sm">
                    <dt className="text-navy-500 dark:text-navy-400">Repository:</dt>
                    <dd className="font-medium"><a href="https://github.com" target="_blank" rel="noopener noreferrer" className="underline hover:text-blue-600">GitHub</a></dd>
                  </div>
                  <div className="flex justify-center gap-4 text-sm">
                    <dt className="text-navy-500 dark:text-navy-400">Deployment:</dt>
                    <dd className="font-medium">GitHub Pages</dd>
                  </div>
                  <div className="flex justify-center gap-4 text-sm">
                    <dt className="text-navy-500 dark:text-navy-400">Tech Stack:</dt>
                    <dd className="font-medium">React, TypeScript, Tailwind CSS, Vite</dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>
        </div>

        <AdSlotBottom />
      </div>
    </>
  );
}
