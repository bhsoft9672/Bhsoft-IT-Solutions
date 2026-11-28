'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { PRODUCTS_DATA, ProductItem } from '@/data/productsData';
import { 
  Sparkles, 
  CheckCircle2, 
  ExternalLink, 
  ArrowRight, 
  MessageSquare, 
  ShieldCheck, 
  Zap, 
  Check, 
  X 
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function ProductsShowcaseSection() {
  const [activeProduct, setActiveProduct] = useState<ProductItem | null>(null);
  const whatsappBaseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="products" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/10">
      {/* Ambient Lighting */}
      <div className="ambient-glow top-1/3 -right-32 w-[600px] h-[600px] bg-purple-600/15 pointer-events-none" />
      <div className="ambient-glow bottom-1/3 -left-32 w-[600px] h-[600px] bg-cyan-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono uppercase tracking-wider mb-3 font-bold shadow-xs">
              <Zap className="w-3.5 h-3.5 text-cyan-400" />
              Pre-Engineered Commercial Software
            </div>
            <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase font-heading">
              READY-TO-DEPLOY <span className="text-gradient-cyan-blue">PRODUCTS</span>.
            </h2>
            <p className="text-sm sm:text-base text-slate-300 max-w-2xl mt-3 leading-relaxed font-normal">
              Skip 6+ months of costly trial-and-error development. Our turnkey software engines come pre-integrated with telephony, WhatsApp Cloud API, payment gateways, and admin dashboards.
            </p>
          </div>

          <div className="shrink-0">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg shadow-cyan-500/20 transition-all hover:scale-105"
            >
              <span>Request Product Demo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Product Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS_DATA.map((prod) => (
            <div
              key={prod.id}
              className="group relative rounded-3xl glass-panel bg-slate-900/60 hover:bg-slate-900/90 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_45px_-15px_rgba(34,211,238,0.2)] transition-all flex flex-col justify-between overflow-hidden hover:-translate-y-2 duration-300 p-7"
            >
              <div>
                {/* Top Badge & Category */}
                <div className="flex items-center justify-between mb-4">
                  <span className={`text-[10px] font-mono font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border bg-slate-800/80 ${prod.badgeColor}`}>
                    {prod.badge}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-slate-400">
                    {prod.category}
                  </span>
                </div>

                {/* Title & Tagline */}
                <h3 className="text-xl font-black text-white group-hover:text-cyan-300 transition-colors font-heading">
                  {prod.title}
                </h3>
                <p className="text-xs font-semibold text-cyan-400 mt-1">
                  {prod.tagline}
                </p>

                {/* Description */}
                <p className="text-xs text-slate-300 mt-3 leading-relaxed font-normal">
                  {prod.description}
                </p>

                {/* Specs Grid */}
                <div className="grid grid-cols-2 gap-2 my-5 p-3 rounded-2xl bg-slate-950/60 border border-white/10">
                  {prod.specs.map((s, idx) => (
                    <div key={idx} className="flex flex-col">
                      <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">{s.label}</span>
                      <span className="text-xs font-black text-white">{s.value}</span>
                    </div>
                  ))}
                </div>

                {/* Features List */}
                <div className="space-y-2 pt-3 border-t border-white/10">
                  {prod.features.slice(0, 3).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing & Footer Actions */}
              <div className="mt-6 pt-5 border-t border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-slate-400 font-semibold block">Pricing Starts At</span>
                    <span className="text-base font-black text-white font-heading">{prod.pricingStart}</span>
                  </div>
                  {prod.liveUrl && (
                    <a
                      href={prod.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[11px] font-mono font-bold text-cyan-400 hover:text-cyan-300"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi BHSOFT, I want a live demo and quotation for "${prod.title}".`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs uppercase tracking-wider shadow-sm transition-all text-center"
                  >
                    <MessageSquare className="w-3.5 h-3.5 fill-white" />
                    <span>WhatsApp Demo</span>
                  </a>

                  <Link
                    href={`/contact?product=${encodeURIComponent(prod.title)}`}
                    className="py-2.5 px-3.5 rounded-xl bg-slate-800/80 border border-white/10 hover:border-cyan-400/50 text-slate-300 hover:text-cyan-300 font-bold text-xs transition-colors shadow-2xs"
                    title="Request Specs Sheet"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
