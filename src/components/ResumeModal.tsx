import React from 'react';
import {
  X,
  Download,
  Printer,
  FileText,
  CheckCircle2,
  Briefcase,
  GraduationCap,
  Award,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO, EXPERIENCE_DATA, EDUCATION_DATA, CERTIFICATIONS_DATA } from '../data/portfolioData';
import { analytics } from '../services/analytics';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handleDownload = () => {
    // 1. Trigger GA4 event
    analytics.trackResumeDownload('Shazad_Patel_Digital_Marketing_Resume.pdf');

    // 2. Trigger celebratory confetti
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {
      // ignore
    }

    // 3. Trigger print / save as PDF
    window.print();
  };

  return (
    <div
      id="resume-view-modal"
      className="fixed inset-0 z-50 overflow-y-auto bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200"
      onClick={e => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl bg-[#0D0E15] border border-violet-500/30 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Modal Header Bar */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#12131C] border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-violet-600/20 border border-violet-500/30 flex items-center justify-center text-violet-300">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-display font-bold text-white block">
                Shazad Patel — Verified Resume (PDF)
              </span>
              <span className="text-[10px] font-mono text-violet-400">
                GA4 event tracked: resume_download
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              id="resume-modal-download-btn"
              onClick={handleDownload}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white text-xs font-semibold shadow-md transition-all cursor-pointer"
            >
              <Download className="w-4 h-4 text-violet-200" />
              <span>Download / Print PDF</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Resume Paper Canvas */}
        <div className="overflow-y-auto p-4 sm:p-8 bg-[#090A0E]">
          <div
            id="printable-resume-sheet"
            className="max-w-3xl mx-auto bg-white text-[#1A1A1A] p-8 sm:p-12 rounded-2xl shadow-xl space-y-8 font-sans"
          >
            {/* Resume Header */}
            <div className="border-b-2 border-[#1A1A1A] pb-6">
              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#1A1A1A]">
                SHAZAD PATEL
              </h1>
              <div className="text-base font-bold text-violet-700 mt-1">
                Digital Marketing Student & Creative Thinker | BBA Final Year (2026)
              </div>
              <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#1A1A1A]/70 mt-3 font-mono">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-violet-600" />
                  {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-violet-600" />
                  {PERSONAL_INFO.location}
                </span>
                <span>• LinkedIn: linkedin.com/in/shazadpatel</span>
              </div>
            </div>

            {/* Career Summary */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-2 border-b border-[#1A1A1A]/10 pb-1">
                PROFESSIONAL SUMMARY
              </h2>
              <p className="text-sm text-[#1A1A1A]/80 leading-relaxed">
                Analytical, creative, and results-driven 3rd-Year BBA student with hands-on agency internship experience at <strong>Synergy PR</strong> in digital brand reputation, social listening, and competitor Share of Voice benchmarking. Experienced in designing end-to-end multi-channel marketing campaigns, moment-marketing playbooks, and Google Analytics 4 performance tracking. Peak academic performance of <strong>9.36 SGPA</strong>.
              </p>
            </div>

            {/* Experience */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-3 border-b border-[#1A1A1A]/10 pb-1">
                PROFESSIONAL EXPERIENCE
              </h2>
              <div className="space-y-4">
                {EXPERIENCE_DATA.map(exp => (
                  <div key={exp.id} className="space-y-1.5">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                      <div className="font-bold text-[#1A1A1A]">
                        {exp.role} <span className="text-violet-700 font-semibold">— {exp.company}</span>
                      </div>
                      <span className="text-xs font-semibold text-[#1A1A1A]/60">
                        {exp.period} | {exp.location}
                      </span>
                    </div>
                    <ul className="list-disc list-outside ml-4 text-xs text-[#1A1A1A]/80 space-y-1">
                      {exp.responsibilities.slice(0, 4).map((resp, idx) => (
                        <li key={idx}>{resp}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Education */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-3 border-b border-[#1A1A1A]/10 pb-1">
                EDUCATION & ACADEMIC STANDING
              </h2>
              <div className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-sm">
                  <div className="font-bold text-[#1A1A1A]">
                    {EDUCATION_DATA.degree}
                  </div>
                  <span className="text-xs font-semibold text-[#1A1A1A]/60">
                    Expected: {EDUCATION_DATA.expectedGraduation}
                  </span>
                </div>
                <div className="text-xs text-[#1A1A1A]/70 font-medium">
                  {EDUCATION_DATA.institution} • Specialization: {EDUCATION_DATA.specialization}
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-semibold text-[#1A1A1A] pt-1">
                  <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-[#1A1A1A]/10">
                    Semester 1 SGPA: <strong className="text-violet-700">9.36</strong> (Top 3% Cohort Rank)
                  </span>
                  <span className="bg-slate-100 px-2.5 py-1 rounded-md border border-[#1A1A1A]/10">
                    Semester 2 SGPA: <strong className="text-violet-700">8.91</strong> (Honors Distinction)
                  </span>
                </div>
              </div>
            </div>

            {/* Core Skills & Tools */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-2 border-b border-[#1A1A1A]/10 pb-1">
                  MARKETING COMPETENCIES
                </h2>
                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed">
                  Digital PR & Brand Reputation, Social Listening, Google Analytics 4 (GA4), Search Engine Optimization (SEO), Moment Marketing, Content Strategy, Influencer Outreach, Consumer Research.
                </p>
              </div>
              <div>
                <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-2 border-b border-[#1A1A1A]/10 pb-1">
                  TOOLS & PLATFORMS
                </h2>
                <p className="text-xs text-[#1A1A1A]/80 leading-relaxed">
                  Canva Pro, Meta Business Suite, Google Ads, Adobe Premiere Pro, Adobe After Effects, VN Editor, Figma, Mailchimp, HubSpot, Google Trends & Sheets.
                </p>
              </div>
            </div>

            {/* Certifications */}
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-violet-700 mb-2 border-b border-[#1A1A1A]/10 pb-1">
                KEY CERTIFICATIONS
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-[#1A1A1A]/80">
                {CERTIFICATIONS_DATA.map(cert => (
                  <div key={cert.id} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-violet-600" />
                    <span><strong>{cert.title}</strong> — {cert.issuingOrg}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>

        {/* Footer info */}
        <div className="px-6 py-3 bg-[#12131C] border-t border-white/10 text-xs text-slate-400 flex items-center justify-between">
          <span className="font-mono">GA4 Telemetry: <code className="text-violet-400">resume_download</code></span>
          <button
            onClick={onClose}
            className="text-slate-300 hover:text-white font-semibold cursor-pointer"
          >
            Close Viewer
          </button>
        </div>

      </div>
    </div>
  );
};
