'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Building2,
  Briefcase,
  LayoutTemplate,
  Stethoscope,
  ShoppingBag,
  Rocket,
  PanelsTopLeft,
  Code2,
  Check,
  CheckCircle2,
  TrendingUp,
  Handshake,
  Bot,
  UtensilsCrossed,
  Workflow,
  Users,
  Sparkles,
} from 'lucide-react';

export function WebsiteSpotlightSection() {
  const siteTypes = [
    { title: 'Business Websites', icon: Briefcase, tone: 'or' },
    { title: 'Corporate Websites', icon: Building2, tone: 'gr' },
    { title: 'Portfolio Websites', icon: LayoutTemplate, tone: 'or' },
    { title: 'Clinic & Lab Portals', icon: Stethoscope, tone: 'gr' },
    { title: 'E-Commerce Websites', icon: ShoppingBag, tone: 'or' },
    { title: 'Landing Pages', icon: Rocket, tone: 'gr' },
    { title: 'Web App Dashboards', icon: PanelsTopLeft, tone: 'or' },
    { title: 'Custom Websites', icon: Code2, tone: 'gr' },
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Copy */}
          <div className="space-y-5">
            <span className="ib-kicker">Website development</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Websites built for business, not just for looks.
            </h2>
            <p className="text-[17px] text-[#64748B] leading-[1.65] max-w-xl">
              Every website we engineer is mobile-first, speed-optimised, SEO-structured, and connected to WhatsApp or your CRM so inquiries never slip through the cracks.
            </p>
            <div className="pt-2">
              <Link href="/services/web-development" className="ib-btn-p">
                <span>Build My Website</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right 2x4 Compact Horizontal Icon Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {siteTypes.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href="/services/web-development"
                  className="ib-card p-4 flex items-center gap-3.5 group"
                >
                  <div
                    className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${
                      item.tone === 'or'
                        ? 'bg-[#EFF6FF] text-[#0B5FFF]'
                        : 'bg-[#ECFEFF] text-[#0284C7]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[15.5px] font-bold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                    {item.title}
                  </h3>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function EcommerceSpotlightSection() {
  const chips = [
    'Custom Storefront',
    'UPI & Stripe',
    'WhatsApp Checkout',
    'Product Management',
    'Order Tracking',
    'Multi-Currency',
    'Coupons & Offers',
    'Shipping Sync',
    'Admin Dashboard',
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Peach Container Framing Elevated Store Dashboard Mockup */}
          <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[24px] p-5 sm:p-8 order-2 lg:order-1">
            <div
              className="bg-white border border-[#E5E7EB] rounded-[18px] p-5 sm:p-6 space-y-5"
              style={{ boxShadow: '0 2px 4px rgba(31,41,55,0.04), 0 16px 40px rgba(31,41,55,0.08)' }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-[15px] font-bold text-[#0F172A]">Store dashboard</div>
                  <div className="text-[12px] text-[#64748B]">Direct orders • Zero aggregator fees</div>
                </div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#ECFEFF] text-[#0E7490] text-[11.5px] font-bold border border-[#A5F3FC]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                  Live
                </span>
              </div>

              {/* KPI Strip */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { label: 'Orders', value: '184', accent: 'text-[#0F172A]' },
                  { label: 'Revenue', value: '₹3.2L', accent: 'text-[#0284C7]' },
                  { label: 'Conv. rate', value: '3.4%', accent: 'text-[#0B5FFF]' },
                ].map((k) => (
                  <div key={k.label} className="rounded-[12px] bg-[#F8FAFC] border border-[#E5E7EB] p-3">
                    <div className="text-[11px] font-medium text-[#64748B]">{k.label}</div>
                    <div className={`text-[18px] font-extrabold mt-0.5 ${k.accent}`}>{k.value}</div>
                  </div>
                ))}
              </div>

              {/* 3 Product Tiles */}
              <div className="grid grid-cols-3 gap-2.5">
                {[
                  { name: 'Handloom Rug', price: '₹12,900', bg: 'bg-[#EFF6FF]' },
                  { name: 'Chef Combo', price: '₹649', bg: 'bg-[#ECFEFF]' },
                  { name: 'Apparel Drop', price: '₹1,499', bg: 'bg-[#F1F5F9]' },
                ].map((p) => (
                  <div key={p.name} className="rounded-[12px] border border-[#E5E7EB] p-2.5 space-y-2">
                    <div className={`h-14 rounded-[8px] ${p.bg}`} />
                    <div className="text-[11.5px] font-bold text-[#0F172A] truncate">{p.name}</div>
                    <div className="text-[11.5px] font-semibold text-[#64748B]">{p.price}</div>
                  </div>
                ))}
              </div>

              {/* Full-width Orange Pay button */}
              <div className="w-full py-2.5 rounded-[10px] bg-[#0B5FFF] text-white text-center text-[13.5px] font-bold shadow-[0_6px_16px_-6px_rgba(11, 95, 255,0.55)]">
                Pay with UPI • Confirm on WhatsApp
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="space-y-5 order-1 lg:order-2">
            <span className="ib-kicker ib-kicker-g">E-commerce</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Turn your products into a powerful online store
            </h2>
            <p className="text-[17px] text-[#64748B] leading-[1.65] max-w-xl">
              Sell globally with fast Next.js storefronts, instant UPI/Stripe checkouts, automated WhatsApp order alerts, and zero third-party commission overhead.
            </p>

            {/* 9 Green-Check Pill Chips */}
            <div className="flex flex-wrap gap-2 pt-1">
              {chips.map((c) => (
                <span key={c} className="ib-chip ib-chip-gr !py-1.5 !px-3 !text-[13px]">
                  <Check className="w-3.5 h-3.5 text-[#0284C7]" />
                  {c}
                </span>
              ))}
            </div>

            <div className="pt-3">
              <Link href="/services/ecommerce-website-development" className="ib-btn-g">
                <span>Build My Online Store</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function GrowthSpotlightSection() {
  const items = [
    'Technical SEO & Schema',
    'Core Web Vitals 95+',
    'AI Lead Qualification',
    'WhatsApp Follow-Ups',
    'Local SEO & Maps',
    'Automated Invoicing',
    'Conversion Tracking',
    'CRM Auto-Assignment',
  ];

  return (
    <section className="py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-5">
            <span className="ib-kicker ib-kicker-g">Growth &amp; automation</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              More visibility. Faster replies. More growth.
            </h2>
            <p className="text-[17px] text-[#64748B] leading-[1.65] max-w-xl">
              Pair technical SEO with instant AI follow-ups across WhatsApp and voice so every visitor is captured, qualified, and booked in seconds.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {items.map((item) => (
                <div key={item} className="flex items-center gap-2.5 text-[14.5px] font-semibold text-[#0F172A]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#06B6D4] shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <div className="pt-3">
              <Link href="/services/seo-services" className="ib-btn-p">
                <span>Grow My Business</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Animated Dual-Line SVG Chart Card */}
          <div
            className="bg-white border border-[#E5E7EB] rounded-[24px] p-6 sm:p-8"
            style={{ boxShadow: '0 2px 4px rgba(31,41,55,0.04), 0 16px 40px rgba(31,41,55,0.08)' }}
          >
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="text-[14px] font-semibold text-[#64748B]">Organic + automated leads</div>
                <div className="flex items-baseline gap-2.5 mt-1">
                  <span className="text-[36px] font-extrabold text-[#0F172A] tracking-[-0.03em] leading-none">
                    +212%
                  </span>
                  <span className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#0284C7]">
                    <TrendingUp className="w-3.5 h-3.5" />
                    Illustrative 6-month trend
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-3 text-[12px] font-semibold text-[#64748B] shrink-0">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
                  AI + SEO
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#0B5FFF]" />
                  Inbound
                </span>
              </div>
            </div>

            <div className="w-full">
              <svg viewBox="0 0 460 210" className="w-full h-auto overflow-visible" role="img" aria-label="Illustrative 6-month lead growth chart">
                {[30, 80, 130, 180].map((y) => (
                  <line key={y} x1="0" y1={y} x2="460" y2={y} stroke="#F1F5F9" strokeWidth="1.5" />
                ))}

                {/* Soft area under green curve */}
                <path
                  d="M15,168 C90,152 140,126 215,104 C290,82 355,58 445,26 L445,180 L15,180 Z"
                  fill="url(#ibGreenFill)"
                  opacity="0.22"
                />
                <defs>
                  <linearGradient id="ibGreenFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#06B6D4" />
                    <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Green Line */}
                <path
                  d="M15,168 C90,152 140,126 215,104 C290,82 355,58 445,26"
                  fill="none"
                  stroke="#06B6D4"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  className="ib-draw-line"
                />

                {/* Orange Line */}
                <path
                  d="M15,176 C95,166 155,148 230,130 C305,112 365,86 445,64"
                  fill="none"
                  stroke="#0B5FFF"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="ib-draw-line"
                  style={{ animationDelay: '0.25s' }}
                />

                {/* End Dots */}
                <circle cx="445" cy="26" r="5.5" fill="#06B6D4" stroke="#FFFFFF" strokeWidth="2.5" />
                <circle cx="445" cy="64" r="5" fill="#0B5FFF" stroke="#FFFFFF" strokeWidth="2.5" />

                {/* Month Labels */}
                {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'].map((m, i) => (
                  <text
                    key={m}
                    x={15 + i * 86}
                    y="202"
                    fontSize="12"
                    fill="#94A3B8"
                    fontWeight="600"
                    textAnchor={i === 0 ? 'start' : i === 5 ? 'end' : 'middle'}
                  >
                    {m}
                  </text>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function CustomTechDarkSection() {
  const pills = [
    'Custom Website',
    'AI Agent',
    'Voice AI',
    'Web Application',
    'Business Dashboard',
    'CRM System',
    'n8n Automation',
    'REST APIs',
    'WhatsApp Bot',
    'PostgreSQL',
    'Third-party Sync',
  ];

  return (
    <section className="relative py-20 sm:py-28 bg-[#0B1120] text-white overflow-hidden">
      <div className="ib-dark-grid absolute inset-0 pointer-events-none" />
      <div
        className="absolute -top-24 -right-24 w-[520px] h-[520px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(11, 95, 255,0.22) 0%, transparent 65%)', filter: 'blur(50px)' }}
      />

      <div className="ib-wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Copy */}
          <div className="space-y-5">
            <span className="ib-kicker">Custom technology</span>
            <h2
              className="font-bold text-white tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Have a unique idea? We&apos;ll build it.
            </h2>
            <p className="text-[17px] text-[#A5B0C0] leading-[1.65] max-w-xl">
              When off-the-shelf tools hit their limit, our engineers architect bespoke web platforms, AI agents, CRM pipelines, and n8n automation bridges tailored strictly to your workflow.
            </p>
            <div className="pt-2">
              <Link href="/#audit" className="ib-btn-p">
                <span>Discuss Your Idea</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Pills + Dark Syntax Code Block */}
          <div className="space-y-5">
            <div className="flex flex-wrap gap-2">
              {pills.map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#111A2E] border border-[#1E2D4A] text-[12.5px] font-semibold text-[#E2E8F0]"
                >
                  <Code2 className="w-3.5 h-3.5 text-[#0B5FFF]" />
                  {p}
                </span>
              ))}
            </div>

            <div className="rounded-[18px] bg-[#0B1120] border border-[#1E2D4A] overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#111A2E] border-b border-[#1E2D4A] text-[12px] font-mono text-[#94A3B8]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#06B6D4]" />
                  <span className="ml-2">workflow-engine.ts</span>
                </div>
                <span className="text-[#06B6D4]">● Running</span>
              </div>
              <pre className="p-5 text-[13px] leading-[1.7] font-mono text-[#CBD5E1] overflow-x-auto">
                <code>
                  <span className="text-[#64748B]">{'// Enquiry → AI Agent → CRM → WhatsApp'}</span>{'\n'}
                  <span className="text-[#0B5FFF]">export async function</span> <span className="text-[#FBBF24]">handleLead</span>(req) {'{'}{'\n'}
                  {'  '}<span className="text-[#0B5FFF]">const</span> intent = <span className="text-[#06B6D4]">await</span> ai.<span className="text-[#60A5FA]">qualify</span>(req.message);{'\n'}
                  {'  '}<span className="text-[#06B6D4]">await</span> crm.<span className="text-[#60A5FA]">upsert</span>({'{'} ...req, score: intent.score {'}'});{'\n'}
                  {'  '}<span className="text-[#06B6D4]">await</span> whatsapp.<span className="text-[#60A5FA]">sendTemplate</span>(req.phone, <span className="text-[#86EFAC]">&apos;instant_reply&apos;</span>);{'\n'}
                  {'  '}<span className="text-[#0B5FFF]">return</span> {'{'} status: <span className="text-[#86EFAC]">&apos;qualified&apos;</span>, latency: <span className="text-[#86EFAC]">&apos;0.9s&apos;</span> {'}'};{'\n'}
                  {'}'}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AutomationExpertiseSection() {
  const capabilities = [
    'Meta WhatsApp Cloud API',
    'AI Voice Calling Bots',
    'n8n Self-Hosted Workflows',
    '2-Way CRM Synchronization',
    'Custom Webhook Pipelines',
    'Appointment Calendar Sync',
    'Automated PDF Invoices',
    'Abandoned Cart Recovery',
    'Speed & Core Web Vitals',
    '24/7 Monitoring & Alerts',
  ];

  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="ib-kicker">AI &amp; automation expertise</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            Automation without limitations
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            Built on resilient webhooks, official Meta APIs, and low-latency LLM streaming — engineered so your operations keep running even while you sleep.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* Left Checklist */}
          <div className="space-y-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {capabilities.map((cap) => (
                <div key={cap} className="flex items-center gap-2.5 text-[14.5px] font-semibold text-[#0F172A]">
                  <CheckCircle2 className="w-4.5 h-4.5 text-[#06B6D4] shrink-0" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
            <div>
              <Link href="/services/automation" className="ib-btn-p">
                <span>Explore Automation Services</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Right Light Gray Card Framing Dark Code Snippet */}
          <div className="bg-[#F8FAFC] border border-[#E5E7EB] rounded-[24px] p-5 sm:p-7">
            <div className="rounded-[16px] bg-[#0B1120] border border-[#1E2D4A] overflow-hidden shadow-lg">
              <div className="px-4 py-2.5 bg-[#0B1120] border-b border-[#0F172A] text-[12px] font-mono text-[#94A3B8] flex items-center justify-between">
                <span>voice-agent.config.ts</span>
                <span className="text-[#0B5FFF]">v2.4</span>
              </div>
              <pre className="p-5 text-[12.5px] leading-[1.7] font-mono text-[#CBD5E1] overflow-x-auto">
                <code>
                  <span className="text-[#64748B]">{'// BHSOFT Realtime Voice + WhatsApp Agent'}</span>{'\n'}
                  <span className="text-[#0B5FFF]">export const</span> agentConfig = {'{'}{'\n'}
                  {'  '}languages: [<span className="text-[#86EFAC]">&apos;en-IN&apos;</span>, <span className="text-[#86EFAC]">&apos;hi-IN&apos;</span>],{'\n'}
                  {'  '}latencyTarget: <span className="text-[#86EFAC]">&apos;&lt; 580ms&apos;</span>,{'\n'}
                  {'  '}calendarSync: <span className="text-[#06B6D4]">true</span>,{'\n'}
                  {'  '}whatsappConfirm: <span className="text-[#06B6D4]">true</span>,{'\n'}
                  {'  '}fallbackTransfer: <span className="text-[#86EFAC]">&apos;human_desk&apos;</span>,{'\n'}
                  {'}'};{'\n'}
                  <span className="text-[#64748B]">{'// Lighthouse: Performance 98 · SEO 100'}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function SolutionsGridSection() {
  const solutions = [
    {
      title: 'Startup Digital Launch',
      desc: 'Go from idea to production website, MVP portal, and payment flow in focused weekly sprints.',
      icon: Rocket,
      tone: 'or',
    },
    {
      title: 'White-Label Agency Partner',
      desc: 'Your agency handles the client relationship; BHSOFT handles web, app, and AI engineering behind the scenes.',
      icon: Handshake,
      tone: 'gr',
    },
    {
      title: 'AI Support Automation',
      desc: 'Deploy 24/7 WhatsApp and web chatbots trained on your services to resolve routine queries instantly.',
      icon: Bot,
      tone: 'or',
    },
    {
      title: 'E-Commerce Growth',
      desc: 'Custom storefronts with faster checkouts, multi-currency pricing, and automated cart recovery.',
      icon: ShoppingBag,
      tone: 'gr',
    },
    {
      title: 'Lead Generation Systems',
      desc: 'SEO-ready landing pages wired directly to CRM pipelines and automated WhatsApp follow-ups.',
      icon: Users,
      tone: 'or',
    },
    {
      title: 'Clinic & Lab Digitization',
      desc: 'Online test catalogs, voice AI appointment booking, and instant WhatsApp patient reminders.',
      icon: Stethoscope,
      tone: 'gr',
    },
    {
      title: 'Direct Food Ordering',
      desc: 'Zero-commission digital menus with QR table ordering and instant kitchen WhatsApp dispatch.',
      icon: UtensilsCrossed,
      tone: 'or',
    },
    {
      title: 'Business Process Automation',
      desc: 'Eliminate copy-paste tasks across spreadsheets, CRMs, invoicing, and daily team notifications.',
      icon: Workflow,
      tone: 'gr',
    },
  ];

  return (
    <section id="solutions" className="py-20 sm:py-28 bg-white border-t border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="ib-kicker ib-kicker-g">Solutions</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            Solutions designed around your business
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            Outcome-focused systems packaged for growing businesses, clinics, D2C brands, and digital agencies.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {solutions.map((s) => {
            const Icon = s.icon;
            return (
              <Link
                key={s.title}
                href={`/#audit`}
                className="ib-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-4 ${
                      s.tone === 'or'
                        ? 'bg-[#EFF6FF] text-[#0B5FFF]'
                        : 'bg-[#ECFEFF] text-[#0284C7]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[18.5px] font-bold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-[14.5px] text-[#64748B] leading-[1.6] mt-2">
                    {s.desc}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0B5FFF]">
                  <span>Explore solution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
          {/* Optional subtle promo card to balance 3x3 or keep clean */}
          <Link
            href="/trending-solutions"
            className="rounded-[16px] bg-[#EFF6FF] border border-[#BFDBFE] p-6 flex flex-col justify-between hover:shadow-[0_16px_40px_rgba(31,41,55,0.08)] transition-all group"
          >
            <div>
              <div className="w-11 h-11 rounded-[10px] bg-white border border-[#BFDBFE] text-[#0B5FFF] flex items-center justify-center mb-4">
                <Sparkles className="w-5 h-5" />
              </div>
              <h3 className="text-[18.5px] font-bold text-[#0F172A]">
                Explore All 90+ Blueprints
              </h3>
              <p className="text-[14.5px] text-[#64748B] leading-[1.6] mt-2">
                Browse ready-to-deploy on-demand, fintech, marketplace, and SaaS architecture blueprints.
              </p>
            </div>
            <div className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#1D4ED8]">
              <span>View blueprints</span>
              <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
}
