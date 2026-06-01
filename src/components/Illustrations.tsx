import React from 'react';

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Custom minimal SVG drawing of Chat Bubbles
export const ChatIllustration: React.FC<{ className?: string }> = ({ className = "h-40 w-40" }) => {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className} animate-float`}
    >
      {/* Background soft circle */}
      <circle cx="100" cy="100" r="85" className="fill-brand-light/70 stroke-brand-accent/40" strokeWidth="2" />
      
      {/* Grid accents */}
      <line x1="50" y1="100" x2="150" y2="100" className="stroke-brand-accent/20" strokeDasharray="4 4" />
      <line x1="100" y1="50" x2="100" y2="150" className="stroke-brand-accent/20" strokeDasharray="4 4" />

      {/* Primary chat bubble */}
      <rect x="35" y="45" width="110" height="60" rx="16" className="fill-white stroke-brand-primary" strokeWidth="3" />
      {/* Chat bubble tail */}
      <path d="M45 105 L45 120 L60 105 Z" className="fill-white stroke-brand-primary" strokeWidth="3" strokeLinejoin="round" />
      
      {/* Placeholder lines inside primary bubble */}
      <rect x="50" y="60" width="80" height="6" rx="3" className="fill-brand-primary/80" />
      <rect x="50" y="74" width="60" height="6" rx="3" className="fill-brand-secondary/60" />
      <rect x="50" y="88" width="45" height="4" rx="2" className="fill-brand-secondary/30" />

      {/* Secondary chat bubble (AI chatbot response) */}
      <rect x="65" y="110" width="105" height="50" rx="14" className="fill-brand-primary stroke-brand-primary" strokeWidth="2" />
      {/* Secondary bubble tail */}
      <path d="M150 160 L155 172 L140 160 Z" className="fill-brand-primary stroke-brand-primary" strokeWidth="2" strokeLinejoin="round" />

      {/* Micro indicator dots of chat */}
      <circle cx="95" cy="135" r="4" className="fill-white" />
      <circle cx="115" cy="135" r="4" className="fill-white opacity-80" />
      <circle cx="135" cy="135" r="4" className="fill-white opacity-40" />

      {/* Sparkle rating of AI helper */}
      <path d="M155 35 L158 42 L165 43 L160 48 L161 55 L155 51 L149 55 L150 48 L145 43 L152 42 Z" className="fill-brand-mint" />
    </svg>
  );
};

// Custom minimal SVG drawing of Checklist
export const ChecklistIllustration: React.FC<{ className?: string }> = ({ className = "h-40 w-40" }) => {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className} animate-float`}
      style={{ animationDelay: '0.8s' }}
    >
      {/* Background shape */}
      <rect x="25" y="25" width="150" height="150" rx="24" className="fill-brand-light/60 stroke-brand-accent/30" strokeWidth="2" />
      
      {/* List sheet */}
      <rect x="45" y="45" width="110" height="110" rx="12" className="fill-white stroke-brand-primary" strokeWidth="3" />

      {/* Checked item 1 */}
      <rect x="60" y="65" width="16" height="16" rx="4" className="fill-brand-mint/20 stroke-brand-mint" strokeWidth="2" />
      <path d="M64 73 L68 77 L73 69" stroke="var(--color-brand-mint)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="85" y="70" width="55" height="6" rx="3" className="fill-brand-primary/80" />

      {/* Checked item 2 */}
      <rect x="60" y="93" width="16" height="16" rx="4" className="fill-brand-mint/20 stroke-brand-mint" strokeWidth="2" />
      <path d="M64 101 L68 105 L73 97" stroke="var(--color-brand-mint)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="85" y="98" width="45" height="6" rx="3" className="fill-brand-primary/80" />

      {/* Pending item 3 */}
      <rect x="60" y="121" width="16" height="16" rx="4" className="stroke-brand-secondary/40" strokeWidth="2" />
      <rect x="85" y="126" width="50" height="6" rx="3" className="fill-brand-secondary/30" />

      {/* Success seal */}
      <circle cx="150" cy="140" r="18" className="fill-brand-primary" />
      <path d="M144 140 L148 144 L156 136" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
};

// Custom minimal SVG drawing of PDF/Tax/Immigration Document
export const DocumentIllustration: React.FC<{ className?: string }> = ({ className = "h-40 w-40" }) => {
  return (
    <svg 
      viewBox="0 0 200 200" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={`${className} animate-float`}
      style={{ animationDelay: '1.6s' }}
    >
      <circle cx="100" cy="100" r="85" className="fill-brand-light/50 stroke-brand-accent/20" strokeWidth="1.5" />
      
      {/* File Base */}
      <path d="M55 40 L115 40 L145 70 L145 160 L55 160 Z" className="fill-white stroke-brand-primary" strokeWidth="3" strokeLinejoin="round" />
      {/* Folded edge */}
      <path d="M115 40 L115 70 L145 70" className="fill-brand-accent stroke-brand-primary" strokeWidth="3" strokeLinejoin="round" />

      {/* Header bar */}
      <rect x="70" y="60" width="35" height="10" rx="3" className="fill-brand-primary" />
      <rect x="70" y="80" width="60" height="6" rx="3" className="fill-brand-secondary/60" />

      {/* Checkbox fields inside document */}
      <rect x="70" y="98" width="10" height="10" rx="2" className="stroke-brand-mint" strokeWidth="2" />
      <rect x="88" y="100" width="42" height="6" rx="3" className="fill-brand-secondary/30" />

      <rect x="70" y="116" width="10" height="10" rx="2" className="stroke-brand-primary/40" strokeWidth="1.5" />
      <rect x="88" y="118" width="42" height="6" rx="3" className="fill-brand-secondary/30" />

      <rect x="70" y="134" width="10" height="10" rx="2" className="stroke-brand-primary/40" strokeWidth="1.5" />
      <rect x="88" y="136" width="30" height="6" rx="3" className="fill-brand-secondary/30" />

      {/* Decorative Stamp */}
      <line x1="120" y1="135" x2="135" y2="150" className="stroke-brand-mint opacity-60" strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
};
