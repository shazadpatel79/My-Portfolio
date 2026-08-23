import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar, PageId } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { SkillsPage } from './pages/SkillsPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ExperiencePage } from './pages/ExperiencePage';
import { ContactPage } from './pages/ContactPage';
import { Footer } from './components/Footer';
import { CustomCursor } from './components/CustomCursor';
import { ResumeModal } from './components/ResumeModal';
import { GA4InspectorModal } from './components/GA4InspectorModal';
import { analytics } from './services/analytics';
import { Activity } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [isGA4InspectorOpen, setIsGA4InspectorOpen] = useState(false);

  // Sync route with URL hash on load and popstate
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = ['home', 'about', 'skills', 'projects', 'experience', 'contact'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };

    // Check initial hash
    if (window.location.hash) {
      handleHashChange();
    } else {
      window.location.hash = 'home';
    }

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Track page_view whenever currentPage changes
  useEffect(() => {
    const pageTitles: Record<PageId, string> = {
      home: 'Shazad Patel | Digital Marketing Student & Creative Thinker',
      about: 'About Shazad Patel | Academic Standing & Philosophy',
      skills: 'Marketing Skills & Certifications | Shazad Patel',
      projects: 'Selected Work & Strategy Case Studies | Shazad Patel',
      experience: 'Agency Experience & Leadership | Shazad Patel',
      contact: "Let's Connect | Shazad Patel",
    };

    const title = pageTitles[currentPage] || 'Shazad Patel Portfolio';
    document.title = title;
    analytics.trackPageView(title, `/${currentPage}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const handleNavigate = (page: PageId, projectId?: string) => {
    if (projectId) {
      setSelectedProjectId(projectId);
    } else {
      setSelectedProjectId(null);
    }
    setCurrentPage(page);
    window.location.hash = page;
  };

  return (
    <div className="min-h-screen bg-[#0B0C10] text-slate-100 selection:bg-violet-600 selection:text-white font-sans antialiased relative overflow-x-hidden">
      
      {/* Custom Interactive Cursor */}
      <CustomCursor />

      {/* Persistent Animated Background Noise / Gradient Atmosphere */}
      <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 -right-40 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[140px]" />
      </div>

      {/* Top Floating Glassmorphism Navigation Bar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenGA4Inspector={() => setIsGA4InspectorOpen(true)}
      />

      {/* Main Page Stage with Animated Page Transitions */}
      <main id="main-content" className="relative z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {currentPage === 'home' && (
              <HomePage
                onNavigate={handleNavigate}
                onOpenResume={() => setIsResumeOpen(true)}
                onOpenGA4Inspector={() => setIsGA4InspectorOpen(true)}
              />
            )}

            {currentPage === 'about' && (
              <AboutPage
                onNavigate={handleNavigate}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            )}

            {currentPage === 'skills' && (
              <SkillsPage
                onNavigate={handleNavigate}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            )}

            {currentPage === 'projects' && (
              <ProjectsPage
                onNavigate={handleNavigate}
                initialProjectId={selectedProjectId}
              />
            )}

            {currentPage === 'experience' && (
              <ExperiencePage
                onNavigate={handleNavigate}
                onOpenResume={() => setIsResumeOpen(true)}
              />
            )}

            {currentPage === 'contact' && (
              <ContactPage
                onNavigate={handleNavigate}
                onOpenGA4Inspector={() => setIsGA4InspectorOpen(true)}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Global Footer */}
      <Footer
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenResume={() => setIsResumeOpen(true)}
        onOpenGA4Inspector={() => setIsGA4InspectorOpen(true)}
      />

      {/* Floating GA4 Real-time Badge for Live Evaluation */}
      <aside
        aria-label="GA4 Live Inspector"
        className="fixed bottom-5 right-5 z-40 flex items-center"
      >
        <button
          id="floating-ga4-hub-btn"
          onClick={() => setIsGA4InspectorOpen(true)}
          className="flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#12131C]/90 hover:bg-[#1C1E2D] border border-violet-500/40 text-xs font-mono font-semibold text-white shadow-[0_0_20px_rgba(139,92,246,0.3)] backdrop-blur-md hover:border-violet-400 transition-all hover:scale-105 group cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
          </span>
          <Activity className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform" />
          <span className="text-xs text-slate-200 tracking-wider">GA4 Telemetry</span>
        </button>
      </aside>

      {/* Official Verified Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

      {/* GA4 Telemetry & Proof Modal */}
      <GA4InspectorModal
        isOpen={isGA4InspectorOpen}
        onClose={() => setIsGA4InspectorOpen(false)}
      />

    </div>
  );
}
