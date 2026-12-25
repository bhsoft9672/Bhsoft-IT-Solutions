'use client';

import React from 'react';
import Link from 'next/link';
import { Check } from 'lucide-react';

export default function PricingSection() {
  const tiers = [
    {
      name: 'Starter',
      desc: 'For local businesses launching their first fast website or single WhatsApp workflow.',
      features: [
        'Modern responsive website or landing page',
        'Single AI chatbot or WhatsApp trigger',
        'Contact form wired to email & CRM',
        'Basic SEO & Core Web Vitals setup',
        '14-day post-launch support',
      ],
      recommended: false,
    },
    {
      name: 'Business',
      desc: 'For growing businesses automating lead capture, bookings, and customer support.',
      features: [
        'Multi-page Next.js site or online store',
        'WhatsApp Cloud API + AI lead assistant',
        'n8n automation & calendar booking sync',
        'Technical SEO & schema markup',
        'Admin dashboard & analytics',
        '30-day dedicated engineering support',
      ],
      recommended: true,
    },
    {
      name: 'Professional',
      desc: 'For teams ready for AI voice calling agents, custom portals, and deep CRM sync.',
      features: [
        'Custom web app or booking portal',
        'AI Voice Calling Agent (Inbound/Outbound)',
        'Multi-tool CRM & payment automation',
        'API & third-party webhook ecosystem',
        'Speed optimization & security hardening',
        'Priority support & refinements',
      ],
      recommended: false,
    },
    {
      name: 'Enterprise',
      desc: 'For startups, agencies, and multi-outlet brands needing full bespoke platforms.',
      features: [
        'Full-stack SaaS, mobile apps & admin panel',
        'White-label agency delivery available',
        'Custom RAG knowledge base & LLM routing',
        'Multi-region cloud deployment & backups',
        'Dedicated engineering SLA & monitoring',
        'Long-term roadmap partnership',
      ],
      recommended: false,
    },
  ];

  return (
    <section id="packages" className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="ib-kicker">Packages</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            Flexible packages, honest quotes
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            Every project is scoped to your exact workflow — transparent deliverables with no hidden retainers.
          </p>
        </div>

        {/* 4-Column Packages Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-[18px] bg-white p-6 flex flex-col justify-between transition-all ${
                tier.recommended
                  ? 'border-2 border-[#0B5FFF] shadow-[0_2px_4px_rgba(31,41,55,0.05),0_18px_42px_rgba(11, 95, 255,0.14)]'
                  : 'border border-[#E5E7EB] shadow-[0_1px_2px_rgba(31,41,55,0.04)] hover:border-[#93C5FD]'
              }`}
            >
              {tier.recommended && (
                <span className="absolute -top-3.5 left-5 px-3 py-1 rounded-full bg-[#0B5FFF] text-white text-[11.5px] font-bold shadow-sm">
                  Recommended
                </span>
              )}

              <div>
                <h3 className="text-[20px] font-bold text-[#0F172A]">{tier.name}</h3>
                <p className="text-[13.5px] text-[#64748B] leading-[1.55] mt-1.5 min-h-[42px]">
                  {tier.desc}
                </p>

                <div className="my-5 py-4 border-y border-[#E5E7EB]">
                  <div className="text-[24px] font-extrabold text-[#0F172A] leading-tight">
                    Custom quote
                  </div>
                  <div className="text-[12.5px] text-[#64748B] mt-0.5">
                    Priced to your scope — no hidden costs
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-[#0F172A]">
                      <Check className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-7">
                <Link
                  href={`/contact?package=${encodeURIComponent(tier.name)}`}
                  className={tier.recommended ? 'ib-btn-p w-full' : 'ib-btn-s w-full'}
                >
                  Get Custom Quote
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
