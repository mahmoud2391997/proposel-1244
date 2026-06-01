import { useState, useEffect } from 'react';
import { 
  Sparkles, Shield, Mail, Settings, Menu, X, ArrowUpRight
} from 'lucide-react';
import { SiteContent, CRMConfiguration } from './types';
import { INITIAL_CONTENT, INITIAL_CRM_CONFIG } from './defaultContent';
import { HomeView, AboutView, ContactView } from './components/Pages';
import { CmsDrawer } from './components/CmsDrawer';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  const [currentPage, setCurrentPage] = useState<'home' | 'about' | 'contact'>('home');
  const [isCmsOpen, setIsCmsOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Load content state locally so updates persist across browser sessions
  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('quimigrate_content');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error("Error parsing saved copy", e); }
    }
    return INITIAL_CONTENT;
  });

  const [crmConfig, setCrmConfig] = useState<CRMConfiguration>(() => {
    const saved = localStorage.getItem('quimigrate_crm');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) { console.error("Error parsing saved crm config", e); }
    }
    return INITIAL_CRM_CONFIG;
  });

  const handleUpdateContent = (updated: SiteContent) => {
    setSiteContent(updated);
    localStorage.setItem('quimigrate_content', JSON.stringify(updated));
  };

  const handleUpdateCrm = (updated: CRMConfiguration) => {
    setCrmConfig(updated);
    localStorage.setItem('quimigrate_crm', JSON.stringify(updated));
  };

  const handleResetDefaults = () => {
    if (window.confirm("Are you sure you want to reset all copy and configurations to default? This will clear local edits.")) {
      setSiteContent(INITIAL_CONTENT);
      setCrmConfig(INITIAL_CRM_CONFIG);
      localStorage.removeItem('quimigrate_content');
      localStorage.removeItem('quimigrate_crm');
      alert("Defaults restored successfully!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col pt-2 bg-[#fafdfa]">
      
      {/* Visual background gradient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-brand-light/35 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/12 w-80 h-80 bg-brand-accent/20 rounded-full blur-3xl pointer-events-none" />

      {/* Primary Top Header Navigation & Action bar */}
      <header className="sticky top-0 z-40 bg-[#fafdfa]/95 backdrop-blur-md border-b border-brand-accent/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          
          {/* Logo Brand Frame */}
          <div 
            onClick={() => setCurrentPage('home')} 
            className="flex items-center gap-2.5 cursor-pointer selection:bg-transparent"
          >
            <div className="h-10 w-10 rounded-xl bg-brand-primary flex items-center justify-center shadow-md shadow-brand-primary/10 transition-transform duration-300 hover:scale-105">
              <Sparkles className="h-5 w-5 text-brand-mint" />
            </div>
            <div>
              <span className="text-xl font-extrabold text-brand-dark tracking-tight">Quimigrate<span className="text-brand-mint font-normal">.AI</span></span>
              <span className="text-[9px] font-mono tracking-widest uppercase text-brand-secondary block leading-none">Automated Immigration Companion</span>
            </div>
          </div>

          {/* Centered Navigation Link Columns (Desktop / Tablet) */}
          <nav className="hidden md:flex items-center gap-1 bg-brand-light/50 border border-brand-accent/50 p-1 rounded-xl">
            {[
              { id: 'home', label: 'Home' },
              { id: 'about', label: 'About Us' },
              { id: 'contact', label: 'Contact Us' }
            ].map((page) => (
              <button
                key={page.id}
                onClick={() => {
                  setCurrentPage(page.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`px-5 py-2 rounded-lg text-xs font-bold tracking-wide transition-all cursor-pointer ${
                  currentPage === page.id 
                    ? 'bg-brand-primary text-white shadow-xs' 
                    : 'text-brand-secondary hover:text-brand-dark hover:bg-brand-accent/40'
                }`}
              >
                {page.label}
              </button>
            ))}
          </nav>

          {/* Right Header Admin tools & Menu triggers */}
          <div className="flex items-center gap-3">
            {/* Realtime CMS Widget Toggle button */}
            <button
              onClick={() => setIsCmsOpen(true)}
              id="cms-editor-trigger"
              className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-brand-primary bg-brand-accent border border-brand-mint/30 hover:bg-brand-mint/20 transition-all select-none shadow-xs cursor-pointer animate-pulse-subtle"
              title="Open Content Management Dashboard"
            >
              <Settings className="h-4 w-4 animate-spin text-brand-mint" style={{ animationDuration: '8s' }} />
              <span className="hidden sm:inline">CMS Sandbox</span>
            </button>

            {/* Mobile hamburger menu */}
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-brand-secondary hover:text-brand-primary rounded-lg hover:bg-brand-light"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>

        </div>

        {/* Mobile slide drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#fafdfa] border-t border-brand-accent px-4 py-4 space-y-2 shadow-inner">
            {[
              { id: 'home', label: 'Home Page' },
              { id: 'about', label: 'About Us Story' },
              { id: 'contact', label: 'Law-Firm Portal Intake' }
            ].map((page) => (
              <button
                key={page.id}
                onClick={() => {
                  setCurrentPage(page.id as any);
                  setMobileMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                  currentPage === page.id 
                    ? 'bg-brand-primary text-white' 
                    : 'text-brand-secondary hover:bg-brand-light'
                }`}
              >
                {page.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Main Container Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {currentPage === 'home' && (
          <HomeView content={siteContent} onNavigate={setCurrentPage} />
        )}

        {currentPage === 'about' && (
          <AboutView content={siteContent} />
        )}

        {currentPage === 'contact' && (
          <ContactView content={siteContent} crmConfig={crmConfig} />
        )}

      </main>

      {/* Live active Sandbox Banner */}
      <div className="bg-brand-accent/45 border-y border-brand-mint/20 py-3 text-center px-4 shrink-0 transition-all duration-300">
        <span className="text-[11px] font-mono text-brand-primary">
          💡 <strong>Quimigrate.AI CMS Enabled</strong>. Click on <button onClick={() => setIsCmsOpen(true)} className="underline hover:text-brand-dark font-extrabold cursor-pointer">CMS Sandbox</button> in the navigation options to modify copy or generate SVG code paths!
        </span>
      </div>

      {/* Global Brand Footer */}
      <footer className="bg-brand-dark text-white border-t border-emerald-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo branding footer */}
            <div className="space-y-4 md:col-span-2">
              <div className="flex items-center gap-2">
                <div className="h-8 w-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Sparkles className="h-4 w-4 text-brand-mint" />
                </div>
                <span className="text-lg font-bold">Quimigrate<span className="text-brand-mint font-normal">.AI</span></span>
              </div>
              <p className="text-xs text-brand-accent/70 max-w-sm leading-relaxed">
                Quimigrate.AI is a secure conversational micro-site built specifically to expedite corporate and individual filing data payloads into immigration-ready filings.
              </p>
            </div>

            {/* Quick columns navigation */}
            <div className="space-y-3">
              <span className="block text-xs font-mono font-bold uppercase text-brand-mint">Portal Views</span>
              <ul className="space-y-2 text-xs text-brand-accent/80">
                <li><button onClick={() => setCurrentPage('home')} className="hover:text-white transition-colors cursor-pointer">Landing Page</button></li>
                <li><button onClick={() => setCurrentPage('about')} className="hover:text-white transition-colors cursor-pointer">About Heritage</button></li>
                <li><button onClick={() => setCurrentPage('contact')} className="hover:text-white transition-colors cursor-pointer">Caseload Intake Form</button></li>
              </ul>
            </div>

            {/* Security links */}
            <div className="space-y-3">
              <span className="block text-xs font-mono font-bold uppercase text-brand-mint">Direct Integration</span>
              <ul className="space-y-2 text-xs text-brand-accent/80">
                <li><button onClick={() => setIsCmsOpen(true)} className="hover:text-white transition-colors text-left cursor-pointer">HubSpot Webhooks Setup</button></li>
                <li><button onClick={() => setIsCmsOpen(true)} className="hover:text-white transition-colors text-left cursor-pointer">Formspree Setup</button></li>
                <li><button onClick={() => setIsCmsOpen(true)} className="hover:text-white transition-colors text-left cursor-pointer">SVG Vector Exports</button></li>
              </ul>
            </div>
          </div>

          {/* Micro disclaimer as per specifications */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center text-[10px] text-brand-accent/50 font-mono gap-4">
            <p className="text-center sm:text-left">
              Quimigrate.AI is an independent, non-governmental experimental division of Quimigrate.com. We do not issue legal advice or act as a law firm.
            </p>
            <p className="shrink-0">
              HIPAA Compliant &bull; TLS Secured 1.3
            </p>
          </div>

        </div>
      </footer>

      {/* Stateful Sidebar Content Management Drawer */}
      <CmsDrawer 
        isOpen={isCmsOpen}
        onClose={() => setIsCmsOpen(false)}
        content={siteContent}
        onUpdateContent={handleUpdateContent}
        crmConfig={crmConfig}
        onUpdateCrm={handleUpdateCrm}
        onReset={handleResetDefaults}
      />

    </div>
  );
}
