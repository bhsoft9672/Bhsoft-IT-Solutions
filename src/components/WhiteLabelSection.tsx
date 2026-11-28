'use client';

import React from 'react';
import Link from 'next/link';
import { 
  Building2, 
  Handshake, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  Sparkles, 
  Lock, 
  Layers, 
  Cpu, 
  Code2, 
  Users 
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function WhiteLabelSection() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I run an agency and would like to discuss a white-label development partnership.')}`;

  const benefits = [
    'No permanent in-house development team required.',
    'Flexible project-based collaboration.',
    'Web and full-stack development.',
    'AI agents and workflow automation.',
    'Backend and API integrations.',
    'Behind-the-scenes delivery.',
  ];

  return (
    <section id="white-label" className="relative py-28 sm:py-36 bg-[#070B14] border-y border-white/5 overflow-hidden">
      {/* Ambient Lighting */}
      <div className="ambient-glow -top-32 right-1/4 w-[600px] h-[600px] bg-purple-600/15" />
      <div className="ambient-glow -bottom-32 left-1/4 w-[600px] h-[600px] bg-cyan-500/15" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Eyebrow */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Handshake className="w-3.5 h-3.5 text-purple-400" />
            <span>AGENCY PARTNERSHIP PROGRAM</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Need a Reliable Development Team <span className="text-gradient-purple-blue">Behind Your Agency?</span>
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Grow your agency without the overhead of hiring an in-house development team. BHSoft works as your white-label technology partner, helping you deliver more projects while you focus on client relationships and business growth.
          </p>
        </div>

        {/* 2-Column Collaborative Architecture Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Two Connected Business Ecosystems Visual */}
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 relative overflow-hidden">
            {/* Ambient Background Flare */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 pointer-events-none" />

            <div className="relative z-10 space-y-6">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 border-b border-white/10 pb-4">
                <span className="flex items-center gap-1.5 text-cyan-400 font-bold">
                  <Lock className="w-3.5 h-3.5" /> 100% Strict White-Label NDA
                </span>
                <span className="text-purple-400 font-bold">Confidential Delivery</span>
              </div>

              {/* Ecosystem 1: Your Agency */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-purple-500/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300 shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">Your Agency</h3>
                    <p className="text-xs text-slate-400">Client Relationships • Strategy • Sales • Creative Vision</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-purple-500/20 text-purple-300 font-bold">
                  Front Facing
                </span>
              </div>

              {/* Glowing Interactive Data Bridge */}
              <div className="relative py-2 flex items-center justify-center">
                <div className="w-full h-[2px] bg-gradient-to-r from-purple-500 via-cyan-400 to-blue-500 shadow-[0_0_15px_rgba(34,211,238,0.5)]" />
                <div className="absolute px-3 py-1 rounded-full bg-[#070B14] border border-cyan-400/50 text-[10px] font-mono font-bold text-cyan-300 flex items-center gap-1.5 shadow-lg">
                  <Zap className="w-3 h-3 text-cyan-400 animate-pulse" />
                  <span>Encrypted Execution Bridge</span>
                </div>
              </div>

              {/* Ecosystem 2: BHSoft Engineering Team */}
              <div className="p-5 rounded-2xl bg-slate-900/90 border border-cyan-500/30 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
                    <Code2 className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white">BHSoft Technology Engine</h3>
                    <p className="text-xs text-slate-400">Next.js • React • AI Agents • n8n Automation • Custom APIs</p>
                  </div>
                </div>
                <span className="text-[10px] font-mono px-2 py-1 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                  Behind The Scenes
                </span>
              </div>

              {/* SLA & Delivery Guarantees */}
              <div className="grid grid-cols-3 gap-3 pt-4 text-center border-t border-white/5">
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="text-xs font-mono font-black text-cyan-400">0% Hiring Risk</div>
                  <div className="text-[10px] text-slate-400">On-demand scale</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="text-xs font-mono font-black text-purple-400">Dedicated PM</div>
                  <div className="text-[10px] text-slate-400">Direct Slack bridge</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/60 border border-white/5">
                  <div className="text-xs font-mono font-black text-emerald-400">Code Ownership</div>
                  <div className="text-[10px] text-slate-400">100% Client IP</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Benefits Checklist & Direct Partnership CTAs */}
          <div className="lg:col-span-6 space-y-8 lg:pl-6">
            <div className="space-y-3">
              <span className="text-xs font-mono font-bold text-cyan-400 tracking-wider uppercase">
                Seamless Agency Scaling
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-white font-heading">
                Deliver Complex Web &amp; AI Projects Under Your Own Brand Name.
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Whether you need a dedicated frontend developer, full-stack engineer, AI automation specialist, or end-to-end custom platform development, we seamlessly integrate into your agency workflow.
              </p>
            </div>

            {/* The 6 Key Benefits */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {benefits.map((benefit, i) => (
                <div 
                  key={i} 
                  className="p-3.5 rounded-2xl bg-slate-900/70 border border-white/10 flex items-start gap-3 hover:border-cyan-400/40 transition-colors"
                >
                  <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <span className="text-xs text-slate-200 font-semibold leading-relaxed">{benefit}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact?service=White-Label%20Partnership"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all hover:scale-105 active:scale-95"
              >
                <span>Discuss a Partnership</span>
                <ArrowRight className="w-4 h-4" />
              </Link>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-white/15 hover:border-purple-400/50 text-xs font-bold font-mono transition-all hover:scale-105 active:scale-95"
              >
                <span>Become a Partner</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
