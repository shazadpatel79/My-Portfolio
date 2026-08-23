import React, { useState } from 'react';
import {
  Award,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  Calendar,
  X,
  Sparkles,
} from 'lucide-react';
import { CERTIFICATIONS_DATA } from '../data/portfolioData';
import { Certification } from '../types';
import { analytics } from '../services/analytics';

export const Certifications: React.FC = () => {
  const [activeCert, setActiveCert] = useState<Certification | null>(null);

  const handleOpenCert = (cert: Certification) => {
    analytics.trackEvent('custom_event', {
      action: 'view_certificate',
      cert_name: cert.title,
      issuing_org: cert.issuingOrg,
    });
    setActiveCert(cert);
  };

  return (
    <section id="certifications" className="py-24 bg-[#F9F8F6] relative border-t border-[#1A1A1A]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white border border-[#1A1A1A]/15 text-[#A7823B] text-[11px] font-bold uppercase tracking-[0.2em] mb-3 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>Verified Credentials</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] tracking-tight">
            Industry Certifications & Accreditations
          </h2>
          <p className="text-[#1A1A1A]/70 text-base sm:text-lg mt-3 font-light">
            Professional certifications from Google, HubSpot, Meta, and industry authorities verifying digital analytics, ads, and inbound strategy competencies.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CERTIFICATIONS_DATA.map(cert => (
            <div
              key={cert.id}
              className="group p-6 rounded-3xl bg-white border border-[#1A1A1A]/10 hover:border-[#C5A059] transition-all duration-300 hover:-translate-y-1 hover:shadow-md flex flex-col justify-between"
            >
              <div>
                {/* Header with Category & Org */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#F4F2EE] text-[#1A1A1A] border border-[#1A1A1A]/10">
                    {cert.category}
                  </span>
                  <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/60">
                    <Calendar className="w-3.5 h-3.5 text-[#A7823B]" />
                    <span>{cert.issueDate}</span>
                  </div>
                </div>

                {/* Certificate Title */}
                <h3 className="text-lg font-serif font-bold text-[#1A1A1A] group-hover:text-[#A7823B] transition-colors leading-snug mb-1">
                  {cert.title}
                </h3>
                
                {/* Issuing Authority */}
                <div className="text-xs font-semibold text-[#A7823B] mb-4">
                  {cert.issuingOrg}
                </div>

                {/* Skills Covered */}
                <div className="space-y-1.5 pt-3 border-t border-[#1A1A1A]/10">
                  <div className="text-[11px] uppercase tracking-wider font-semibold text-[#1A1A1A]/70 mb-1">
                    Verified Competencies:
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {cert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] px-2 py-0.5 rounded bg-[#F4F2EE] text-[#1A1A1A]/80 font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* View Certificate CTA */}
              <div className="mt-6 pt-4 border-t border-[#1A1A1A]/10 flex items-center justify-between">
                <span className="text-[11px] font-mono text-[#1A1A1A]/60">
                  ID: {cert.credentialId.substring(0, 12)}...
                </span>
                <button
                  onClick={() => handleOpenCert(cert)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F4F2EE] group-hover:bg-[#1A1A1A] text-xs font-semibold text-[#1A1A1A] group-hover:text-[#F9F8F6] transition-all cursor-pointer"
                >
                  <span>View Details</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#A7823B] group-hover:text-[#C5A059]" />
                </button>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Certificate Modal */}
      {activeCert && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={e => {
            if (e.target === e.currentTarget) setActiveCert(null);
          }}
        >
          <div className="relative w-full max-w-lg bg-[#F9F8F6] border border-[#1A1A1A]/15 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
            
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-2xl bg-white text-[#A7823B] border border-[#1A1A1A]/10 shadow-2xs">
                  <Award className="w-6 h-6 text-[#C5A059]" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#A7823B]">
                    Official Credential
                  </span>
                  <h3 className="text-xl font-serif font-bold text-[#1A1A1A] leading-tight">
                    {activeCert.title}
                  </h3>
                </div>
              </div>
              <button
                onClick={() => setActiveCert(null)}
                className="p-1.5 rounded-lg bg-white border border-[#1A1A1A]/10 text-[#1A1A1A]/60 hover:text-[#1A1A1A] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 rounded-2xl bg-white border border-[#1A1A1A]/10 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Issuing Organization:</span>
                <span className="font-semibold text-[#1A1A1A]">{activeCert.issuingOrg}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Issue Date:</span>
                <span className="font-semibold text-[#1A1A1A]">{activeCert.issueDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Credential ID:</span>
                <span className="font-mono text-[#A7823B] text-xs font-bold">{activeCert.credentialId}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#1A1A1A]/60">Verification Status:</span>
                <span className="inline-flex items-center gap-1 text-emerald-700 text-xs font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified & Active</span>
                </span>
              </div>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#1A1A1A]/70 mb-2">
                Demonstrated Skills:
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeCert.skills.map((skill, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-md bg-[#F4F2EE] text-xs text-[#1A1A1A] border border-[#1A1A1A]/10"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#1A1A1A]/10">
              <button
                onClick={() => setActiveCert(null)}
                className="px-4 py-2 rounded-xl bg-white border border-[#1A1A1A]/15 text-[#1A1A1A] hover:bg-[#F4F2EE] text-xs font-semibold cursor-pointer"
              >
                Close
              </button>
              <a
                href={activeCert.verificationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#1A1A1A] hover:bg-[#A7823B] text-[#F9F8F6] text-xs font-semibold shadow-xs transition-colors"
              >
                <span>Verify on Issuer Portal</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#C5A059]" />
              </a>
            </div>

          </div>
        </div>
      )}
    </section>
  );
};
