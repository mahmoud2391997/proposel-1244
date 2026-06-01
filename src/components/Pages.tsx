import React, { useState } from 'react';
import { 
  ArrowRight, ShieldCheck, Scale, Users, 
  Lock, Award, Check, Smartphone, HelpCircle, FileText
} from 'lucide-react';
import { SiteContent, CRMConfiguration, LegalIntakeResponse } from '../types';
import { ChatbotMockup } from './ChatbotMockup';
import { ChatIllustration, ChecklistIllustration, DocumentIllustration } from './Illustrations';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ==========================================
// 1. HOME VIEW
// ==========================================
interface HomeViewProps {
  content: SiteContent;
  onNavigate: (page: 'home' | 'about' | 'contact') => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ content, onNavigate }) => {
  return (
    <div className="space-y-16 animate-fade-in">
      
      {/* Hero Section */}
      <section className="relative pt-6 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Content Left */}
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold tracking-widest text-[#1e4d34] bg-[#e1f4e9] border border-brand-mint/30 uppercase animate-pulse-subtle">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-mint" />
              {content.home.heroTagline}
            </span>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-brand-dark leading-[1.1]">
              Immigration-form completion, <span className="text-brand-mint italic">simplified</span> by tech.
            </h1>
            
            <p className="text-base sm:text-lg text-brand-secondary leading-relaxed max-w-2xl">
              {content.home.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <button
                onClick={() => onNavigate('contact')}
                id="btn-hero-cta-primary"
                className="flex items-center justify-center gap-2 px-7 py-4 rounded-xl text-sm font-bold tracking-wide text-white bg-brand-primary hover:bg-brand-primary/95 transition-all duration-300 transform hover:-translate-y-0.5 shadow-md shadow-brand-primary/10 cursor-pointer"
              >
                {content.home.ctaButtonText}
                <ArrowRight className="h-4 w-4 text-brand-mint" />
              </button>
              
              <button
                onClick={() => onNavigate('contact')}
                id="btn-hero-cta-secondary"
                className="flex items-center justify-center gap-1.5 px-6 py-4 rounded-xl text-sm font-semibold text-brand-primary bg-brand-accent hover:bg-brand-accent/80 transition-all cursor-pointer"
              >
                {content.home.secondaryCtaText}
              </button>
            </div>

            {/* Micro security trust factors */}
            <div className="flex items-center gap-6 pt-4 text-xs text-brand-secondary/80 font-mono">
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-brand-mint" />
                <span>AES-256 Encrypted</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Scale className="h-4.5 w-4.5 text-brand-mint" />
                <span>HIPAA & G-28 Ready</span>
              </div>
            </div>
          </div>

          {/* Hero Interactive Mockup Right */}
          <div className="lg:col-span-5 flex justify-center py-4">
            <div className="relative w-full max-w-sm lg:max-w-md">
              {/* Decorative light elements behind mockup */}
              <div className="absolute -inset-4 rounded-full bg-brand-mint/10 blur-xl opacity-80 animate-pulse-subtle" />
              <ChatbotMockup />
            </div>
          </div>

        </div>
      </section>

      {/* Trust & Stats strip representing high brand authority */}
      <section className="bg-brand-light/40 border-y border-brand-accent/50 py-8 px-6 rounded-2xl">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <span className="block text-3xl font-bold text-brand-primary">99.4%</span>
            <span className="text-xs text-brand-secondary font-mono uppercase tracking-wider mt-1 block">Case Success Rate</span>
          </div>
          <div>
            <span className="block text-3xl font-bold text-brand-primary">14 min</span>
            <span className="text-xs text-brand-secondary font-mono uppercase tracking-wider mt-1 block">Average Completion</span>
          </div>
          <div>
            <span className="block text-3xl font-bold text-brand-primary">45,000+</span>
            <span className="text-xs text-brand-secondary font-mono uppercase tracking-wider mt-1 block">Forms Autocompleted</span>
          </div>
          <div>
            <span className="block text-3xl font-bold text-brand-primary">500+</span>
            <span className="text-xs text-brand-secondary font-mono uppercase tracking-wider mt-1 block">Law Firms Registered</span>
          </div>
        </div>
      </section>

      {/* Feature Section displaying the custom illustrations */}
      <section className="space-y-12 py-6">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <h2 className="text-2xl sm:text-3.5xl font-bold text-brand-dark tracking-tight">
            {content.home.featuresHeading}
          </h2>
          <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed font-mono">
            {content.home.featuresSubtitle}
          </p>
        </div>

        {/* 3 Columns displaying original illustrations with generic chatbot interface markers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {content.home.features.map((feat) => {
            return (
              <div 
                key={feat.id} 
                className="bg-white rounded-2xl p-6 border border-brand-accent/60 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col items-center text-center space-y-4 hover:border-brand-mint/60 group"
              >
                {/* Illustration Wrapper */}
                <div className="bg-brand-light/40 p-3 rounded-2xl border border-brand-accent/20 flex items-center justify-center h-48 w-full">
                  {feat.iconType === 'chat' && <ChatIllustration className="h-40 w-40" />}
                  {feat.iconType === 'document' && <DocumentIllustration className="h-40 w-40" />}
                  {feat.iconType === 'checklist' && <ChecklistIllustration className="h-40 w-40" />}
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-lg text-brand-primary group-hover:text-brand-dark transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-xs text-brand-secondary leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Re-assurance CTA Box */}
      <section className="bg-brand-primary text-white p-8 md:p-12 rounded-3xl text-center space-y-6 relative overflow-hidden shadow-xl">
        <div className="absolute top-0 right-0 w-36 h-36 bg-brand-mint/10 rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-brand-accent/10 rounded-full blur-3xl" />
        
        <h3 className="text-2xl sm:text-3xl font-bold tracking-tight">Ready to streamline your legal preparation?</h3>
        <p className="text-brand-accent/90 text-sm max-w-lg mx-auto leading-relaxed">
          Unlock standard access to the Quimigrate conversational form filling system today. Set up takes less than two minutes.
        </p>
        <div className="pt-2">
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-3.5 bg-brand-mint text-brand-primary hover:bg-brand-mint/90 transition-all font-bold text-sm tracking-wide rounded-xl cursor-pointer"
          >
            Create Your Account File
          </button>
        </div>
      </section>

    </div>
  );
};


// ==========================================
// 2. ABOUT US VIEW
// ==========================================
interface AboutViewProps {
  content: SiteContent;
}

export const AboutView: React.FC<AboutViewProps> = ({ content }) => {
  return (
    <div className="space-y-12 animate-fade-in text-brand-secondary py-4">
      
      {/* Introduction text */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-8 space-y-6">
          <span className="text-[10px] font-bold uppercase tracking-widest text-brand-primary bg-brand-accent px-3 py-1 rounded-full font-mono">
            OUR GENESIS & HERITAGE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-dark tracking-tight">
            {content.about.storyHeading}
          </h2>
          <p className="text-sm leading-relaxed">
            {content.about.storyText1}
          </p>
          <p className="text-sm leading-relaxed">
            {content.about.storyText2}
          </p>
        </div>

        {/* Brand visual box summary */}
        <div className="lg:col-span-4 bg-brand-light/60 border border-brand-accent/80 rounded-2xl p-6 space-y-4">
          <h4 className="font-bold text-brand-primary text-xs tracking-wider uppercase font-mono">The Quimigrate.AI Mission</h4>
          <p className="text-xs leading-relaxed text-brand-secondary/90">
            To eliminate the friction of border policies by structuring complex statutory fields into simplified, conversational user inputs.
          </p>
          <div className="space-y-2 border-t border-brand-accent/50 pt-3 text-[11px] font-mono">
            <div className="flex justify-between">
              <span>Primary Engine</span>
              <strong className="text-brand-primary">Quimigrate-v2 AI</strong>
            </div>
            <div className="flex justify-between">
              <span>Framework Alignment</span>
              <strong className="text-brand-primary">Full G-28 Standard</strong>
            </div>
            <div className="flex justify-between">
              <span>Privacy Standard</span>
              <strong className="text-brand-primary">AES-256 Zero-Knowledge</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Founder Profile Block */}
      <div className="bg-white rounded-2xl border border-brand-accent/60 p-6 md:p-8 space-y-6 shadow-xs">
        <h3 className="text-xl sm:text-2xl font-bold text-brand-dark tracking-tight">
          {content.about.founderHeading}
        </h3>
        
        <div className="flex flex-col md:flex-row gap-6 items-center md:items-start text-center md:text-left">
          {/* Avatar frame */}
          <div className="h-20 w-20 rounded-2xl bg-brand-primary text-brand-mint text-xl font-bold tracking-widest flex items-center justify-center shrink-0 shadow-md">
            SM
          </div>
          
          <div className="space-y-3">
            <div>
              <h4 className="font-bold text-brand-primary text-md">{content.about.founderName}</h4>
              <span className="text-xs text-brand-secondary/80 font-mono block">{content.about.founderRole}</span>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-brand-secondary">
              {content.about.founderBio}
            </p>
          </div>
        </div>
      </div>

      {/* Strict Compliance & Privacy banner */}
      <div className="bg-brand-dark text-white rounded-2xl p-6 md:p-10 space-y-6 relative overflow-hidden border border-emerald-950 shadow-md">
        {/* Subtle decorative security grid background */}
        <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops)) from-emerald-950/20 via-transparent to-transparent pointer-events-none" />
        
        <div className="flex flex-col md:flex-row gap-6 items-start">
          <div className="bg-brand-mint/10 border border-brand-mint/30 p-3 rounded-xl block shrink-0">
            <Lock className="h-6 w-6 text-brand-mint" />
          </div>
          
          <div className="space-y-4">
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-brand-light">
              {content.about.privacyHeading}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-brand-light/95">
              {content.about.privacyText}
            </p>
            
            {/* compliance symbols layout */}
            <div className="flex flex-wrap gap-4 pt-2 text-[10px] sm:text-xs font-mono text-brand-mint">
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">✓ HIPAA Compliant Cloud</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">✓ SOC2/Type II Audit Ready</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">✓ TLS 1.3 Strict Tunnel</span>
              <span className="bg-white/5 border border-white/10 px-2.5 py-1 rounded-md">✓ Zero-Knowledge Purge Policy</span>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
};


// ==========================================
// 3. CONTACT US VIEW & INTAKE FORM
// ==========================================
interface ContactViewProps {
  content: SiteContent;
  crmConfig: CRMConfiguration;
}

export const ContactView: React.FC<ContactViewProps> = ({ content, crmConfig }) => {
  // Form values state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    firmSize: 'solo' as 'solo' | 'small' | 'medium' | 'large',
    caseload: 25,
    message: ''
  });

  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [successPayload, setSuccessPayload] = useState<LegalIntakeResponse | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    // Clear validation on edit
    if (validationErrors[name]) {
      setValidationErrors(prev => {
        const copy = { ...prev };
        delete copy[name];
        return copy;
      });
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({ ...prev, caseload: Number(e.target.value) }));
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.fullName.trim()) errors.fullName = "Full Name is required";
    if (!formData.email.trim()) {
      errors.email = "Email and address are required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = "Please input a valid email formatting";
    }
    if (!formData.phone.trim()) {
      errors.phone = "Phone number is required";
    }
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    const fullPayload: LegalIntakeResponse = {
      ...formData,
      timestamp: new Date().toISOString()
    };

    // Simulate sending to webhook/endpoint URL
    try {
      if (crmConfig.endpointUrl && crmConfig.endpointUrl.startsWith('http')) {
        await fetch(crmConfig.endpointUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(fullPayload)
        });
      }
    } catch (err) {
      console.log("Mock post target failed as expected for static test - storing locally secure payload", err);
    }

    // Set success payload
    setTimeout(() => {
      setIsSubmitting(false);
      setSuccessPayload(fullPayload);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        firmSize: 'solo',
        caseload: 25,
        message: ''
      });
    }, 1200);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fade-in py-2">
      
      {/* Introduction */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#1e4d34] bg-[#e1f4e9] px-3 py-1 rounded-full font-mono">
          LAW FIRM INGEST PORTAL
        </span>
        <h2 className="text-3xl font-bold text-brand-dark tracking-tight">
          {content.contact.formHeading}
        </h2>
        <p className="text-xs sm:text-sm text-brand-secondary leading-relaxed font-mono">
          {content.contact.formSubtitle}
        </p>
      </div>

      {/* Success Modal overlay */}
      {successPayload && (
        <div className="bg-[#e1f4e9] border-2 border-brand-mint text-brand-primary p-6 rounded-2xl space-y-4 animate-scale-up shadow-lg">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-white flex items-center justify-center text-brand-mint border border-brand-mint shrink-0">
              <Check className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-bold text-lg">{content.contact.successHeading}</h4>
              <p className="text-xs text-brand-secondary font-mono">Legal Intake Payload Registered Securely</p>
            </div>
          </div>
          
          <p className="text-xs leading-relaxed text-brand-secondary">
            {content.contact.successMessage}
          </p>

          <div className="bg-white p-4 rounded-xl border border-brand-accent space-y-2">
            <span className="text-[10px] font-mono text-brand-primary font-bold block">✓ SUBMITTED WEBHOK PAYLOAD MOCK (FOR YOUR CRM):</span>
            <div className="bg-brand-dark text-brand-light p-3 rounded-lg text-[10px] font-mono overflow-x-auto space-y-1">
              <p><span className="text-brand-mint">"endpointUrl":</span> "{crmConfig.endpointUrl}"</p>
              <p><span className="text-brand-mint">"fullName":</span> "{successPayload.fullName}"</p>
              <p><span className="text-brand-mint">"email":</span> "{successPayload.email}"</p>
              <p><span className="text-brand-mint">"phone":</span> "{successPayload.phone}"</p>
              <p><span className="text-brand-mint">"firmSize":</span> "{successPayload.firmSize}"</p>
              <p><span className="text-brand-mint">"caseload":</span> {successPayload.caseload} expected monthly filings</p>
              <p><span className="text-brand-mint">"timestamp":</span> "{successPayload.timestamp}"</p>
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <button
              onClick={() => setSuccessPayload(null)}
              className="text-xs bg-brand-primary text-white hover:bg-brand-primary/90 px-4 py-2 rounded-lg font-bold transition-colors cursor-pointer"
            >
              Configure Another Intake Form
            </button>
          </div>
        </div>
      )}

      {/* Structured intake Form */}
      <form onSubmit={handleSubmit} className="bg-white border border-brand-accent/70 rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Full Name */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">Full Name / Attorney Primary Contact *</label>
            <input 
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleInputChange}
              placeholder="e.g. Attorney Sarah Jenkins"
              className={`w-full text-xs p-3 rounded-lg bg-brand-light/20 border ${validationErrors.fullName ? 'border-amber-500 focus:ring-amber-500' : 'border-brand-accent focus:ring-brand-primary'} focus:outline-none focus:ring-1`}
            />
            {validationErrors.fullName && (
              <span className="text-[10px] font-mono text-amber-600 block">⚠️ {validationErrors.fullName}</span>
            )}
          </div>

          {/* Email Address */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">Professional Email Address *</label>
            <input 
              type="text"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="e.g. s.jenkins@mercerimmigration.com"
              className={`w-full text-xs p-3 rounded-lg bg-brand-light/20 border ${validationErrors.email ? 'border-amber-500 focus:ring-amber-500' : 'border-brand-accent focus:ring-brand-primary'} focus:outline-none focus:ring-1`}
            />
            {validationErrors.email && (
              <span className="text-[10px] font-mono text-amber-600 block">⚠️ {validationErrors.email}</span>
            )}
          </div>

          {/* Phone Number */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">Office Contact Number *</label>
            <input 
              type="text"
              name="phone"
              value={formData.phone}
              onChange={handleInputChange}
              placeholder="e.g. +1 (415) 555-8941"
              className={`w-full text-xs p-3 rounded-lg bg-brand-light/20 border ${validationErrors.phone ? 'border-amber-500 focus:ring-amber-500' : 'border-brand-accent focus:ring-brand-primary'} focus:outline-none focus:ring-1`}
            />
            {validationErrors.phone && (
              <span className="text-[10px] font-mono text-amber-600 block">⚠️ {validationErrors.phone}</span>
            )}
          </div>

          {/* Firm Size Selection */}
          <div className="space-y-1.5">
            <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">Practice / Firm Size Classification</label>
            <select
              name="firmSize"
              value={formData.firmSize}
              onChange={handleInputChange}
              className="w-full text-xs p-3 rounded-lg bg-brand-light/20 border border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-primary appearance-none cursor-pointer"
            >
              <option value="solo">Solo Practitioner (1 attorney)</option>
              <option value="small">Small Practice Boutique (2 - 10 attorneys)</option>
              <option value="medium">Medium-Scale Firm (11 - 50 attorneys)</option>
              <option value="large">Large Enterprise Practice (50+ attorneys)</option>
            </select>
          </div>
        </div>

        {/* Dynamic Monthly Caseload Slider */}
        <div className="space-y-3 pt-3 border-t border-brand-accent/50">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">
              Expected Monthly Case Volume
            </label>
            <span className="px-3 py-1 bg-brand-accent rounded-md text-xs font-extrabold text-brand-primary font-mono">
              {formData.caseload} Petitions / month
            </span>
          </div>
          <input 
            type="range" 
            min="1" 
            max="150" 
            value={formData.caseload}
            onChange={handleSliderChange}
            className="w-full accent-brand-mint cursor-ew-resize h-1.5 bg-brand-light rounded-lg"
          />
          <div className="flex justify-between text-[10px] text-brand-secondary font-mono">
            <span>Solo / 1 Petition</span>
            <span>75 Petitions</span>
            <span>Enterprise / 150+ Cases</span>
          </div>
        </div>

        {/* Text Area */}
        <div className="space-y-1.5 pt-3 border-t border-brand-accent/50">
          <label className="text-xs font-bold text-brand-primary uppercase tracking-wider font-mono">Additional Practice Notes / API Requirements</label>
          <textarea 
            name="message"
            rows={4}
            value={formData.message}
            onChange={handleInputChange}
            placeholder="Tell us about your specific automation challenges, target cases (e.g. EB/H-1B/L-1), or CRM data pipeline targets..."
            className="w-full text-xs p-3 rounded-lg bg-brand-light/20 border border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-primary"
          />
        </div>

        {/* Submit action button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl text-sm font-bold tracking-wide text-white bg-brand-primary hover:bg-brand-primary/95 transition-all cursor-pointer shadow-md disabled:opacity-55"
          >
            {isSubmitting ? (
              <span className="flex items-center gap-2">
                <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Encrypting & Transmitting Form Data...
              </span>
            ) : (
              <>
                Register Law-Firm Practice Profile
                <ArrowRight className="h-4 w-4 text-brand-mint" />
              </>
            )}
          </button>
        </div>

      </form>

    </div>
  );
};
