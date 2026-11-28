'use client';

import React from 'react';
import { Layers, Cpu, TrendingUp, Target, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export default function TrustValueSection() {
  const valueProps = [
    {
      icon: Layers,
      title: 'Custom-Built Solutions',
      description: 'Technology tailored to your specific business needs.',
      badge: 'Bespoke Architecture',
      color: 'cyan',
    },
    {
      icon: Cpu,
      title: 'Intelligent Automation',
      description: 'Reduce repetitive work and streamline business operations.',
      badge: 'Zero-Touch Workflows',
      color: 'blue',
    },
    {
      icon: TrendingUp,
      title: 'Scalable Architecture',
      description: 'Build solutions that grow alongside your business.',
      badge: 'High-Concurrency Cloud',
      color: 'purple',
    },
    {
      icon: Target,
      title: 'Business-Focused Development',
      description: 'Every solution is designed around usability, performance, and real business outcomes.',
      badge: 'Measurable Impact',
      color: 'emerald',
    },
  ];

  return (
    <section id="trust-value" className="relative py-24 sm:py-32 bg-[#070B14] border-t border-white/5 overflow-hidden">
      {/* Background Subtle Ambient Glow */}
      <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-blue-900/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>CORE VALUE PILLARS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Technology That Moves <span className="text-gradient-cyan-blue">Your Business Forward</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            We combine modern engineering, intelligent automation, and creative thinking to build digital solutions that deliver measurable business value.
          </p>
        </div>

        {/* 4 Value Proposition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {valueProps.map((prop, idx) => {
            const Icon = prop.icon;
            return (
              <div
                key={idx}
                className="group relative p-7 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)]"
              >
                {/* Subtle Hover Gradient Flare */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/40 transition-all shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 border border-white/10">
                      {prop.badge}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {prop.title}
                  </h3>

                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {prop.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-cyan-400/90 relative z-10">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Enterprise Grade</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
