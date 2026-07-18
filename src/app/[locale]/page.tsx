'use client';

import React from 'react';
import LandingNavbar from '@/components/landing/LandingNavbar';
import HeroSection from '@/components/landing/HeroSection';
import HowItWorksSection from '@/components/landing/HowItWorksSection';
import FeaturesSection from '@/components/landing/FeaturesSection';
import AIAssistantSection from '@/components/landing/AIAssistantSection';
import TrustSection from '@/components/landing/TrustSection';
import CTASection from '@/components/landing/CTASection';
import LandingFooter from '@/components/landing/LandingFooter';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-brand-bg w-full">
      {/* Premium Sticky Navigation */}
      <LandingNavbar />

      {/* Main Content Sections */}
      <main className="flex-1 w-full">
        {/* Hero Section with Interactive Floating Mockups */}
        <HeroSection />

        {/* Timeline Workflow Section */}
        <HowItWorksSection />

        {/* Detailed Verification Features & Bento Grid */}
        <FeaturesSection />

        {/* Chat-Simulating AI Clinical Triage Showcase */}
        <AIAssistantSection />

        {/* Compliance, Privacy & Security Section */}
        <TrustSection />

        {/* Final CTA Gradient Banner */}
        <CTASection />
      </main>

      {/* Premium Dark Inverted Footer */}
      <LandingFooter />
    </div>
  );
}
