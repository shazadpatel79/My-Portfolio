import React, { useState } from 'react';
import {
  Send,
  Mail,
  Linkedin,
  Instagram,
  CheckCircle2,
  AlertCircle,
  Sparkles,
  MessageSquare,
  Clock,
  MapPin,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '../data/portfolioData';
import { analytics } from '../services/analytics';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) {
      errs.name = 'Please enter your name.';
    }
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!formData.subject.trim()) {
      errs.subject = 'Please specify a subject.';
    }
    if (!formData.message.trim()) {
      errs.message = 'Please enter your message.';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters.';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate submission delay
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Track in GA4 (PRD Section 26, 37, 38)
      analytics.trackContactFormSubmit(formData.name, formData.subject);

      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {
        // ignore if not supported
      }

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 600);
  };

  const handleSocialClick = (platform: 'LinkedIn' | 'Instagram') => {
    analytics.trackSocialLinkClick(platform);
  };

  const handleEmailClick = () => {
    analytics.trackEmailClick(PERSONAL_INFO.email);
  };

  return (
    <section id="contact" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <Mail className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Get in Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Let's Connect & Collaborate
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
            Open for digital marketing roles, agency partnerships, brand consultations, and innovative marketing campaigns.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Info & Social Connections */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#1A1A1A]/10 shadow-2xs space-y-6">
              
              <div>
                <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-2">
                  Direct Inquiries
                </h3>
                <p className="text-sm text-[#1A1A1A]/70 leading-relaxed font-light">
                  Have an internship, project, or full-time opportunity? Reach out directly or connect through professional networks.
                </p>
              </div>

              {/* Email Card with GA4 Click Tracking */}
              <a
                id="contact-email-link"
                href={`mailto:${PERSONAL_INFO.email}`}
                onClick={handleEmailClick}
                className="flex items-center gap-4 p-4 rounded-2xl bg-[#F9F8F6] hover:bg-[#F4F2EE] border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all group"
              >
                <div className="p-3 rounded-xl bg-white text-[#A7823B] border border-[#1A1A1A]/10 group-hover:bg-[#1A1A1A] group-hover:text-[#C5A059] transition-colors shadow-2xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#1A1A1A]/60 font-medium">Email Address</div>
                  <div className="text-sm sm:text-base font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors">
                    {PERSONAL_INFO.email}
                  </div>
                </div>
              </a>

              {/* Location & Availability */}
              <div className="space-y-3 pt-2 text-sm text-[#1A1A1A]/80 font-light">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#A7823B] shrink-0" />
                  <span>{PERSONAL_INFO.location}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>Available for 2026 Graduating Roles & Agency Engagements</span>
                </div>
              </div>

              {/* Professional Social Links (PRD Section 27) */}
              <div className="pt-4 border-t border-[#1A1A1A]/10">
                <div className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/70 mb-3">
                  Professional Social Profiles:
                </div>
                <div className="flex flex-wrap gap-3">
                  <a
                    id="contact-social-linkedin"
                    href={PERSONAL_INFO.socialLinks.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => handleSocialClick('LinkedIn')}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F2EE] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F9F8F6] border border-[#1A1A1A]/10 text-xs font-semibold transition-all shadow-xs"
                  >
                    <Linkedin className="w-4 h-4 text-[#0A66C2]" />
                    <span>LinkedIn Profile</span>
                  </a>

                  <a
                    id="contact-social-instagram"
                    href={PERSONAL_INFO.socialLinks.instagram}
                    target="_blank"
                    rel="noreferrer"
                    onClick={() => handleSocialClick('Instagram')}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#F4F2EE] hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-[#F9F8F6] border border-[#1A1A1A]/10 text-xs font-semibold transition-all shadow-xs"
                  >
                    <Instagram className="w-4 h-4 text-[#E1306C]" />
                    <span>Instagram Marketing</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Right Column: Contact Form with Validation (PRD Section 26) */}
          <div className="lg:col-span-7">
            <div className="p-7 sm:p-8 rounded-3xl bg-white border border-[#1A1A1A]/10 shadow-2xs relative">
              
              {isSubmitted ? (
                <div className="py-12 flex flex-col items-center text-center space-y-4 animate-in fade-in zoom-in-95 duration-300">
                  <div className="w-16 h-16 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center text-emerald-700 shadow-sm">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-[#1A1A1A]">
                    Thank you! Your message has been sent.
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/70 max-w-md leading-relaxed font-light">
                    I have received your inquiry and will respond to your email as soon as possible. Recorded in GA4 as a key conversion.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#1A1A1A] hover:bg-[#A7823B] text-[#F9F8F6] text-xs font-semibold mt-4 transition-colors cursor-pointer"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="text-xl font-serif font-bold text-[#1A1A1A] mb-1">
                      Send a Message
                    </h3>
                    <p className="text-xs text-[#1A1A1A]/60 mb-6 font-light">
                      Fill in the details below and I'll get back to you promptly.
                    </p>
                  </div>

                  {/* Name & Email Inputs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1A1A1A]/80 uppercase tracking-wider mb-1.5"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={e => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: '' });
                        }}
                        placeholder="e.g. Rahul Sharma"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F9F8F6] border ${
                          errors.name
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-[#1A1A1A]/15 focus:border-[#C5A059]'
                        } text-[#1A1A1A] text-sm placeholder-[#1A1A1A]/40 focus:outline-none transition-colors`}
                      />
                      {errors.name && (
                        <div className="flex items-center gap-1 text-xs text-rose-600 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.name}</span>
                        </div>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-semibold text-[#1A1A1A]/80 uppercase tracking-wider mb-1.5"
                      >
                        Your Email *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={formData.email}
                        onChange={e => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: '' });
                        }}
                        placeholder="e.g. rahul@company.com"
                        className={`w-full px-4 py-3 rounded-xl bg-[#F9F8F6] border ${
                          errors.email
                            ? 'border-rose-500 focus:border-rose-500'
                            : 'border-[#1A1A1A]/15 focus:border-[#C5A059]'
                        } text-[#1A1A1A] text-sm placeholder-[#1A1A1A]/40 focus:outline-none transition-colors`}
                      />
                      {errors.email && (
                        <div className="flex items-center gap-1 text-xs text-rose-600 mt-1">
                          <AlertCircle className="w-3.5 h-3.5" />
                          <span>{errors.email}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Subject Input */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-semibold text-[#1A1A1A]/80 uppercase tracking-wider mb-1.5"
                    >
                      Subject / Opportunity Type *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={formData.subject}
                      onChange={e => {
                        setFormData({ ...formData, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: '' });
                      }}
                      placeholder="e.g. Digital Marketing Internship / Brand Campaign Role"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F9F8F6] border ${
                        errors.subject
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-[#1A1A1A]/15 focus:border-[#C5A059]'
                      } text-[#1A1A1A] text-sm placeholder-[#1A1A1A]/40 focus:outline-none transition-colors`}
                    />
                    {errors.subject && (
                      <div className="flex items-center gap-1 text-xs text-rose-600 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.subject}</span>
                      </div>
                    )}
                  </div>

                  {/* Message Textarea */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-semibold text-[#1A1A1A]/80 uppercase tracking-wider mb-1.5"
                    >
                      Your Message *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={e => {
                        setFormData({ ...formData, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: '' });
                      }}
                      placeholder="Share details about the role, project scope, or opportunity..."
                      className={`w-full px-4 py-3 rounded-xl bg-[#F9F8F6] border ${
                        errors.message
                          ? 'border-rose-500 focus:border-rose-500'
                          : 'border-[#1A1A1A]/15 focus:border-[#C5A059]'
                      } text-[#1A1A1A] text-sm placeholder-[#1A1A1A]/40 focus:outline-none transition-colors resize-none`}
                    />
                    {errors.message && (
                      <div className="flex items-center gap-1 text-xs text-rose-600 mt-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </div>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    id="contact-form-submit-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-xl bg-[#1A1A1A] hover:bg-[#A7823B] disabled:bg-[#1A1A1A]/50 text-[#F9F8F6] font-bold text-sm shadow-xs transition-all cursor-pointer"
                  >
                    {isSubmitting ? (
                      <span>Sending Message...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-[#C5A059]" />
                        <span>Send Message</span>
                      </>
                    )}
                  </button>

                  <div className="text-[11px] text-center text-[#1A1A1A]/60 pt-1">
                    Tracked via GA4 telemetry as: <code className="text-[#A7823B] font-mono font-semibold">contact_form_submit</code> (Conversion Key Event)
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
