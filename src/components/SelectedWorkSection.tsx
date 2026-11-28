'use client';

import React from 'react';
import Link from 'next/link';
import { ExternalLink, ArrowRight, ShieldCheck, Sparkles, Code2 } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/siteData';

export default function SelectedWorkSection() {
  return (
    <section id="work" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Background Lighting */}
      <div className="ambient-glow top-1/4 -right-24 w-[600px] h-[600px] bg-cyan-600/10 pointer-events-none" />
      <div className="ambient-glow bottom-1/4 -left-24 w-[600px] h-[600px] bg-purple-600/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 sm:mb-20">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>VERIFIED PRODUCTION PORTFOLIO</span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
              Turning Ideas Into <span className="text-gradient-cyan-blue">Digital Experiences</span>.
            </h2>
            <p className="text-base sm:text-lg text-slate-300 max-w-2xl leading-relaxed font-normal">
              Explore real-world client platforms engineered by BHSoft. From global luxury e-commerce to autonomous AI telephony and mission-critical diagnostic systems.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white border border-white/15 hover:border-cyan-400/50 text-xs font-bold font-mono uppercase tracking-wider transition-all hover:scale-105"
            >
              <span>Explore All Case Studies</span>
              <ArrowRight className="w-4 h-4 text-cyan-400" />
            </Link>
          </div>
        </div>

        {/* Project Cards Grid in Futuristic Dark Theme */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((proj) => (
            <div
              key={proj.slug}
              className="group relative rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.2)] transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-2"
            >
              {/* Image Preview with Zoom Reveal */}
              <div className="relative h-56 sm:h-64 w-full overflow-hidden bg-slate-900 border-b border-white/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={proj.image || '/images/projects/maira-rugs.webp'}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D1424] via-transparent to-transparent opacity-80" />
                
                {/* Status Badge */}
                <div className="absolute top-4 right-4">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-slate-950/80 text-cyan-300 border border-cyan-400/30 backdrop-blur-md font-bold flex items-center gap-1 shadow-md">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
                    {proj.statusBadge}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-7 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-white/10">
                    {proj.industry}
                  </span>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                    {proj.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal line-clamp-3">
                    {proj.subtitle} — {proj.solution}
                  </p>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  {/* Tech Stack Pills */}
                  <div className="flex flex-wrap gap-1.5">
                    {proj.techStack.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900 text-slate-400 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex items-center gap-3 pt-2">
                    {proj.url ? (
                      <a
                        href={proj.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all shadow-[0_0_15px_rgba(34,211,238,0.25)]"
                      >
                        <span>View Project</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    ) : (
                      <Link
                        href={`/projects/${proj.slug}`}
                        className="flex-1 py-2.5 px-4 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold font-mono text-xs flex items-center justify-center gap-2 transition-all"
                      >
                        <span>Case Study</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    )}

                    <Link
                      href={`/projects/${proj.slug}`}
                      className="p-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-white/10 hover:border-cyan-400/40 transition-colors"
                      title="Read Architecture Breakdown"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
