'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  HeartPulse, 
  ShoppingBag, 
  Megaphone, 
  GraduationCap, 
  Building, 
  Briefcase, 
  Rocket, 
  UtensilsCrossed,
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  X,
  MessageSquare
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function IndustrySolutionsSection() {
  const [selectedIndustry, setSelectedIndustry] = useState<any | null>(null);
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I want to discuss technology solutions for my industry.')}`;

  const industries = [
    {
      id: 'healthcare-clinics',
      title: 'Healthcare & Clinics',
      icon: HeartPulse,
      badge: 'Healthcare Tech',
      color: 'from-rose-500/20 to-pink-500/10 text-rose-400 border-rose-500/30',
      problem: 'Receptionists overwhelmed during peak morning hours, missed appointments, and manual follow-ups causing 20%+ patient no-shows.',
      solution: 'Sub-600ms AI voice calling agents that schedule doctor slots directly into the clinic calendar, plus automated WhatsApp prep reminders.',
      features: ['24/7 patient phone booking', 'Automated prescription & slot reminders', 'Zero wait-time triage routing'],
    },
    {
      id: 'ecommerce-retail',
      title: 'E-commerce & Retail',
      icon: ShoppingBag,
      badge: 'Retail Tech',
      color: 'from-cyan-500/20 to-blue-500/10 text-cyan-400 border-cyan-500/30',
      problem: 'High cart abandonment, slow international page loads, and disjointed inventory updates between storefronts and warehouses.',
      solution: 'Custom high-performance Next.js storefronts with automated WhatsApp abandoned-cart recovery and instant webhook sync.',
      features: ['Sub-second catalog browsing', 'Multi-currency global checkout', 'Automated n8n order reconciliation'],
    },
    {
      id: 'marketing-agencies',
      title: 'Digital Marketing Agencies',
      icon: Megaphone,
      badge: 'Agency Partner',
      color: 'from-purple-500/20 to-indigo-500/10 text-purple-400 border-purple-500/30',
      problem: 'Struggling to take on high-ticket technical development, losing clients because of expensive in-house engineering overhead.',
      solution: 'Dedicated white-label development partnership providing React, Next.js, and AI automation engines under your brand name.',
      features: ['Strict white-label NDA delivery', 'Dedicated project team on demand', 'Zero developer hiring risk'],
    },
    {
      id: 'education-elearning',
      title: 'Education & E-learning',
      icon: GraduationCap,
      badge: 'EdTech',
      color: 'from-blue-500/20 to-cyan-500/10 text-blue-400 border-blue-500/30',
      problem: 'High student drop-off, manual admission inquiry follow-ups, and clunky video course streaming interfaces.',
      solution: 'Custom interactive learning portals with DRM video security, automated quiz grading, and AI admission counselor chatbots.',
      features: ['Fast interactive course playback', 'Student progress analytics', 'Instant WhatsApp admission counseling'],
    },
    {
      id: 'real-estate',
      title: 'Real Estate',
      icon: Building,
      badge: 'PropTech',
      color: 'from-amber-500/20 to-orange-500/10 text-amber-400 border-amber-500/30',
      problem: 'Expensive property portal listing fees and sales agents missing inbound buyer inquiries after business hours.',
      solution: 'High-converting proprietary luxury property showcase websites with AI voice qualification bots that pre-screen buyers before site visits.',
      features: ['Interactive 3D unit floorplans', 'Automated buyer budget scoring', 'Instant WhatsApp brochure delivery'],
    },
    {
      id: 'professional-services',
      title: 'Professional Services',
      icon: Briefcase,
      badge: 'Enterprise',
      color: 'from-emerald-500/20 to-teal-500/10 text-emerald-400 border-emerald-500/30',
      problem: 'Lawyers, consultants, and accounting firms wasting 15+ hours weekly on document collection, signature chasing, and invoice generation.',
      solution: 'Secure client onboarding portals with automated payment-to-invoice workflows and encrypted document review hubs.',
      features: ['Automated contract signing flow', 'Self-service client document vault', 'n8n accounting reconciliation'],
    },
    {
      id: 'startups-saas',
      title: 'Startups & SaaS Businesses',
      icon: Rocket,
      badge: 'SaaS Launchpad',
      color: 'from-violet-500/20 to-purple-500/10 text-violet-400 border-violet-500/30',
      problem: 'Burning runway trying to build MVPs with unreliable freelancers or bloated agencies that take 6+ months to ship.',
      solution: 'Production-ready scalable web apps engineered in 3 to 6 weeks on modern Next.js, Supabase/PostgreSQL, and cloud APIs.',
      features: ['Rapid MVP sprint engineering', 'Stripe recurring subscription billing', 'Enterprise-ready scalable codebase'],
    },
    {
      id: 'restaurants-hospitality',
      title: 'Restaurants & Hospitality',
      icon: UtensilsCrossed,
      badge: 'Food & Hospitality',
      color: 'from-yellow-500/20 to-amber-500/10 text-yellow-400 border-yellow-500/30',
      problem: 'Paying 25% to 30% aggregator commission on every online food delivery order and losing repeat direct customer relationships.',
      solution: 'Custom zero-commission direct ordering web platforms, digital QR menu management, and automated WhatsApp re-order incentives.',
      features: ['Zero-commission direct ordering', 'Instant kitchen printer webhook dispatch', 'WhatsApp loyalty drip campaigns'],
    },
  ];

  return (
    <section id="industries" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden">
      {/* Ambient Lighting */}
      <div className="ambient-glow top-1/3 -right-32 w-[600px] h-[600px] bg-blue-600/15 pointer-events-none" />
      <div className="ambient-glow bottom-1/3 -left-32 w-[600px] h-[600px] bg-cyan-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>VERTICAL-SPECIFIC ENGINEERING</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Technology Solutions for <span className="text-gradient-cyan-blue">Every Growing Business</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Every industry faces distinct operational bottlenecks. We engineer custom web platforms, AI agents, and automated workflows configured precisely for your sector.
          </p>
        </div>

        {/* 8 Industry Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <div
                key={ind.id}
                className="group relative p-7 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)]"
              >
                {/* Hover gradient glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/90 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-white/10">
                      {ind.badge}
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors font-heading">
                    {ind.title}
                  </h3>

                  {/* Business Problem Solved */}
                  <div className="space-y-2 pt-1">
                    <div className="text-[11px] font-mono uppercase text-rose-400 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      The Challenge:
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {ind.problem}
                    </p>
                  </div>

                  {/* BHSoft Solution */}
                  <div className="space-y-2 pt-2 border-t border-white/5">
                    <div className="text-[11px] font-mono uppercase text-cyan-400 font-bold flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                      BHSoft Solution:
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed font-normal">
                      {ind.solution}
                    </p>
                  </div>

                  {/* Key Features */}
                  <div className="pt-2 space-y-1.5">
                    {ind.features.map((feat: string, i: number) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 border-t border-white/5 relative z-10">
                  <Link
                    href={`/contact?service=${encodeURIComponent(ind.title)}`}
                    className="w-full py-2.5 px-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-white/10 hover:border-cyan-400/40 text-xs font-mono font-bold flex items-center justify-center gap-2 transition-all group-hover:text-cyan-300"
                  >
                    <span>Consult for {ind.title.split(' ')[0]}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        {/* Domain & Specialized Industry Directory (matching attachment 2) */}
        <div className="mt-20 pt-16 border-t border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
                <span>Domain Directory</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-heading">
                Specialized Domain Solutions & App Ecosystems
              </h3>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl font-normal">
                Explore dedicated IT solutions, mobile application frameworks, and cloud architecture modules tailored to your specific industry sector.
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-cyan-500/20 hover:scale-105 transition-all self-start md:self-auto"
            >
              Request Custom Domain Architecture
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: 'Education', letter: 'E', color: 'from-blue-500 to-cyan-500', link: '/contact?industry=Education' },
              { name: 'Education App Development', letter: 'E', color: 'from-purple-500 to-pink-500', link: '/contact?industry=Education-App-Development' },
              { name: 'Education IT Solutions', letter: 'E', color: 'from-emerald-500 to-teal-500', link: '/contact?industry=Education-IT-Solutions' },
              { name: 'Government IT Solutions', letter: 'G', color: 'from-amber-500 to-orange-500', link: '/contact?industry=Government-IT-Solutions' },
              { name: 'Automotive App Development', letter: 'A', color: 'from-rose-500 to-red-500', link: '/contact?industry=Automotive-App-Development' },
              { name: 'Banking, Finance & Insurance', letter: 'B', color: 'from-pink-500 to-purple-600', link: '/contact?industry=Banking-Finance-Insurance' },
              { name: 'Construction Software', letter: 'C', color: 'from-blue-600 to-cyan-600', link: '/contact?industry=Construction-Software' },
              { name: 'Energy Management Software', letter: 'E', color: 'from-violet-500 to-purple-500', link: '/contact?industry=Energy-Management-Software' },
              { name: 'Entertainment Apps', letter: 'E', color: 'from-teal-500 to-cyan-500', link: '/contact?industry=Entertainment-Apps' },
              { name: 'Event Ticketing Apps', letter: 'E', color: 'from-amber-500 to-yellow-500', link: '/contact?industry=Event-Ticketing-Apps' },
              { name: 'Food & Restaurant Apps', letter: 'F', color: 'from-fuchsia-500 to-pink-500', link: '/contact?industry=Food-Restaurant-Apps' },
              { name: 'Gaming & Leisure', letter: 'G', color: 'from-rose-500 to-red-600', link: '/contact?industry=Gaming-Leisure' },
              { name: 'Travel & Tours Apps', letter: 'T', color: 'from-cyan-500 to-blue-600', link: '/contact?industry=Travel-Tours-Apps' },
              { name: 'Cloud Computing Solutions', letter: 'C', color: 'from-purple-600 to-indigo-600', link: '/contact?industry=Cloud-Computing-Solutions' },
              { name: 'Cloud & Web Security', letter: 'C', color: 'from-emerald-600 to-teal-600', link: '/contact?industry=Cloud-Web-Security' },
            ].map((domain, idx) => (
              <Link
                key={idx}
                href={domain.link}
                className="group relative p-5 rounded-2xl glass-panel border border-white/10 hover:border-cyan-400/40 bg-slate-900/60 hover:bg-slate-900/90 transition-all duration-300 flex items-center justify-between hover:-translate-y-1 hover:shadow-[0_12px_24px_-10px_rgba(34,211,238,0.15)]"
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${domain.color} flex items-center justify-center text-white font-bold text-sm shadow-md group-hover:scale-105 transition-transform`}>
                    {domain.letter}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {domain.name}
                    </h4>
                    <span className="text-xs text-slate-400 group-hover:text-cyan-400/90 transition-colors flex items-center gap-1 font-mono">
                      <span>Explore</span>
                      <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
