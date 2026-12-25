import React from 'react';
import HeroSection from '@/components/HeroSection';
import TrustBar from '@/components/TrustBar';
import ServicesSection from '@/components/ServicesSection';
import {
  WebsiteSpotlightSection,
  EcommerceSpotlightSection,
  GrowthSpotlightSection,
  CustomTechDarkSection,
  AutomationExpertiseSection,
  SolutionsGridSection,
} from '@/components/SpotlightSections';
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection';
import ProcessSection from '@/components/ProcessSection';
import SelectedWorkSection from '@/components/SelectedWorkSection';
import TechnologySection from '@/components/TechnologySection';
import WhyBhsoftSection from '@/components/WhyBhsoftSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import PricingSection from '@/components/PricingSection';
import FAQSection from '@/components/FAQSection';
import AuditSection from '@/components/AuditSection';
import FinalCtaSection from '@/components/FinalCtaSection';

export default function HomePage() {
  return (
    <main className="min-h-screen bg-white text-[#1F2937]">
      {/* 0. Clean Light Hero with Animated Gradient, Typewriter & Layered UI Mockups */}
      <HeroSection />

      {/* 1 & 2. Trust Stats Strip + Dual-Row Services Marquee */}
      <TrustBar />

      {/* 3. Services Overview (3x2 Cards) */}
      <ServicesSection />

      {/* 4. Website Development Spotlight (Split + 2x4 Icon Cards) */}
      <WebsiteSpotlightSection />

      {/* 5. E-Commerce Spotlight (Peach Mockup Dashboard + Green Chips) */}
      <EcommerceSpotlightSection />

      {/* 6. Growth & Automation Spotlight (Checklist + Animated Dual-Line SVG Chart) */}
      <GrowthSpotlightSection />

      {/* 7. Custom Technology (Full-Bleed Dark #111827 Band + Code Block) */}
      <CustomTechDarkSection />

      {/* 8. AI & Automation Expertise (Checklist + Config Code Snippet) */}
      <AutomationExpertiseSection />

      {/* 9. Industries (4-Column Crisp White Card Grid) */}
      <IndustrySolutionsSection />

      {/* 10. Solutions (3x3 Outcome-Focused Cards) */}
      <SolutionsGridSection />

      {/* 11. Process (7-Step Horizontal Timeline) */}
      <ProcessSection />

      {/* 12. Recent Projects (Real BHSOFT Portfolio with .webp Previews) */}
      <SelectedWorkSection />

      {/* 13. Orbital Technology Stack + 2x3 Bento Grid */}
      <TechnologySection />

      {/* 14. Why Businesses Choose BHSOFT (3x3 Borderless Grid) */}
      <WhyBhsoftSection />

      {/* 15. Testimonials (Dashed Border Cards) */}
      <TestimonialsSection />

      {/* 16. Packages (4-Column Tier Cards with Recommended Business Tier) */}
      <PricingSection />

      {/* 17. FAQ Accordion */}
      <FAQSection />

      {/* 18. Free Website & Automation Audit (Peach-to-Mint Gradient Card) */}
      <AuditSection />

      {/* 19. Pre-Footer Dark Final CTA Banner */}
      <FinalCtaSection />
    </main>
  );
}
