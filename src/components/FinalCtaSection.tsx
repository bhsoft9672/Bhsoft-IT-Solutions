'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Sparkles, MessageSquare, ShieldCheck, Zap, Cpu } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function FinalCtaSection() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I have a project idea and would like to talk to your team.')}`;

  return (
    <section className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Immersive Cyber Glowing Radial Lights */}
      <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-r from-cyan-600/20 via-blue-600/20 to-purple-600/20 pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Central Futuristic Floating Emblem */}
        <div className="w-20 h-20 mx-auto rounded-3xl bg-slate-900/90 border border-cyan-400/50 flex items-center justify-center text-cyan-300 mb-8 shadow-[0_0_35px_rgba(34,211,238,0.35)] animate-float-slow">
          <Cpu className="w-10 h-10 animate-pulse" />
        </div>

        {/* Small Eyebrow */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider mb-6 shadow-sm">
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>TAKE THE NEXT STEP</span>
        </div>

        {/* Heading from Brief */}
        <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight font-heading leading-tight mb-6">
          Have an Idea? <br />
          <span className="text-gradient-cyan-blue">Let&apos;s Build Something Powerful</span>.
        </h2>

        {/* Description from Brief */}
        <p className="text-base sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed font-normal mb-10">
          Whether you need a website, custom application, AI agent, or complete business automation system, BHSoft is ready to help turn your idea into reality.
        </p>

        {/* CTAs from Brief */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/contact"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-9 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-black text-sm uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:shadow-[0_0_45px_rgba(34,211,238,0.6)] hover:scale-105 active:scale-95"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </Link>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-white/15 hover:border-cyan-400/50 text-sm font-bold font-mono transition-all hover:scale-105 active:scale-95"
          >
            <MessageSquare className="w-4 h-4 text-emerald-400" />
            <span>Talk to Our Team</span>
          </a>
        </div>

        {/* Trust Badges */}
        <div className="pt-12 mt-12 border-t border-white/5 flex flex-wrap items-center justify-center gap-8 text-xs font-mono text-slate-400">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-cyan-400" /> 100% IP &amp; Code Ownership
          </span>
          <span className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-purple-400" /> Sub-24h Technical Consultation
          </span>
          <span className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-emerald-400" /> Guaranteed Milestone Delivery
          </span>
        </div>
      </div>
    </section>
  );
}
