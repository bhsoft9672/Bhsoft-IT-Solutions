'use client';

import React from 'react';
import {
  Globe,
  Bot,
  PhoneCall,
  Workflow,
  MessageSquare,
  ShoppingCart,
  Smartphone,
  Cpu,
  Database,
  Search,
  Layers,
  ShieldCheck,
  Code2,
  Zap,
  Handshake,
  Cloud,
} from 'lucide-react';

export default function TrustBar() {
  const stats = [
    { value: '10', suffix: '+', label: 'Core digital services', color: 'text-[#0B5FFF]' },
    { value: '9', suffix: '+', label: 'Live platforms showcased', color: 'text-[#0284C7]' },
    { value: '24/7', suffix: '', label: 'AI agent availability', color: 'text-[#0B5FFF]' },
    { value: '98', suffix: '%', label: 'Speed-first target', color: 'text-[#0284C7]' },
  ];

  const row1 = [
    { label: 'Website Development', icon: Globe, tone: 'or' },
    { label: 'Next.js & React', icon: Code2, tone: 'gr' },
    { label: 'E-Commerce Stores', icon: ShoppingCart, tone: 'or' },
    { label: 'AI Agents & Chatbots', icon: Bot, tone: 'gr' },
    { label: 'AI Voice Calling Agents', icon: PhoneCall, tone: 'or' },
    { label: 'Custom SaaS & Apps', icon: Cpu, tone: 'gr' },
    { label: 'API Integrations', icon: Layers, tone: 'or' },
    { label: 'Mobile App Development', icon: Smartphone, tone: 'gr' },
  ];

  const row2 = [
    { label: 'n8n Workflow Automation', icon: Workflow, tone: 'gr' },
    { label: 'WhatsApp Cloud API', icon: MessageSquare, tone: 'or' },
    { label: 'Technical SEO', icon: Search, tone: 'gr' },
    { label: 'CRM & Lead Pipelines', icon: Database, tone: 'or' },
    { label: 'Speed Optimization', icon: Zap, tone: 'gr' },
    { label: 'White-Label Partner', icon: Handshake, tone: 'or' },
    { label: 'Cloud Deployment', icon: Cloud, tone: 'gr' },
    { label: 'Security & Support', icon: ShieldCheck, tone: 'or' },
  ];

  const renderChip = (item: { label: string; icon: React.ElementType; tone: string }, key: string) => {
    const Icon = item.icon;
    return (
      <span
        key={key}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#E5E7EB] text-[13.5px] font-semibold text-[#0F172A] shadow-[0_1px_2px_rgba(31,41,55,0.03)] whitespace-nowrap shrink-0"
      >
        <Icon className={`w-4 h-4 shrink-0 ${item.tone === 'or' ? 'text-[#0B5FFF]' : 'text-[#0284C7]'}`} />
        <span>{item.label}</span>
      </span>
    );
  };

  return (
    <>
      {/* Section 1: Bordered Trust & Stats Strip */}
      <section className="bg-white border-y border-[#E5E7EB] py-10 sm:py-12">
        <div className="ib-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_2fr] gap-8 lg:gap-10 items-center">
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.025em] leading-[1.25] max-w-md"
              style={{ fontSize: 'clamp(21px, 2.2vw, 27px)' }}
            >
              Building digital systems for businesses that want to automate &amp; grow.
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6">
              {stats.map((st, idx) => (
                <div
                  key={st.label}
                  className={`px-4 first:pl-0 sm:first:pl-6 sm:border-l border-[#E5E7EB] ${
                    idx % 2 === 1 ? 'border-l sm:border-l' : ''
                  }`}
                >
                  <div className="text-[32px] sm:text-[38px] font-extrabold text-[#0F172A] tracking-[-0.03em] leading-none">
                    {st.value}
                    <span className={st.color}>{st.suffix}</span>
                  </div>
                  <div className="text-[13.5px] text-[#64748B] font-medium mt-2">
                    {st.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Dual-Row Infinite Services Marquee */}
      <section aria-label="Services we offer" className="bg-[#F8FAFC] border-b border-[#E5E7EB] py-7 overflow-hidden ib-marquee-wrap">
        <div className="space-y-3">
          <div className="ib-marquee-left gap-3 pr-3">
            {[...row1, ...row1].map((item, idx) => renderChip(item, `r1-${idx}`))}
          </div>
          <div className="ib-marquee-right gap-3 pr-3">
            {[...row2, ...row2].map((item, idx) => renderChip(item, `r2-${idx}`))}
          </div>
        </div>
      </section>
    </>
  );
}
