import React from 'react';
import type { Metadata } from 'next';
import TrendingSolutionsSection from '@/components/TrendingSolutionsSection';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Turnkey App & SaaS Blueprints',
  description: 'Browse production-tested software blueprints for on-demand apps, fintech, healthcare, e-commerce, and AI SaaS platforms.',
};

export default function TrendingSolutionsPage() {
  return (
    <main className="min-h-screen bg-white">
      <TrendingSolutionsSection />
      <FinalCtaSection />
    </main>
  );
}
