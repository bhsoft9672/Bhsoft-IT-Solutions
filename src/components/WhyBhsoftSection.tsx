'use client';

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export default function WhyBhsoftSection() {
  const pillars = [
    {
      title: 'Business-focused solutions',
      desc: 'Every feature is tied to real operational time saved, better leads, or smoother revenue.',
    },
    {
      title: 'Modern technology stack',
      desc: 'Built on Next.js, React, Node.js, PostgreSQL, n8n, and official Meta & OpenAI APIs.',
    },
    {
      title: 'Conversion-focused design',
      desc: 'Clear hierarchy, fast CTAs, and intuitive user flows built to convert visitors.',
    },
    {
      title: 'SEO-friendly development',
      desc: 'Semantic HTML, clean metadata, sitemaps, schema markup, and llms.txt out of the box.',
    },
    {
      title: 'Performance optimization',
      desc: 'Lightweight builds, optimized images, and Core Web Vitals tuned for instant loading.',
    },
    {
      title: 'Mobile-first development',
      desc: 'Crisp, responsive layouts tested across phones, tablets, and desktop screens.',
    },
    {
      title: 'Transparent communication',
      desc: 'Direct updates with engineers over WhatsApp and clear milestone tracking.',
    },
    {
      title: 'Long-term support',
      desc: 'Post-launch monitoring, prompt refinements, security updates, and scaling help.',
    },
    {
      title: 'One digital partner',
      desc: 'Websites, online stores, AI agents, voice calling, and automation under one roof.',
    },
  ];

  return (
    <section id="why-bhsoft" className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="ib-kicker">Why BHSOFT</span>
          <h2
            className="font-bold text-[#1F2937] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            Why businesses choose BHSOFT
          </h2>
        </div>

        {/* 3x3 Clean Borderless Items with Hairline Bottom Borders Only */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-2">
          {pillars.map((p) => (
            <div key={p.title} className="py-6 border-b border-[#E5E7EB] flex items-start gap-3.5">
              <CheckCircle2 className="w-5 h-5 text-[#FF6B1A] shrink-0 mt-0.5" />
              <div>
                <h3 className="text-[17px] font-bold text-[#1F2937]">{p.title}</h3>
                <p className="text-[14.5px] text-[#64748B] leading-[1.6] mt-1">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
