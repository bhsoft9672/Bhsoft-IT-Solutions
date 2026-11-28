'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  BLUEPRINT_CATEGORIES, 
  BLUEPRINTS_DATA, 
  BlueprintItem 
} from '@/data/blueprintsData';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  X, 
  ExternalLink, 
  MessageSquare, 
  Clock, 
  Layers,
  Wrench,
  Droplets,
  Package,
  HeartHandshake,
  Navigation,
  Bike,
  Gift,
  Zap,
  ShoppingBag,
  Home,
  Shirt,
  Smile,
  Truck,
  Shield,
  Car,
  CreditCard,
  Activity,
  Building,
  Utensils,
  Cpu
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

const ICON_MAP: Record<string, React.ElementType> = {
  Wrench,
  Droplets,
  Package,
  HeartHandshake,
  Navigation,
  Bike,
  Gift,
  Zap,
  ShoppingBag,
  Home,
  Shirt,
  Smile,
  Layers,
  Truck,
  Shield,
  Sparkles,
  Car,
  CreditCard,
  Activity,
  Building,
  Utensils,
  Cpu,
};

export default function TrendingSolutionsSection() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintItem | null>(null);

  const filteredBlueprints = selectedCategory === 'all'
    ? BLUEPRINTS_DATA
    : BLUEPRINTS_DATA.filter((b) => b.category === selectedCategory);

  const whatsappBaseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="blueprints" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/10">
      {/* Ambient Glows */}
      <div className="ambient-glow top-1/4 -left-32 w-[600px] h-[600px] bg-cyan-600/15 pointer-events-none" />
      <div className="ambient-glow bottom-1/4 -right-32 w-[600px] h-[600px] bg-blue-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              Turnkey Software Stacks
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase font-heading">
              EXPLORE EVERY <span className="text-gradient-cyan-blue">BLUEPRINT</span>.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-3 leading-relaxed font-normal">
              Production-tested architecture blueprints engineered for rapid commercial deployment. Select any category to explore specifications, technology stacks, and deployment timelines.
            </p>
          </div>

          <div className="text-xs font-mono text-slate-300 font-bold bg-slate-900/90 px-4 py-2 rounded-xl border border-white/10 shadow-inner self-start md:self-auto">
            Showing <span className="text-cyan-400 font-black">{filteredBlueprints.length}</span> of 94 Blueprints
          </div>
        </div>

        {/* Category Filter Pills (matching user's reference image 1) */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-10 -mx-4 px-4 sm:mx-0 sm:px-0">
          {BLUEPRINT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-bold shadow-lg shadow-cyan-500/25 scale-105'
                    : 'bg-slate-900/80 text-slate-300 hover:text-white hover:bg-slate-800 border border-white/10 shadow-2xs'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded-full ${isSelected ? 'bg-black/20 text-slate-950 font-bold' : 'bg-slate-800 text-slate-400'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blueprints Grid (4 columns like reference image 1) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredBlueprints.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Layers;

            return (
              <div
                key={item.id}
                className="group relative rounded-3xl glass-panel border border-white/10 hover:border-cyan-400/50 bg-slate-900/60 hover:bg-slate-900/90 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.2)] transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-2 duration-300"
              >
                {/* 3D Isometric Styled Header Thumbnail */}
                <div className={`relative h-44 w-full bg-gradient-to-br ${item.gradient} p-4 flex flex-col justify-between overflow-hidden`}>
                  {/* Subtle isometric grid overlay */}
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]" />
                  
                  {/* Glowing 3D Orb Effect */}
                  <div className="absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-white/20 blur-xl group-hover:scale-125 transition-transform duration-500" />
                  <div className="absolute top-2 -left-6 w-20 h-20 rounded-full bg-white/15 blur-lg" />

                  {/* Top Category Badge */}
                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-white/95 border border-white/20">
                      {item.categoryBadge}
                    </span>
                    {item.popular && (
                      <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-cyan-400 text-slate-950 shadow-xs">
                        HOT
                      </span>
                    )}
                  </div>

                  {/* Center 3D Isometric Graphic Representation */}
                  <div className="relative my-auto flex items-center justify-center z-10">
                    <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-md border border-white/30 flex items-center justify-center text-white shadow-[0_8px_20px_rgba(0,0,0,0.35)] group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                      <Icon className="w-8 h-8 drop-shadow-md" />
                    </div>
                  </div>

                  {/* Bottom timeline badge */}
                  <div className="flex items-center justify-between z-10 text-[10px] font-mono text-white/80">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-white/70" /> {item.timeline}
                    </span>
                    <span>Ready Stack</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-base font-bold text-white group-hover:text-cyan-300 transition-colors font-heading">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-2 leading-relaxed line-clamp-3 font-normal">
                      {item.description}
                    </p>
                  </div>

                  {/* Tech stack badges */}
                  <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap gap-1">
                    {item.techStack.slice(0, 3).map((t, idx) => (
                      <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-800/80 text-cyan-300 border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Action Link (like user image 1: "View blueprint ->") */}
                  <div className="mt-5 pt-3 border-t border-white/10">
                    <button
                      onClick={() => setActiveBlueprint(item)}
                      className="w-full inline-flex items-center justify-between text-xs font-bold text-cyan-400 hover:text-cyan-300 transition-colors group/btn cursor-pointer"
                    >
                      <span className="font-semibold">View blueprint</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-16 p-8 rounded-3xl glass-panel bg-slate-900/80 border border-white/10 shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <span className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider block mb-1">
              Need a Custom Architecture?
            </span>
            <h3 className="text-xl sm:text-2xl font-black text-white font-heading">
              Can&apos;t find your exact industry blueprint?
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              We design custom enterprise blueprints tailored to your proprietary business workflows, databases, and operational requirements.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              href="/contact"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/20 hover:scale-105 active:scale-95 transition-all"
            >
              Request Custom Blueprint
            </Link>
            <a
              href={`${whatsappBaseUrl}?text=${encodeURIComponent('Hi BHSOFT, I need a custom app architecture blueprint for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 transition-colors"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5 fill-emerald-500" />
            </a>
          </div>
        </div>
      </div>

      {/* Blueprint Detail Modal */}
      {activeBlueprint && (
        <div 
          role="dialog"
          aria-modal="true"
          aria-labelledby="blueprint-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200"
        >
          <div className="relative w-full max-w-2xl bg-[#0D1424] rounded-3xl border border-white/15 shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className={`p-6 bg-gradient-to-r ${activeBlueprint.gradient} text-white flex items-center justify-between`}>
              <div>
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/30 border border-white/20">
                  {activeBlueprint.categoryBadge} BLUEPRINT
                </span>
                <h3 id="blueprint-modal-title" className="text-2xl font-black mt-2 font-heading">
                  {activeBlueprint.title}
                </h3>
                <p className="text-xs text-white/90 mt-1 flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5" /> Typical Delivery: {activeBlueprint.timeline}
                </p>
              </div>

              <button
                onClick={() => setActiveBlueprint(null)}
                aria-label="Close modal"
                className="w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-slate-200 bg-[#0D1424]">
              <div>
                <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-2">
                  Architecture Overview
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {activeBlueprint.description}
                </p>
              </div>

              {/* Core Features */}
              <div>
                <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-3">
                  Key Modules &amp; Capabilities Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeBlueprint.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-white/10 text-xs text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase tracking-wider mb-2">
                  Production Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeBlueprint.techStack.map((tech, idx) => (
                    <span key={idx} className="text-xs font-mono px-3 py-1 rounded-lg bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-semibold">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-5 bg-[#070B14] border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-xs text-slate-400 font-mono">
                Full IP Ownership • Clean Documentation • 24/7 SLA
              </span>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <a
                  href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi BHSOFT, I want to deploy the "${activeBlueprint.title}" blueprint for my business. Can we discuss pricing and timeline?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                >
                  <MessageSquare className="w-4 h-4 fill-white" />
                  <span>Deploy via WhatsApp</span>
                </a>

                <Link
                  href={`/contact?blueprint=${encodeURIComponent(activeBlueprint.title)}`}
                  className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs uppercase tracking-wider shadow-sm transition-all"
                >
                  <span>Book Consultation</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
