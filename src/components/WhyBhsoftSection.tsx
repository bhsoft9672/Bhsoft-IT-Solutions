'use client';

import React from 'react';
import { 
  Briefcase, 
  Layers, 
  Code2, 
  TrendingUp, 
  MessageSquare, 
  Users, 
  ShieldCheck, 
  Headphones, 
  Zap, 
  CheckCircle2, 
  Sparkles 
} from 'lucide-react';

export default function WhyBhsoftSection() {
  const pillars = [
    {
      title: 'Business-First Approach',
      description: 'We prioritize your revenue, customer experience, and operational efficiency over code vanity.',
      icon: Briefcase,
      color: 'cyan',
    },
    {
      title: 'Modern Technology Stack',
      description: 'Built on Next.js 16, React 19, Tailwind CSS, TypeScript, and state-of-the-art AI telephony models.',
      icon: Layers,
      color: 'blue',
    },
    {
      title: 'Custom Solutions',
      description: 'Zero generic templates or cookie-cutter themes. Everything is crafted bespoke for your unique requirements.',
      icon: Code2,
      color: 'purple',
    },
    {
      title: 'Scalable Development',
      description: 'Cloud architectures that support your first 100 users up to 1,000,000+ with zero architectural rewrites.',
      icon: TrendingUp,
      color: 'emerald',
    },
    {
      title: 'Transparent Communication',
      description: 'Regular asynchronous milestone updates, dedicated project boards, and direct WhatsApp/Slack engineer access.',
      icon: MessageSquare,
      color: 'cyan',
    },
    {
      title: 'Flexible Collaboration',
      description: 'Fixed-cost project sprints, monthly engineering retainers, or white-label staff augmentation models.',
      icon: Users,
      color: 'blue',
    },
    {
      title: 'Dedicated Project Execution',
      description: 'Focused sprint cycles with clear acceptance criteria and strict milestone sign-offs before deployment.',
      icon: ShieldCheck,
      color: 'purple',
    },
    {
      title: 'Long-Term Technical Support',
      description: 'Post-launch maintenance, security patches, performance audits, and continuous feature expansion.',
      icon: Headphones,
      color: 'emerald',
    },
  ];

  return (
    <section id="why-choose-us" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Ambient Lighting */}
      <div className="ambient-glow -top-24 -left-24 w-[600px] h-[600px] bg-cyan-600/15 pointer-events-none" />
      <div className="ambient-glow -bottom-24 -right-24 w-[600px] h-[600px] bg-purple-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>THE BHSOFT ADVANTAGE</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            More Than Development. <br />
            <span className="text-gradient-cyan-blue">A Technology Partnership</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            We operate as your high-performing external CTO and engineering department, turning complex technology into your strongest competitive edge.
          </p>
        </div>

        {/* 8 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="group relative p-7 rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 transition-all duration-300 flex flex-col justify-between hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.15)]"
              >
                {/* Subtle Hover Flare */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900/90 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                    {pillar.title}
                  </h3>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {pillar.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-white/5 flex items-center gap-2 text-xs font-mono text-cyan-400/90 relative z-10">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>Guaranteed Standard</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
