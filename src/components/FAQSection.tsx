'use client';

import React, { useState } from 'react';
import { ChevronDown, HelpCircle, MessageSquare, Sparkles } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const toggle = (index: number) => {
    setOpenIdx(openIdx === index ? null : index);
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I have a question regarding project development.')}`;

  const faqs = [
    {
      q: 'What services does BHSoft provide?',
      a: 'BHSoft provides end-to-end digital solutions including Custom Website Development, Full-Stack Web Applications (React, Next.js, Node.js), E-Commerce Platforms, Autonomous AI Agents & Chatbots, AI & Workflow Automation using n8n and Python, Business Process Automation, API & Third-Party Integrations, and White-Label Development Partnerships for marketing agencies.'
    },
    {
      q: 'Can BHSoft build a custom website for my business?',
      a: 'Yes. We build high-performance, responsive, SEO-optimized custom websites tailored specifically to your brand identity and business objectives. We do not use cookie-cutter templates—every site is engineered with modern frameworks like Next.js 16 and Tailwind CSS for sub-second load times and high visitor conversion.'
    },
    {
      q: 'Do you develop AI agents and chatbots?',
      a: 'Yes. We architect intelligent multilingual conversational AI agents across Web and WhatsApp. Our agents connect to your private knowledge base (via vector embeddings and RAG), autonomously answer complex inquiries, qualify high-intent leads, check calendar availability, and book appointments 24/7.'
    },
    {
      q: 'Can you automate our business processes using n8n?',
      a: 'Absolutely. We specialize in enterprise n8n workflow orchestration. We connect disconnected SaaS platforms (CRMs, payment gateways, ERPs, Google Sheets, WhatsApp, Slack, and email) to execute zero-touch operations like automated invoice generation, lead qualification, and cross-database synchronization.'
    },
    {
      q: 'Do you work with international clients?',
      a: 'Yes. BHSoft works with startups, SMEs, and digital agencies across India, the United States, the United Kingdom, the United Arab Emirates, Europe, and Australia. We accommodate flexible time-zone collaboration, global payment gateways (Stripe, PayPal, Wire Transfer), and strict milestone-based delivery.'
    },
    {
      q: 'Do you provide white-label development services?',
      a: 'Yes. Digital marketing agencies, design studios, and software consultancies partner with BHSoft as their behind-the-scenes technology department. We operate under strict white-label non-disclosure agreements (NDAs), delivering high-quality code and platforms while your agency owns the client relationship.'
    },
    {
      q: 'Can you integrate WhatsApp APIs, CRMs, and payment gateways?',
      a: 'Yes. We have deep integration experience with Meta WhatsApp Cloud API, Stripe, Razorpay, PayPal, HubSpot, Salesforce, Zoho, Google APIs, and custom proprietary REST and GraphQL endpoints.'
    },
    {
      q: 'How does the project development process work?',
      a: 'Our process follows 6 transparent phases: 1. Discover (needs analysis) ➔ 2. Strategize (architecture roadmap) ➔ 3. Design (interactive prototypes) ➔ 4. Develop (secure, clean code) ➔ 5. Test & Launch (rigorous QA and deployment) ➔ 6. Support & Scale (ongoing maintenance and enhancements).'
    },
    {
      q: 'Do you provide ongoing maintenance and support?',
      a: 'Yes. We provide comprehensive post-launch SLA support, security monitoring, dependency updates, server optimization, and continuous feature expansion on flexible retainer or on-demand models.'
    },
    {
      q: 'How can I request a project quotation?',
      a: 'You can submit our interactive project inquiry form below with your requirements and estimated budget, or message our engineering desk directly on WhatsApp. We typically respond with a detailed technical breakdown and quotation within 24 business hours.'
    }
  ];

  return (
    <section id="faqs" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Ambient Lighting */}
      <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-cyan-600/10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>KNOWLEDGE BASE &amp; CLARITY</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Frequently Asked <span className="text-gradient-cyan-blue">Questions</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Everything you need to know about our technology stack, AI capabilities, agency partnerships, and development delivery.
          </p>
        </div>

        {/* 10 FAQs Accordion */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl glass-panel border border-white/10 overflow-hidden transition-all duration-200"
              >
                <button
                  onClick={() => toggle(idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 focus:outline-none hover:text-cyan-300 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-white pr-2 font-heading">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-lg bg-slate-900 border border-white/10 text-cyan-400 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-cyan-500/20 border-cyan-400/50 text-cyan-300' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5 font-normal">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Outreach Help */}
        <div className="mt-12 text-center p-6 rounded-2xl glass-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Have a specific question not covered here?</h4>
            <p className="text-xs text-slate-400">Speak directly with a senior solutions engineer right now.</p>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs transition-all hover:scale-105 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
