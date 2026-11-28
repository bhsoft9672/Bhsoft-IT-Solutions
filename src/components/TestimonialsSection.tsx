'use client';

import React from 'react';
import Link from 'next/link';
import { Star, ShieldCheck, ExternalLink, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/data/testimonialsData';

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Ambient Lighting */}
      <div className="ambient-glow top-1/3 -left-32 w-[600px] h-[600px] bg-purple-600/10 pointer-events-none" />
      <div className="ambient-glow bottom-1/3 -right-32 w-[600px] h-[600px] bg-cyan-600/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>AUTHENTIC CLIENT EXPERIENCES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            What Our <span className="text-gradient-cyan-blue">Clients Say</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Real outcomes from verified founders, medical directors, and agency leaders who deployed BHSoft digital platforms, AI agents, and custom software systems.
          </p>
        </div>

        {/* Testimonials Grid in Dark Futuristic Glassmorphism */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {TESTIMONIALS_DATA.map((item) => (
            <div
              key={item.id}
              className="group relative p-8 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)] transition-all flex flex-col justify-between hover:-translate-y-2"
            >
              <div>
                {/* Top Stars & Outcome Metric */}
                <div className="flex items-center justify-between mb-5">
                  <div className="flex items-center gap-1">
                    {[...Array(item.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>

                  <span className="text-[11px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                    {item.metrics.value}
                  </span>
                </div>

                {/* Quote */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal italic relative">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              {/* Author & Verification Footer */}
              <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-xl ${item.avatarBg} text-white font-black text-sm flex items-center justify-center shrink-0 shadow-sm border border-white/10`}>
                    {item.clientName.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {item.clientName}
                    </h3>
                    <p className="text-[11px] text-slate-400 font-normal">
                      {item.role}, <span className="text-cyan-400">{item.company}</span>
                    </p>
                  </div>
                </div>

                {item.verified && (
                  <span title="Verified Enterprise Deployment" className="inline-block p-1 rounded-full text-slate-500 hover:text-cyan-400">
                    <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
