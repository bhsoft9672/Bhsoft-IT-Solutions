import React from 'react';
import type { Metadata } from 'next';
import IndustrySolutionsSection from '@/components/IndustrySolutionsSection';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Industries We Serve | Digital & AI Automation Solutions',
  description: 'Industry-specific websites, booking systems, AI voice agents, and workflow automation for healthcare, e-commerce, real estate, and agencies.',
};

export default function IndustriesPage() {
  return (
    <main className="min-h-screen bg-white">
      <IndustrySolutionsSection />
      <FinalCtaSection />
    </main>
  );
}
