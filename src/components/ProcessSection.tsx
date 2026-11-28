'use client';

import React from 'react';
import { 
  Compass, 
  MapPin, 
  Palette, 
  Code2, 
  CheckCircle, 
  TrendingUp, 
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';
import Link from 'next/link';

export default function ProcessSection() {
  const steps = [
    {
      number: '01',
      title: 'Discover',
      tagline: 'Deep Requirements Analysis',
      description: 'We understand your business, requirements, goals, and challenges.',
      icon: Compass,
      color: 'cyan',
    },
    {
      number: '02',
      title: 'Strategize',
      tagline: 'Architecture & Tech Roadmap',
      description: 'We define the solution, features, technology stack, and project roadmap.',
      icon: MapPin,
      color: 'blue',
    },
    {
      number: '03',
      title: 'Design',
      tagline: 'Futuristic UI / UX Prototypes',
      description: 'We create intuitive interfaces and user-focused experiences.',
      icon: Palette,
      color: 'purple',
    },
    {
      number: '04',
      title: 'Develop',
      tagline: 'Clean Scalable Engineering',
      description: 'We build secure, responsive, and scalable digital solutions.',
      icon: Code2,
      color: 'cyan',
    },
    {
      number: '05',
      title: 'Test & Launch',
      tagline: 'Rigorous QA & Production Rollout',
      description: 'We test performance, functionality, and usability before deployment.',
      icon: CheckCircle,
      color: 'emerald',
    },
    {
      number: '06',
      title: 'Support & Scale',
      tagline: 'Ongoing Evolution & Monitoring',
      description: 'We help improve, maintain, and expand your digital solution.',
      icon: TrendingUp,
      color: 'purple',
    },
  ];

  return (
    <section id="process" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Background Subtle Ambient Glow */}
      <div className="ambient-glow top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[450px] bg-purple-900/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>TRANSPARENT ENGINEERING LIFECYCLE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            From Idea to Launch. <span className="text-gradient-cyan-blue">We Make It Happen</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            A structured, milestones-driven roadmap ensuring predictability, rapid velocity, and enterprise-grade reliability at every stage.
          </p>
        </div>

        {/* 6-Step Timeline Grid with Glowing Progress Bridge */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="group relative p-8 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)]"
              >
                {/* Glowing step badge top-right */}
                <div className="flex items-center justify-between mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900/90 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-2xl font-black font-mono text-slate-600 group-hover:text-cyan-400 transition-colors">
                    {step.number}
                  </span>
                </div>

                <div className="space-y-3">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-cyan-400">
                    {step.tagline}
                  </span>
                  <h3 className="text-2xl font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                    {step.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed font-normal">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Progress Connector */}
                <div className="pt-6 mt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-slate-400">
                  <span>Phase {idx + 1} of 6</span>
                  <span className="w-2 h-2 rounded-full bg-cyan-400/60 group-hover:bg-cyan-400 group-hover:scale-125 transition-all shadow-xs" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Fast Track Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl glass-card border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">Have a critical timeline or urgent sprint requirement?</h4>
            <p className="text-xs text-slate-400">We offer accelerated 14-day production sprints for high-priority MVPs and automation workflows.</p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-bold text-xs uppercase tracking-wider font-mono shrink-0 shadow-[0_0_20px_rgba(34,211,238,0.3)] transition-all hover:scale-105"
          >
            Request 14-Day Sprint →
          </Link>
        </div>
      </div>
    </section>
  );
}
