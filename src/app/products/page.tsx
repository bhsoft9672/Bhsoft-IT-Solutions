import React from 'react';
import type { Metadata } from 'next';
import ProductsShowcaseSection from '@/components/ProductsShowcaseSection';
import FinalCtaSection from '@/components/FinalCtaSection';

export const metadata: Metadata = {
  title: 'Ready-to-Deploy AI Products & Software Engines',
  description: 'Explore BHSOFT ready-to-deploy software products including Voice AI Desk and OmniFlow WhatsApp Engine.',
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-white">
      <ProductsShowcaseSection />
      <FinalCtaSection />
    </main>
  );
}
