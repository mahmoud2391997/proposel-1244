/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { SiteContent, CRMConfiguration } from './types';

export const INITIAL_CONTENT: SiteContent = {
  home: {
    heroTagline: "INTRODUCING QUIMIGRATE.AI",
    heroHeading: "Immigration-form completion, simplified by conversational AI.",
    heroDescription: "Streamline petition preparation for both individuals and progressive law firms. Our specialized chatbot acts as an automated guide—turning complex legal forms into fluid, error-free interactive conversations.",
    ctaButtonText: "Launch Interactive App",
    secondaryCtaText: "Law-Firm Intake Portal",
    featuresHeading: "Crafted for speed. Secured for peace of mind.",
    featuresSubtitle: "See how Quimigrate.AI's purpose-built features transition static petitioner data into immigration-ready filings in general steps.",
    features: [
      {
        id: "feat-1",
        title: "Adaptive Chatbot Interface",
        description: "Guide clients or petitioners dynamically through an elegant conversational workflow. Replace intimidating form inputs with simple, context-aware chatbot questions that build a precise profile.",
        iconType: "chat"
      },
      {
        id: "feat-2",
        title: "Intelligent PDF Auto-Fill",
        description: "Say goodbye to redundant data entry. Quimigrate.AI binds chatbot responses instantly to standard immigration PDF layouts (including Form I-129, I-130, I-485, and N-400) with complete field safety.",
        iconType: "document"
      },
      {
        id: "feat-3",
        title: "Interactive Safety Checklists",
        description: "Maintain bulletproof accuracy. The system dynamically generates step-by-step document checksheets tailored specifically to the selected immigration path, ensuring zero missed annexes.",
        iconType: "checklist"
      }
    ]
  },
  about: {
    storyHeading: "Crafting the Future of Border Mobility",
    storyText1: "Quimigrate, our parent suite, set out to solve a massive pain point in legal filings: the exhausting, stressful friction of completing immigration petitions. While standard law firm software was clunky, confusing, and expensive, individual applicants had even fewer resources, navigating complex government requirements in the dark.",
    storyText2: "As conversational technology advanced, we realized we could compress multiple weeks of stressful paperwork into an absolute fraction of the time. Quimigrate.AI was spun off as a dedicated micro-site and playground to deliver our next-generation conversational form filler directly into the hands of global immigration applicants and corporate law practices. Today, we're building a simpler gateway to global talent.",
    founderHeading: "Meet the Founder",
    founderName: "Sophia Mercer",
    founderRole: "Founder & Chief Architect of Quimigrate",
    founderBio: "After spending years helping international professionals navigate global tech transfers, Sophia built Quimigrate to eliminate the stressful administrative overhead that delays major careers. Quimigrate.AI represents her vision of border-free human potential backed by secure, compliant conversational engineering.",
    privacyHeading: "Uncompromised Data Security & Strict Compliance",
    privacyText: "Data privacy isn't an afterthought at Quimigrate.AI—it is built into our architecture. All conversation data is protected using AES-256 state-level encryption at rest and secure SSL/TLS protocols in transit. We strictly adhere to HIPAA and GDPR practices, maintaining zero-knowledge data retention scopes for law firms. Your documents are rendered in memory and purged instantly upon successful final packet download."
  },
  contact: {
    formHeading: "Partner with Quimigrate.AI",
    formSubtitle: "This intake portal doubles as a law-firm trial gateway. Tell us about your legal practice or caseload, and our system will configure your dedicated workspace within minutes.",
    successHeading: "Intake Submitted Successfully!",
    successMessage: "Thank you for showing interest. Our integration agent will verify your caseload criteria and follow up with custom enterprise credentials shortly."
  }
};

export const INITIAL_CRM_CONFIG: CRMConfiguration = {
  integrationType: "formspree",
  endpointUrl: "https://formspree.io/f/xbjnqpyz",
  targetEmail: "mahmoudmelsaid1@gmail.com"
};
