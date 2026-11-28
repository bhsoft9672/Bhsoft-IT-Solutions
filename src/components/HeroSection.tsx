'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, Sparkles, ShieldCheck, Zap, Globe, Cpu, ArrowUpRight } from 'lucide-react';
import HolographicGlobe3D from './HolographicGlobe3D';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function HeroSection() {
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I would like to start a project with your team.')}`;

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden bg-[#070B14]">
      {/* Background Animated Cyber Mesh & Glow Effects */}
      <div className="absolute inset-0 bg-grid-pattern-dark pointer-events-none" />
      
      {/* Ambient Radial Lighting Blobs */}
      <div className="ambient-glow -top-32 -left-20 w-[600px] h-[600px] bg-cyan-500/15" />
      <div className="ambient-glow top-1/4 -right-24 w-[650px] h-[650px] bg-purple-600/20" />
      <div className="ambient-glow -bottom-32 left-1/3 w-[550px] h-[550px] bg-blue-600/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 my-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Vision, Headline, Highlight & CTAs */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            {/* Small Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold tracking-widest uppercase shadow-[0_0_15px_rgba(34,211,238,0.2)] backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>BUILDING THE FUTURE WITH TECHNOLOGY</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] font-heading">
              Transform Your Business With{' '}
              <span className="text-gradient-cyan-blue">Intelligent Digital</span> Solutions.
            </h1>

            {/* Highlighted Slogan */}
            <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-sm sm:text-base font-bold font-mono tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              <span>Digital Innovation.</span>
              <span className="text-slate-600">•</span>
              <span>Intelligent Automation.</span>
              <span className="text-slate-600">•</span>
              <span>Real Growth.</span>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              BHSoft helps businesses build powerful websites, custom web applications, intelligent AI agents, and workflow automation systems that simplify operations, improve customer experiences, and accelerate business growth.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-black text-sm uppercase tracking-wider transition-all shadow-[0_0_30px_rgba(34,211,238,0.35)] hover:shadow-[0_0_40px_rgba(34,211,238,0.55)] hover:scale-105 active:scale-95 group"
              >
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
              </Link>

              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-slate-900/80 hover:bg-slate-800 text-white font-bold text-sm tracking-wide border border-white/15 hover:border-cyan-400/50 backdrop-blur-md transition-all hover:scale-105 active:scale-95"
              >
                <span>Explore Our Services</span>
                <ArrowUpRight className="w-4 h-4 text-cyan-400" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-sm font-bold transition-all hover:scale-105 active:scale-95"
              >
                <span>WhatsApp Us</span>
              </a>
            </div>

            {/* Additional Trust Message */}
            <div className="pt-4 flex items-center gap-3 text-xs sm:text-sm font-semibold text-slate-400">
              <ShieldCheck className="w-4 h-4 text-cyan-400 shrink-0" />
              <span>Your Technology Partner for Web Development, AI &amp; Business Automation.</span>
            </div>
          </div>

          {/* Right Column: 3D Holographic Globe & Telemetry Overlay */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Holographic 3D Globe */}
            <HolographicGlobe3D />

            {/* Floating Glassmorphic Telemetry Card 1 (Top Right) */}
            <div className="absolute top-4 -right-4 sm:right-2 p-3.5 rounded-2xl glass-panel border border-cyan-500/30 shadow-2xl backdrop-blur-xl animate-float-slow hidden sm:flex items-center gap-3 z-20">
              <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300">
                <Cpu className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono uppercase text-slate-400">AI Agents &amp; Workflows</div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Sub-second Latency
                </div>
              </div>
            </div>

            {/* Floating Glassmorphic Telemetry Card 2 (Bottom Left) */}
            <div className="absolute -bottom-2 -left-4 sm:left-2 p-3.5 rounded-2xl glass-panel border border-purple-500/30 shadow-2xl backdrop-blur-xl animate-float-slow hidden sm:flex items-center gap-3 z-20" style={{ animationDelay: '2.5s' }}>
              <div className="w-9 h-9 rounded-xl bg-purple-500/20 border border-purple-400/40 flex items-center justify-center text-purple-300">
                <Globe className="w-5 h-5" />
              </div>
              <div className="text-left">
                <div className="text-[10px] font-mono uppercase text-slate-400">Global Infrastructure</div>
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                  Scalable Next.js &amp; Cloud
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Animated Scroll Indicator */}
      <div className="relative z-10 mt-12 flex flex-col items-center justify-center gap-2 text-slate-500 text-xs font-mono">
        <span className="tracking-widest uppercase text-[10px]">Scroll to Explore</span>
        <a href="#trust-value" aria-label="Scroll to Trust and Value section" className="p-1 rounded-full hover:text-cyan-400 transition-colors animate-bounce">
          <ChevronDown className="w-4 h-4" />
        </a>
      </div>
    </section>
  );
}
