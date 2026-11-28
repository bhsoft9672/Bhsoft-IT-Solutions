'use client';

import React from 'react';
import PromoBanner from '@/components/PromoBanner';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import TrustValueSection from '@/components/TrustValueSection';
import ServicesSection from '@/components/ServicesSection';
import WhiteLabelSection from '@/components/WhiteLabelSection';
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection';
import TrendingSolutionsSection from '@/components/TrendingSolutionsSection';
import ProductsShowcaseSection from '@/components/ProductsShowcaseSection';
import ProcessSection from '@/components/ProcessSection';
import WhyBhsoftSection from '@/components/WhyBhsoftSection';
import SelectedWorkSection from '@/components/SelectedWorkSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import ContactLeadForm from '@/components/ContactLeadForm';
import FinalCtaSection from '@/components/FinalCtaSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#070B14] text-white selection:bg-cyan-500 selection:text-black">
      {/* 0. Top Special Announcement Banner */}
      <PromoBanner />

      {/* 1. Full-Screen 3D Hero */}
      <HeroSection />

      {/* 2. Trust Bar Immediately Below Hero */}
      <TrustBar />

      {/* 3. Trust & Value Proposition (Brief Section 4) */}
      <TrustValueSection />

      {/* 4. Services Section with Interactive 3D/Modal Experience (Brief Section 5) */}
      <ServicesSection />

      {/* 5. White-Label Agency Development Partnership (Brief Section 10) */}
      <WhiteLabelSection />

      {/* 6. Industry Solutions & Domain Directory (Brief Section 6 + Attachment 2) */}
      <IndustrySolutionsSection />

      {/* 7. Trending Solutions & Turnkey Blueprints Explorer (Attachment 1) */}
      <TrendingSolutionsSection />

      {/* 8. Pre-Built Ready-to-Deploy Software Products */}
      <ProductsShowcaseSection />

      {/* 9. Engineering Process Timeline (Brief Section 7) */}
      <ProcessSection />

      {/* 10. Why Businesses Choose BHSOFT (Brief Section 8) */}
      <WhyBhsoftSection />

      {/* 11. Selected Work & Production Platforms with Live URLs (Brief Section 9) */}
      <SelectedWorkSection />

      {/* 12. Verified Feedback & Client Testimonials (Brief Section 11) */}
      <TestimonialsSection />

      {/* 13. Comprehensive FAQ Section (Brief Section 12) */}
      <FAQSection />

      {/* 14. Lead Capture & Direct Consultation Section (Brief Section 14) */}
      <ContactLeadForm />

      {/* 15. Final Grand Call to Action (Brief Section 13) */}
      <FinalCtaSection />
    </main>
  );
}
