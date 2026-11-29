import React, { useState } from 'react';
import { TopUtilityBar } from './components/layout/TopUtilityBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { GlobalSearchModal } from './components/layout/GlobalSearchModal';
import { HomePage } from './components/home/HomePage';
import { AboutPage } from './pages/public/AboutPage';
import { ProgrammesPage } from './pages/public/ProgrammesPage';
import { ProjectsPage } from './pages/public/ProjectsPage';
import { NewsroomPage } from './pages/public/NewsroomPage';
import { WhereWeWorkPage } from './pages/public/WhereWeWorkPage';
import { CountryDetailPage } from './pages/public/CountryDetailPage';
import { EngagementPages } from './pages/public/EngagementPages';
import { PolicyPages } from './pages/public/PolicyPages';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { INITIAL_COUNTRIES } from './data/mockData';
import { Country } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [searchModalOpen, setSearchModalOpen] = useState<boolean>(false);
  const [currentLanguage, setCurrentLanguage] = useState<string>('en');

  const handleNavigate = (page: string) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (activePage === 'admin' && import.meta.env.DEV) {
    return <AdminDashboard onExitAdmin={() => setActivePage('home')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-cloud-white text-slate-800 font-['Inter']">
      <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] bg-white text-gyned-blue px-4 py-2">Skip to content</a>
      <div role="note" className="bg-light-blue text-deep-blue border-b border-soft-grey text-center text-xs px-4 py-2">Design preview — content is illustrative and awaiting GYNED approval. Forms and payments are not connected.</div>
      {/* Top Utility Bar */}
      <TopUtilityBar
        countries={INITIAL_COUNTRIES}
        selectedCountry={selectedCountry}
        onSelectCountry={(country) => {
          setSelectedCountry(country);
          if (country) setActivePage('country-detail');
          else setActivePage('home');
        }}
        onOpenAdmin={() => { if (import.meta.env.DEV) setActivePage('admin'); }}
        currentLanguage={currentLanguage}
        onSelectLanguage={setCurrentLanguage}
      />

      {/* Main Header & Navigation */}
      <Header
        activePage={activePage}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchModalOpen(true)}
      />

      {/* Page Content Router */}
      <main id="main-content" className="flex-grow">
        {activePage === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectCountry={setSelectedCountry}
          />
        )}

        {(activePage === 'about' || activePage === 'mission' || activePage === 'leadership' || activePage === 'team' || activePage === 'strategic-plan' || activePage === 'partners') && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {activePage === 'programmes' && (
          <ProgrammesPage onNavigate={handleNavigate} />
        )}

        {activePage === 'projects' && (
          <ProjectsPage onNavigate={handleNavigate} />
        )}

        {activePage === 'newsroom' && (
          <NewsroomPage onNavigate={handleNavigate} />
        )}

        {activePage === 'where-we-work' && (
          <WhereWeWorkPage
            onNavigate={handleNavigate}
            onSelectCountry={setSelectedCountry}
          />
        )}

        {activePage === 'country-detail' && (
          <CountryDetailPage
            country={selectedCountry}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'donate' || activePage === 'contact' || activePage === 'volunteer' || activePage === 'become-partner') && (
          <EngagementPages
            pageType={activePage as any}
            onNavigate={handleNavigate}
          />
        )}

        {(activePage === 'privacy' || activePage === 'terms' || activePage === 'safeguarding' || activePage === 'accessibility') && (
          <PolicyPages
            policyType={activePage as any}
            onNavigate={handleNavigate}
          />
        )}

        {/* Fallback for other pages */}
        {['history', 'founder', 'thematic-areas', 'approach', 'sdgs', 'impact-overview', 'achievements', 'stories-of-change', 'annual-reports', 'monitoring', 'events', 'publications', 'resources', 'media-gallery', 'membership', 'careers', 'opportunities', 'tenders', 'report-concern'].includes(activePage) && (
          <div className="bg-cloud-white min-h-[60vh] py-14 sm:py-20 lg:py-24 px-4 text-center">
            <div className="max-w-xl mx-auto bg-white p-6 sm:p-10 rounded-xl border border-soft-grey shadow-sm">
              <span className="text-[11px] font-bold text-gyned-blue uppercase tracking-[0.15em]">GYNED Global Portal</span>
              <h2 className="font-heading text-[clamp(1.5rem,2.8vw,2.125rem)] font-extrabold leading-[1.15] tracking-[-0.03em] text-gyned-navy mt-2 capitalize">{activePage.replace(/-/g, ' ')}</h2>
              <p className="text-slate-600 text-sm mt-3 leading-relaxed">
                This section is being prepared. Approved organizational content will be added before launch.
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <button
                  onClick={() => handleNavigate('home')}
                  className="bg-gyned-blue text-white font-bold px-5 py-3 rounded-lg text-sm shadow-sm hover:bg-deep-blue transition-colors"
                >
                  Return to Homepage
                </button>
                <button
                  onClick={() => handleNavigate('programmes')}
                  className="bg-slate-100 text-slate-700 font-bold px-5 py-3 rounded-lg text-sm hover:bg-slate-200 transition-colors"
                >
                  Explore Programmes
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Global Search Modal */}
      <GlobalSearchModal
        isOpen={searchModalOpen}
        onClose={() => setSearchModalOpen(false)}
        onNavigate={(page) => {
          handleNavigate(page);
          setSearchModalOpen(false);
        }}
      />
    </div>
  );
}
