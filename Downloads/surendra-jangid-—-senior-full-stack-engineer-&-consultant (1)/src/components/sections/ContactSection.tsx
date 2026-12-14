import React, { useState, useEffect } from 'react';
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Calendar,
  Clock,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { PERSONAL_INFO, DETAILED_SERVICES } from '../../data/portfolio-data.ts';
import { ContactFormData } from '../../types/portfolio.ts';
import { validateContactForm } from '../../utils/contact-validator.ts';

interface ContactSectionProps {
  initialServiceInterest?: string;
  initialBudgetRange?: string;
  initialDescription?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  initialServiceInterest = '',
  initialBudgetRange = '₹40k - ₹80k',
  initialDescription = '',
}) => {
  const [formData, setFormData] = useState<ContactFormData>({
    fullName: '',
    email: '',
    company: '',
    serviceInterest: initialServiceInterest || 'custom-web-apps',
    budgetRange: initialBudgetRange || '₹40k - ₹80k',
    timeline: 'Within 4-8 weeks',
    projectDescription: initialDescription || '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Sync props when user triggers inquiry from services or estimator
  useEffect(() => {
    if (initialServiceInterest) {
      setFormData((prev) => ({
        ...prev,
        serviceInterest: initialServiceInterest,
      }));
    }
  }, [initialServiceInterest]);

  useEffect(() => {
    if (initialBudgetRange) {
      setFormData((prev) => ({
        ...prev,
        budgetRange: initialBudgetRange,
      }));
    }
  }, [initialBudgetRange]);

  useEffect(() => {
    if (initialDescription) {
      setFormData((prev) => ({
        ...prev,
        projectDescription: initialDescription,
      }));
    }
  }, [initialDescription]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      // Send inquiry via Formspree
      const response = await fetch('https://formspree.io/f/mqpbqwld', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName,
          email: formData.email,
          company: formData.company || 'N/A',
          service: formData.serviceInterest,
          budget: formData.budgetRange,
          timeline: formData.timeline,
          message: formData.projectDescription,
          to: PERSONAL_INFO.email,
        }),
      });

      if (response.ok) {
        setIsSubmitting(false);
        setSubmitted(true);
        setSubmitError(null);
      } else {
        throw new Error('Formspree rejected submission');
      }
    } catch (err) {
      console.error('Email send error:', err);
      setIsSubmitting(false);
      setSubmitError(
        'Email service not yet verified. Please check your Gmail for a Formspree confirmation link, or use the fallback below.'
      );
      // Fallback: open mailto: so user can still send manually
      const subject = encodeURIComponent(
        `Project Inquiry: ${formData.serviceInterest} — ${formData.fullName}`
      );
      const body = encodeURIComponent(
        `Name: ${formData.fullName}\n` +
        `Email: ${formData.email}\n` +
        `Company: ${formData.company || 'N/A'}\n` +
        `Service: ${formData.serviceInterest}\n` +
        `Budget: ${formData.budgetRange}\n` +
        `Timeline: ${formData.timeline}\n\n` +
        `Details:\n${formData.projectDescription}\n\n—\nSent from Surendra Jangid's Portfolio`
      );
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      company: '',
      serviceInterest: 'custom-web-apps',
      budgetRange: '₹40k - ₹80k',
      timeline: 'Within 4-8 weeks',
      projectDescription: '',
    });
    setErrors({});
  };

  return (
    <section id="contact" className="py-20 lg:py-28 border-b border-slate-800/80 bg-[#080f24]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="space-y-3 max-w-2xl pb-8 border-b border-slate-800/60">
          <div className="text-xs font-semibold text-sky-400 tracking-wide uppercase">
            Let’s Build Together
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            Start a project or book a technical consultation.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Have a project in mind, an existing system to optimize, or an architectural audit to conduct? Send over your goals and I’ll reply within 24 business hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Info Column: Direct Channels & Fast SLA */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-[#0c152e] border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-6">
              <h3 className="text-base font-bold text-white tracking-wide">
                Direct Contact Channels
              </h3>

              <div className="space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-colors group cursor-pointer"
                >
                  <Mail className="w-5 h-5 text-sky-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Direct Email</div>
                    <div className="text-sm font-medium text-white group-hover:text-sky-300 transition-colors">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </a>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Clock className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Response SLA</div>
                    <div className="text-sm font-medium text-white">
                      Guaranteed within 24 hours
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3 p-3 rounded-xl bg-slate-900/80 border border-slate-800">
                  <Calendar className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-slate-400">Timezone Availability</div>
                    <div className="text-sm font-medium text-white">
                      IST (UTC+5:30) · US &amp; EU Overlap
                    </div>
                  </div>
                </div>
              </div>

              {/* Discovery Call Prompt */}
              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-sky-400 font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>Prefer a face-to-face discussion?</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Book a direct 30-minute Google Meet discovery call to discuss high-level architecture, milestones, and scope.
                </p>
                <a
                  href={`mailto:${PERSONAL_INFO.email}?subject=Technical%20Discovery%20Call%20Request`}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-xs font-semibold text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors border border-slate-700 cursor-pointer"
                >
                  <span>Request Calendar Invite</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-[#0b142c] border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl">
              {submitted ? (
                <div className="py-12 text-center space-y-5 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mx-auto text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      Project Inquiry Received!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      Thank you for reaching out, <strong className="text-white">{formData.fullName}</strong>. I’ve received your details and will review your requirements and reach out within 24 hours.
                    </p>
                  </div>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${formData.serviceInterest} (${formData.fullName})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.fullName}\nCompany: ${formData.company || 'N/A'}\nService: ${formData.serviceInterest}\nBudget: ${formData.budgetRange}\nTimeline: ${formData.timeline}\n\nDetails:\n${formData.projectDescription}`
                      )}`}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      Send Another Inquiry
                    </button>
                  </div>
                </div>
              ) : submitError ? (
                <div className="py-12 text-center space-y-4 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto text-rose-400">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-white">
                      Email Service Needs Setup
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                      {submitError}
                    </p>
                  </div>
                  <div className="pt-4 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(
                        `Project Inquiry: ${formData.serviceInterest} (${formData.fullName})`
                      )}&body=${encodeURIComponent(
                        `Name: ${formData.fullName}\nCompany: ${formData.company || 'N/A'}\nService: ${formData.serviceInterest}\nBudget: ${formData.budgetRange}\nTimeline: ${formData.timeline}\n\nDetails:\n${formData.projectDescription}`
                      )}`}
                      className="px-5 py-2.5 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 rounded-lg transition-colors inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Send via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-5 py-2.5 text-xs font-semibold text-slate-200 bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      Try Again
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Full Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="fullName" className="text-xs font-semibold text-slate-300">
                        Full Name <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Alex Mercer"
                        className={`w-full px-3.5 py-3 text-xs bg-slate-900 border rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 min-h-[44px] ${
                          errors.fullName
                            ? 'border-rose-500 focus:ring-rose-500'
                            : 'border-slate-800 focus:ring-sky-500'
                        }`}
                      />
                      {errors.fullName && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-xs font-semibold text-slate-300">
                        Work Email <span className="text-rose-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className={`w-full px-3.5 py-3 text-xs bg-slate-900 border rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 min-h-[44px] ${
                          errors.email
                            ? 'border-rose-500 focus:ring-rose-500'
                            : 'border-slate-800 focus:ring-sky-500'
                        }`}
                      />
                      {errors.email && (
                        <p className="text-[11px] text-rose-400 flex items-center gap-1">
                          <AlertCircle className="w-3 h-3" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Company / Website */}
                    <div className="space-y-1.5">
                      <label htmlFor="company" className="text-xs font-semibold text-slate-300">
                        Company / Organization (Optional)
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="Company or website link"
                        className="w-full px-3.5 py-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[44px]"
                      />
                    </div>

                    {/* Service Interest */}
                    <div className="space-y-1.5">
                      <label htmlFor="serviceInterest" className="text-xs font-semibold text-slate-300">
                        Primary Service Interest <span className="text-rose-400">*</span>
                      </label>
                      <select
                        id="serviceInterest"
                        name="serviceInterest"
                        value={formData.serviceInterest}
                        onChange={handleChange}
                        className="w-full px-3.5 py-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[44px]"
                      >
                        <option value="custom-web-apps">Custom Web Applications</option>
                        <option value="ecommerce">Modern E-Commerce Solutions</option>
                        <option value="landing-pages">High-Impact Landing Pages</option>
                        <option value="api-development">Scalable API & Microservices</option>
                        <option value="performance-optimization">Performance & Web Vitals</option>
                        <option value="database-design">Database Architecture</option>
                        <option value="technical-audits">Full-Stack Technical Audit</option>
                        <option value="architecture-review">Cloud Architecture Advisory</option>
                        <option value="code-review">Code Review & Mentorship</option>
                      </select>
                    </div>
                  </div>

                  {/* Budget & Timeline */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="budgetRange" className="text-xs font-semibold text-slate-300">
                        Target Budget Bracket (INR)
                      </label>
                      <select
                        id="budgetRange"
                        name="budgetRange"
                        value={formData.budgetRange}
                        onChange={handleChange}
                        className="w-full px-3.5 py-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[44px]"
                      >
                        <option value="discuss">Discuss pricing after scoping</option>
                        <option value="₹25k - ₹50k">₹25,000 - ₹50,000</option>
                        <option value="₹50k - ₹1L">₹50,000 - ₹1,00,000</option>
                        <option value="₹1L - ₹2.5L">₹1,00,000 - ₹2,50,000</option>
                        <option value="₹2.5L+">₹2,50,000+ (Enterprise)</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="timeline" className="text-xs font-semibold text-slate-300">
                        Target Timeline
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-3.5 py-3 text-xs bg-slate-900 border border-slate-800 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-sky-500 min-h-[44px]"
                      >
                        <option value="Immediately (Next 1-2 weeks)">Immediately (Next 1-2 weeks)</option>
                        <option value="Within 4-8 weeks">Within 4-8 weeks</option>
                        <option value="Next Quarter (Flexible)">Next Quarter (Flexible)</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Description */}
                  <div className="space-y-1.5">
                    <label htmlFor="projectDescription" className="text-xs font-semibold text-slate-300">
                      Project Goals & Context <span className="text-rose-400">*</span>
                    </label>
                    <textarea
                      id="projectDescription"
                      name="projectDescription"
                      rows={4}
                      required
                      value={formData.projectDescription}
                      onChange={handleChange}
                      placeholder="Briefly describe what you're building, key technical challenges, or existing pain points..."
                      className={`w-full px-3.5 py-3 text-xs bg-slate-900 border rounded-lg text-white placeholder:text-slate-600 focus:outline-none focus:ring-2 min-h-[44px] ${
                        errors.projectDescription
                          ? 'border-rose-500 focus:ring-rose-500'
                          : 'border-slate-800 focus:ring-sky-500'
                      }`}
                    />
                    {errors.projectDescription && (
                      <p className="text-[11px] text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" />
                        <span>{errors.projectDescription}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 px-4 text-xs font-semibold text-white bg-sky-600 hover:bg-sky-500 disabled:bg-sky-800 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer focus-visible:ring-2 focus-visible:ring-sky-400"
                    >
                      {isSubmitting ? (
                        <span>Validating and sending...</span>
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5" />
                          <span>Submit Project Inquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
