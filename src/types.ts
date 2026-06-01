/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconType: 'chat' | 'checklist' | 'document';
}

export interface FounderTeam {
  name: string;
  role: string;
  bio: string;
  avatarUrl: string;
}

export interface HomeContent {
  heroTagline: string;
  heroHeading: string;
  heroDescription: string;
  ctaButtonText: string;
  secondaryCtaText: string;
  featuresHeading: string;
  featuresSubtitle: string;
  features: FeatureItem[];
}

export interface AboutContent {
  storyHeading: string;
  storyText1: string;
  storyText2: string;
  founderHeading: string;
  founderName: string;
  founderRole: string;
  founderBio: string;
  privacyHeading: string;
  privacyText: string;
}

export interface ContactContent {
  formHeading: string;
  formSubtitle: string;
  successHeading: string;
  successMessage: string;
}

export interface SiteContent {
  home: HomeContent;
  about: AboutContent;
  contact: ContactContent;
}

export interface CRMConfiguration {
  integrationType: 'formspree' | 'hubspot' | 'zapier' | 'email';
  endpointUrl: string;
  targetEmail: string;
}

export interface LegalIntakeResponse {
  fullName: string;
  email: string;
  phone: string;
  firmSize: 'solo' | 'small' | 'medium' | 'large';
  caseload: number;
  message: string;
  timestamp: string;
}
