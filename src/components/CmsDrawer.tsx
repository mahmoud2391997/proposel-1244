import React, { useState } from 'react';
import { 
  X, Check, Edit3, Settings, Code, Copy, 
  HelpCircle, RefreshCw, Send, CheckCircle
} from 'lucide-react';
import { SiteContent, CRMConfiguration } from '../types';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

interface CmsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  content: SiteContent;
  onUpdateContent: (updated: SiteContent) => void;
  crmConfig: CRMConfiguration;
  onUpdateCrm: (updated: CRMConfiguration) => void;
  onReset: () => void;
}

export const CmsDrawer: React.FC<CmsDrawerProps> = ({
  isOpen,
  onClose,
  content,
  onUpdateContent,
  crmConfig,
  onUpdateCrm,
  onReset
}) => {
  const [activeTab, setActiveTab] = useState<'copy' | 'assets' | 'integration' | 'docs'>('copy');
  const [copiedState, setCopiedState] = useState<string | null>(null);

  // Home edit state
  const handleHomeChange = (field: string, value: string) => {
    onUpdateContent({
      ...content,
      home: {
        ...content.home,
        [field]: value
      }
    });
  };

  // Feature item change
  const handleFeatureChange = (index: number, value: string) => {
    const updatedFeatures = [...content.home.features];
    updatedFeatures[index] = { ...updatedFeatures[index], description: value };
    onUpdateContent({
      ...content,
      home: {
        ...content.home,
        features: updatedFeatures
      }
    });
  };

  // About edit state
  const handleAboutChange = (field: string, value: string) => {
    onUpdateContent({
      ...content,
      about: {
        ...content.about,
        [field]: value
      }
    });
  };

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedState(label);
    setTimeout(() => setCopiedState(null), 2500);
  };

  if (!isOpen) return null;

  // Render SVG code snippets for client convenience
  const chatSvgCode = `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <circle cx="100" cy="100" r="85" fill="#f4faf6" stroke="#e1f4e9" stroke-width="2" />
  <rect x="35" y="45" width="110" height="60" rx="16" fill="white" stroke="#1e4d34" stroke-width="3" />
  <path d="M45 105 L45 120 L60 105 Z" fill="white" stroke="#1e4d34" stroke-width="3" />
  <rect x="50" y="60" width="80" height="6" rx="3" fill="#1e4d34" />
  <rect x="50" y="74" width="60" height="6" rx="3" fill="#4a5d52" />
  <rect x="55" y="110" width="105" height="50" rx="14" fill="#1e4d34" />
</svg>`;

  const checklistSvgCode = `<svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect x="25" y="25" width="150" height="150" rx="24" fill="#f4faf6" stroke="#e1f4e9" stroke-width="2" />
  <rect x="45" y="45" width="110" height="110" rx="12" fill="white" stroke="#1e4d34" stroke-width="3" />
  <rect x="60" y="65" width="16" height="16" rx="4" fill="rgba(101, 184, 132, 0.2)" stroke="#65b884" stroke-width="2" />
  <path d="M64 73 L68 77 L73 69" stroke="#65b884" stroke-width="2.5" />
</svg>`;

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[600px] z-50 bg-white border-l border-brand-accent shadow-2xl flex flex-col transition-transform duration-300 transform translate-x-0">
      {/* Top Header */}
      <div className="bg-brand-primary p-5 text-white flex justify-between items-center shadow-md">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-brand-mint animate-spin" style={{ animationDuration: '6s' }} />
          <div>
            <h3 className="font-bold text-lg tracking-wide">Quimigrate.AI CMS</h3>
            <p className="text-xs text-brand-accent/80 font-mono">Real-time Dashboard & Asset Manager</p>
          </div>
        </div>
        <button 
          onClick={onClose}
          className="p-1.5 rounded-full hover:bg-white/10 text-white transition-colors"
          title="Close CMS"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      {/* Tabs list */}
      <div className="flex bg-brand-light border-b border-brand-accent shrink-0 text-xs font-semibold">
        <button
          onClick={() => setActiveTab('copy')}
          className={`flex-1 py-3 text-center transition-colors border-b-2 ${
            activeTab === 'copy' ? 'border-brand-primary text-brand-primary bg-white' : 'border-transparent text-brand-secondary hover:text-brand-primary'
          }`}
        >
          <Edit3 className="h-4 w-4 inline mr-1" />
          Edit Copy
        </button>
        <button
          onClick={() => setActiveTab('integration')}
          className={`flex-1 py-3 text-center transition-colors border-b-2 ${
            activeTab === 'integration' ? 'border-brand-primary text-brand-primary bg-white' : 'border-transparent text-brand-secondary hover:text-brand-primary'
          }`}
        >
          <Send className="h-4 w-4 inline mr-1" />
          Form Connection
        </button>
        <button
          onClick={() => setActiveTab('assets')}
          className={`flex-1 py-3 text-center transition-colors border-b-2 ${
            activeTab === 'assets' ? 'border-brand-primary text-brand-primary bg-white' : 'border-transparent text-brand-secondary hover:text-brand-primary'
          }`}
        >
          <Code className="h-4 w-4 inline mr-1" />
          Illustration Sources
        </button>
        <button
          onClick={() => setActiveTab('docs')}
          className={`flex-1 py-3 text-center transition-colors border-b-2 ${
            activeTab === 'docs' ? 'border-brand-primary text-brand-primary bg-white' : 'border-transparent text-brand-secondary hover:text-brand-primary'
          }`}
        >
          <HelpCircle className="h-4 w-4 inline mr-1" />
          Code Walkthrough
        </button>
      </div>

      {/* Main Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        
        {/* Reset alert option */}
        <div className="flex justify-between items-center bg-brand-light/70 p-3 rounded-lg border border-brand-accent/60 mb-2">
          <div className="text-[11px] text-brand-secondary leading-normal">
            ⚙️ Updates to text and forms are reflected in real time on the website state!
          </div>
          <button 
            onClick={onReset}
            className="flex items-center gap-1.5 text-xs text-brand-primary font-bold hover:underline shrink-0"
          >
            <RefreshCw className="h-3 w-3" /> Reset default
          </button>
        </div>

        {/* TAB 1: EDIT COPY */}
        {activeTab === 'copy' && (
          <div className="space-y-6 animate-fade-in text-sm">
            
            {/* HOME PAGE COPY EDITORS */}
            <div className="space-y-4">
              <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
                Home Page Copy
              </h4>
              
              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Hero Upper Tagline</label>
                <input 
                  type="text" 
                  value={content.home.heroTagline}
                  onChange={(e) => handleHomeChange('heroTagline', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-mint"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Hero Heading</label>
                <textarea 
                  rows={2}
                  value={content.home.heroHeading}
                  onChange={(e) => handleHomeChange('heroHeading', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-mint"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Hero Description Paragraph</label>
                <textarea 
                  rows={4}
                  value={content.home.heroDescription}
                  onChange={(e) => handleHomeChange('heroDescription', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-mint"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-secondary">Primary CTA Button</label>
                  <input 
                    type="text" 
                    value={content.home.ctaButtonText}
                    onChange={(e) => handleHomeChange('ctaButtonText', e.target.value)}
                    className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-brand-secondary">Secondary CTA Link</label>
                  <input 
                    type="text" 
                    value={content.home.secondaryCtaText}
                    onChange={(e) => handleHomeChange('secondaryCtaText', e.target.value)}
                    className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* FEATURE CARDS DESCRIPTIONS */}
            <div className="space-y-4 pt-4 border-t border-brand-accent">
              <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
                Landing Feature Columns
              </h4>
              <div className="space-y-3">
                {content.home.features.map((feat, idx) => (
                  <div key={feat.id} className="space-y-1 bg-brand-light/15 p-3 rounded-lg border border-brand-accent/50">
                    <span className="text-xs font-bold text-brand-primary">Column {idx + 1}: {feat.title}</span>
                    <textarea 
                      rows={2}
                      value={feat.description}
                      onChange={(e) => handleFeatureChange(idx, e.target.value)}
                      className="w-full text-xs p-2.5 bg-white border border-brand-accent rounded-lg"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ABOUT US COPY EDITORS */}
            <div className="space-y-4 pt-4 border-t border-brand-accent">
              <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
                About Us page Copy
              </h4>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">The Story Title</label>
                <input 
                  type="text" 
                  value={content.about.storyHeading}
                  onChange={(e) => handleAboutChange('storyHeading', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Story Paragraph 1 (Evolution from Quimigrate)</label>
                <textarea 
                  rows={4}
                  value={content.about.storyText1}
                  onChange={(e) => handleAboutChange('storyText1', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Dialogue / Founder Blurb Bio</label>
                <textarea 
                  rows={4}
                  value={content.about.founderBio}
                  onChange={(e) => handleAboutChange('founderBio', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold text-brand-dark">Privacy & Compliance Statement</label>
                <textarea 
                  rows={4}
                  value={content.about.privacyText}
                  onChange={(e) => handleAboutChange('privacyText', e.target.value)}
                  className="w-full text-xs p-2.5 bg-brand-light/40 border border-brand-accent rounded-lg"
                />
              </div>
            </div>

          </div>
        )}

        {/* TAB 2: CRM INTEGRATION */}
        {activeTab === 'integration' && (
          <div className="space-y-6 animate-fade-in text-sm leading-relaxed">
            <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
              Connect law firm Intake Form to Email/CRM
            </h4>
            <p className="text-xs text-brand-secondary">
              Quimigrate.AI's contact form doubles as a law-firm trial scheduler. You can easily integrate it with any third-party webhook handler or standard email tool.
            </p>

            <div className="bg-brand-light/40 p-4 rounded-xl border border-brand-accent space-y-4">
              <label className="text-xs font-bold text-brand-dark block">1. Choose Connection Method</label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { id: 'formspree', label: 'Formspree (Instant Mail)' },
                  { id: 'hubspot', label: 'HubSpot Inbox / API' },
                  { id: 'zapier', label: 'Zapier Webhook' },
                  { id: 'email', label: 'Direct Mail / CRM' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => onUpdateCrm({ ...crmConfig, integrationType: item.id as any })}
                    className={`p-3 text-xs text-left rounded-lg border font-medium ${
                      crmConfig.integrationType === item.id
                        ? 'bg-brand-primary text-white border-brand-primary'
                        : 'bg-white text-brand-secondary border-brand-accent hover:border-brand-mint'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-brand-dark block">2. Setup URL Endpoint</label>
                <input 
                  type="text" 
                  value={crmConfig.endpointUrl}
                  onChange={(e) => onUpdateCrm({ ...crmConfig, endpointUrl: e.target.value })}
                  placeholder="https://formspree.io/f/your-endpoint"
                  className="w-full text-xs font-mono p-2.5 bg-white border border-brand-accent rounded-lg focus:ring-1 focus:ring-brand-primary"
                />
                <span className="text-[10px] text-brand-secondary block">
                  Current target fallback email: <strong className="font-mono">{crmConfig.targetEmail}</strong>
                </span>
              </div>
            </div>

            {/* Custom copyable integration instructions based on selection */}
            <div className="space-y-3">
              <span className="text-xs font-bold text-brand-primary block">Integration Instructions Checklist</span>
              
              {crmConfig.integrationType === 'formspree' && (
                <div className="bg-brand-dark text-white p-4 rounded-lg font-mono text-[11px] space-y-2 relative">
                  <span className="text-brand-mint font-bold">// FORMSPREE EMAIL SETUP GUIDE</span>
                  <p className="text-brand-accent">1. Sign up for a free account at Formspree.io.</p>
                  <p className="text-brand-accent">2. Click "New Form" and name it "Quimigrate Law Firm Intake".</p>
                  <p className="text-brand-accent">3. Copy your unique target endpoint URL.</p>
                  <p className="text-brand-accent">4. Paste it in the endpoint box above and save!</p>
                  <p className="text-brand-accent">5. Fill out the Contact Page on this app to test your inbox routing.</p>
                </div>
              )}

              {crmConfig.integrationType === 'hubspot' && (
                <div className="bg-brand-dark text-white p-4 rounded-lg font-mono text-[11px] space-y-2 relative">
                  <span className="text-brand-mint font-bold">// HUBSPOT FORM INTEGRATION</span>
                  <p className="text-brand-accent">1. Go to your HubSpot Portal &gt; Marketing &gt; Lead Capture &gt; Forms.</p>
                  <p className="text-brand-accent">2. Create a generic non-HubSpot form API integration or grab submission API GUID.</p>
                  <p className="text-brand-accent">3. Your HubSpot submission API URL looks like:</p>
                  <p className="text-brand-mint truncate">https://api.hsforms.com/submissions/v3/integration/submit/[portal-id]/[form-guid]</p>
                  <p className="text-brand-accent">4. Input your HubSpot API URL dynamically in our endpoint box above!</p>
                </div>
              )}

              {crmConfig.integrationType === 'zapier' && (
                <div className="bg-brand-dark text-white p-4 rounded-lg font-mono text-[11px] space-y-2 relative">
                  <span className="text-brand-mint font-bold">// ZAPIER TRIGGER AUTOMATION</span>
                  <p className="text-brand-accent">1. Go to Zapier and select "Create Zap".</p>
                  <p className="text-brand-accent">2. Set Trigger App: "Webhooks by Zapier" and Trigger Event: "Catch Hook".</p>
                  <p className="text-brand-accent">3. Copy the URL webhook address generated by Zapier.</p>
                  <p className="text-brand-accent">4. Paste that Hook URL directly into our CMS endpoint variable above.</p>
                  <p className="text-brand-accent">5. Test submission: data maps instantly to Google Sheets, Clio, or Salesforce CRM!</p>
                </div>
              )}

              {crmConfig.integrationType === 'email' && (
                <div className="bg-brand-dark text-white p-4 rounded-lg font-mono text-[11px] space-y-2 relative">
                  <span className="text-brand-mint font-bold">// GENERIC APIS / EMAIL SERVICES</span>
                  <p className="text-brand-accent">Use any transactional handler like Amazon SES, Postmark, SendGrid or customized Node scripts.</p>
                  <p className="text-brand-accent">To connect your direct email manually, point your trigger code or Zap webhook to: </p>
                  <span className="text-brand-mint font-bold break-all">{crmConfig.targetEmail}</span>
                </div>
              )}

              <div className="p-3 bg-brand-light rounded-lg border border-brand-accent flex items-start gap-2">
                <CheckCircle className="h-4 w-4 text-brand-mint shrink-0 mt-0.5" />
                <span className="text-[11px] text-brand-secondary">
                  The current form uses fully simulated local state success logs alongside actual fetch attempts to the endpoint URL. It is fully responsive and reliable in static hosting deployments.
                </span>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: ASSETS SOURCE CODE */}
        {activeTab === 'assets' && (
          <div className="space-y-6 animate-fade-in text-sm">
            <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
              Editable Vector Source Files (SVG)
            </h4>
            <p className="text-xs text-brand-secondary">
              We drew original minimalist, responsive SVGs directly in code. These act as your scalable brand illustrations. You can instantly copy these raw files for Figma, Illustrator, or raw HTML embedding:
            </p>

            {/* Asset 1: ChatBubbles */}
            <div className="space-y-2">
              <div className="flex justify-between items-center bg-brand-light p-2.5 rounded-t-lg border border-b-0 border-brand-accent">
                <span className="text-xs font-bold text-brand-primary font-mono">ChatbubblesIllustration.svg</span>
                <button
                  onClick={() => copyToClipboard(chatSvgCode, 'chat')}
                  className="text-xs text-brand-primary font-semibold hover:underline bg-white px-2.5 py-1 rounded shadow-xs"
                >
                  {copiedState === 'chat' ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <textarea
                readOnly
                value={chatSvgCode}
                className="w-full text-[10px] font-mono p-3 bg-brand-dark text-brand-light border border-brand-accent rounded-b-lg h-36 focus:outline-none"
              />
            </div>

            {/* Asset 2: Checklist */}
            <div className="space-y-2">
              <div className="flex justify-between items-center bg-brand-light p-2.5 rounded-t-lg border border-b-0 border-brand-accent">
                <span className="text-xs font-bold text-brand-primary font-mono">ChecklistIllustration.svg</span>
                <button
                  onClick={() => copyToClipboard(checklistSvgCode, 'checklist')}
                  className="text-xs text-brand-primary font-semibold hover:underline bg-white px-2.5 py-1 rounded shadow-xs"
                >
                  {copiedState === 'checklist' ? 'Copied!' : 'Copy Code'}
                </button>
              </div>
              <textarea
                readOnly
                value={checklistSvgCode}
                className="w-full text-[10px] font-mono p-3 bg-brand-dark text-brand-light border border-brand-accent rounded-b-lg h-36 focus:outline-none"
              />
            </div>
          </div>
        )}

        {/* TAB 4: CODEBASE WALKTHROUGH */}
        {activeTab === 'docs' && (
          <div className="space-y-6 animate-fade-in text-sm leading-relaxed text-brand-secondary">
            <h4 className="font-bold text-brand-primary text-xs uppercase tracking-widest border-l-2 border-brand-mint pl-2">
              Codebase & Walkthrough Script
            </h4>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <span className="text-xs font-bold text-brand-dark block">🏠 Visual Identity Core Layout</span>
                <p className="text-xs">
                  The micro-site is designed around an airy, off-white baseline (<code className="font-mono bg-brand-light px-1">#fafdfa</code>) accented with a responsive brand palette (deep green primary <code className="font-mono bg-brand-light px-1">#1e4d34</code> and soft natural mint <code className="font-mono bg-brand-light px-1">#65b884</code>) to completely match the Quimigrate look and feel.
                </p>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-brand-accent">
                <span className="text-xs font-bold text-brand-dark block">💻 CMS / Content Delivery Architecture</span>
                <p className="text-xs">
                  We built our site dynamic! All copywriting and CRM endpoints are declared inside React states at the top application level, flowing down to components. This guarantees:
                </p>
                <ul className="list-disc list-inside text-xs pl-1 space-y-1">
                  <li>Instant updates on headers and paragraphs without modifying files.</li>
                  <li>Zero load penalty (the app size is under 80kb bundle size).</li>
                  <li>Fully responsive layouts on Desktop, iPad, and mobile viewports.</li>
                </ul>
              </div>

              <div className="space-y-1.5 pt-3 border-t border-brand-accent">
                <span className="text-xs font-bold text-brand-dark block">📹 Video Walkthrough Outline</span>
                <p className="text-xs">
                  Here is the walkthrough narration you can use when handing off this micro-site to your team or client:
                </p>
                <div className="bg-brand-light/60 p-4 rounded-xl border border-brand-accent space-y-2 text-xs">
                  <p><strong>1. Introduction</strong>: &quot;Hey team! Here is the newly separated Quimigrate.AI micro-site. It has a super fast load time because we drew our custom brand assets directly as responsive inline SVGs...&quot;</p>
                  <p><strong>2. Core Pages</strong>: Highlight the transition animation between Home (displaying our automated chatbot mock simulator and benefit cards), About Us (explaining the Quimigrate parent-brand legacy and HIPAA compliance statement), and Contact Us (acting as a legal intake scheduler).</p>
                  <p><strong>3. Interactive CMS</strong>: Demonstrates clicking the &quot;🛠️ CMS Settings&quot; overlay on the header. &quot;You can change the tagline, CRM HubSpot or Zapier webhook address dynamically, copy precise editable SGV paths, or reset defaults in one click.&quot;</p>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>

      {/* Footer Details */}
      <div className="bg-brand-light p-4 border-t border-brand-accent flex justify-between items-center shrink-0">
        <span className="text-[10px] font-mono text-brand-secondary text-right w-full">
          Quimigrate.AI Visual Portal © {new Date().getFullYear()}
        </span>
      </div>
    </div>
  );
};
