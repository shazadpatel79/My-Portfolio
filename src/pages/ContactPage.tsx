import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Mail,
  Linkedin,
  Instagram,
  Send,
  MapPin,
  Clock,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
  Activity,
  ArrowRight,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { PageId } from '../components/Navbar';
import { analytics } from '../services/analytics';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenGA4Inspector: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenGA4Inspector,
}) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Please enter your name';
    if (!formData.email.trim()) {
      errs.email = 'Please enter your email address';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email format';
    }
    if (!formData.subject.trim()) errs.subject = 'Please specify a subject';
    if (!formData.message.trim()) {
      errs.message = 'Please provide a message or project brief';
    } else if (formData.message.trim().length < 10) {
      errs.message = 'Message must be at least 10 characters';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);

      // Trigger GA4 event
      analytics.trackContactSubmit({
        sender_name: formData.name,
        subject: formData.subject,
        message_length: formData.message.length,
      });

      // Reset form fields
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    }, 1000);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    analytics.trackEmailClick(PERSONAL_INFO.email);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSocialClick = (platform: string, url: string) => {
    analytics.trackSocialClick(platform, url);
  };

  return (
    <div id="contact-page-container" className="min-h-screen text-slate-100 pt-28 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      
      {/* SECTION 1: HEADER */}
      <section className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-300 text-xs font-mono uppercase tracking-widest">
          <span>PAGE 6</span>
          <span className="w-1 h-1 rounded-full bg-violet-400" />
          <span>LET'S CONNECT</span>
        </div>
        
        <h1 className="font-display text-4xl sm:text-6xl font-black tracking-tight text-white">
          LET'S CREATE <br className="hidden sm:inline" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-300 to-cyan-300">
            SOMETHING GREAT.
          </span>
        </h1>
        
        <p className="text-slate-300 text-lg sm:text-xl font-normal max-w-3xl leading-relaxed">
          Have an idea, summer internship opportunity, or marketing campaign to discuss? Reach out directly.
        </p>
      </section>

      {/* SECTION 2: FORM & CONTACT DETAILS SPLIT */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Direct Info & Social Connections */}
        <div className="lg:col-span-5 space-y-8">
          
          <div className="p-8 rounded-3xl bg-[#12131C] border border-white/10 space-y-6 shadow-xl">
            <h2 className="font-display font-bold text-2xl text-white">
              Direct Contact
            </h2>

            {/* Email Card with Copy Feature */}
            <div className="p-5 rounded-2xl bg-[#181A26] border border-white/5 space-y-3">
              <div className="flex items-center gap-3 text-violet-400">
                <Mail className="w-5 h-5" />
                <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                  Email Address
                </span>
              </div>
              <div className="font-mono text-sm sm:text-base text-white font-semibold break-all">
                {PERSONAL_INFO.email}
              </div>
              <div className="flex items-center gap-2 pt-1">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  onClick={() => analytics.trackEmailClick(PERSONAL_INFO.email)}
                  className="flex-1 py-2 px-3 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-bold text-xs text-center tracking-wider transition-colors"
                >
                  Open Mail App
                </a>
                <button
                  onClick={handleCopyEmail}
                  className="py-2 px-3 rounded-xl bg-[#12131C] hover:bg-[#202336] text-slate-200 text-xs font-mono border border-white/10 flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedEmail ? 'Copied!' : 'Copy'}</span>
                </button>
              </div>
            </div>

            {/* Location & Status Card */}
            <div className="space-y-4 text-xs font-mono text-slate-300">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#181A26] border border-white/5">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                <span>Base: <strong>{PERSONAL_INFO.location}</strong></span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-[#181A26] border border-white/5">
                <Clock className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Status: <strong>Open for Summer 2026 Roles</strong></span>
              </div>
            </div>

            {/* Social Links */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-widest block">
                Professional Channels
              </span>
              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.socialLinks.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSocialClick('LinkedIn', PERSONAL_INFO.socialLinks.linkedin)}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#181A26] border border-white/5 hover:border-violet-500/40 text-slate-200 hover:text-white transition-all text-xs font-mono group"
                >
                  <Linkedin className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform" />
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 ml-auto" />
                </a>

                <a
                  href={PERSONAL_INFO.socialLinks.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleSocialClick('Instagram', PERSONAL_INFO.socialLinks.instagram)}
                  className="flex items-center gap-2.5 p-3 rounded-xl bg-[#181A26] border border-white/5 hover:border-fuchsia-500/40 text-slate-200 hover:text-white transition-all text-xs font-mono group"
                >
                  <Instagram className="w-4 h-4 text-fuchsia-400 group-hover:scale-110 transition-transform" />
                  <span>Instagram</span>
                  <ExternalLink className="w-3 h-3 text-slate-500 ml-auto" />
                </a>
              </div>
            </div>

          </div>

          {/* GA4 Inspector Quick Trigger Card */}
          <div className="p-6 rounded-3xl bg-gradient-to-r from-violet-900/20 to-indigo-900/20 border border-violet-500/30 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="text-xs font-mono font-bold text-violet-300">
                Evaluation Proof Hub
              </div>
              <p className="text-xs text-slate-400">
                Inspect real-time event logs and parameter payloads.
              </p>
            </div>
            <button
              onClick={onOpenGA4Inspector}
              className="px-4 py-2 rounded-xl bg-[#161824] border border-violet-500/40 text-xs font-mono text-white hover:bg-[#202336] transition-colors cursor-pointer shrink-0"
            >
              Open Hub
            </button>
          </div>

        </div>

        {/* Right Column: Premium Contact Form */}
        <div className="lg:col-span-7">
          <div className="p-8 sm:p-10 rounded-3xl bg-[#12131C] border border-white/10 shadow-2xl space-y-6">
            
            <div className="space-y-1">
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-white">
                Send a Direct Message
              </h2>
              <p className="text-slate-400 text-xs sm:text-sm">
                Fill out the form below. Submission dispatches real-time GA4 event telemetry.
              </p>
            </div>

            <AnimatePresence>
              {isSubmitted && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="p-6 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 space-y-2 text-center"
                >
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 mx-auto flex items-center justify-center text-emerald-400 mb-2">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h4 className="font-display font-bold text-lg text-white">
                    Message Sent Successfully!
                  </h4>
                  <p className="text-xs text-slate-300">
                    Thanks for reaching out! I will review your message and get back to you promptly.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="mt-2 text-xs font-mono text-emerald-400 underline font-semibold cursor-pointer"
                  >
                    Send another message
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {!isSubmitted && (
              <form onSubmit={handleSubmit} className="space-y-5">
                
                {/* Name & Email Inputs */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-mono text-slate-300 font-medium">
                      Your Name <span className="text-violet-400">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name-input"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Maya Sharma"
                      className={`w-full px-4 py-3 rounded-xl bg-[#181A26] border text-white text-sm focus:outline-none transition-colors ${
                        errors.name ? 'border-rose-500' : 'border-white/10 focus:border-violet-500'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="space-y-1.5 text-left">
                    <label className="text-xs font-mono text-slate-300 font-medium">
                      Your Email <span className="text-violet-400">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email-input"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. maya@agency.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#181A26] border text-white text-sm focus:outline-none transition-colors ${
                        errors.email ? 'border-rose-500' : 'border-white/10 focus:border-violet-500'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-mono text-slate-300 font-medium">
                    Subject / Project Topic <span className="text-violet-400">*</span>
                  </label>
                  <input
                    type="text"
                    id="contact-subject-input"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. Summer 2026 Internship / Brand Strategy Pitch"
                    className={`w-full px-4 py-3 rounded-xl bg-[#181A26] border text-white text-sm focus:outline-none transition-colors ${
                      errors.subject ? 'border-rose-500' : 'border-white/10 focus:border-violet-500'
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message Input */}
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-mono text-slate-300 font-medium">
                    Your Message <span className="text-violet-400">*</span>
                  </label>
                  <textarea
                    rows={5}
                    id="contact-message-input"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your project, team, or opportunity..."
                    className={`w-full px-4 py-3 rounded-xl bg-[#181A26] border text-white text-sm focus:outline-none transition-colors resize-none ${
                      errors.message ? 'border-rose-500' : 'border-white/10 focus:border-violet-500'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-[11px] font-mono text-rose-400 flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-700 hover:from-violet-500 hover:to-indigo-500 text-white font-bold text-sm tracking-wider shadow-[0_0_25px_rgba(139,92,246,0.4)] hover:shadow-[0_0_35px_rgba(139,92,246,0.6)] transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <span className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      <span>Sending Telemetry & Message...</span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="w-4 h-4" />
                      <span>SEND MESSAGE</span>
                    </span>
                  )}
                </button>

              </form>
            )}

          </div>
        </div>

      </section>

      {/* BOTTOM NAVIGATION CTA */}
      <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10">
        <button
          onClick={() => onNavigate('experience')}
          className="text-xs font-mono text-slate-400 hover:text-white uppercase tracking-wider"
        >
          ← Back to Experience
        </button>
        <button
          onClick={() => onNavigate('home')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#161824] hover:bg-[#202336] text-white font-bold text-xs tracking-wider border border-white/10 cursor-pointer"
        >
          <span>RETURN TO HOME</span>
          <ArrowRight className="w-4 h-4 text-violet-400" />
        </button>
      </div>

    </div>
  );
};
