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
    <section id="blueprints" className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-[#E5E7EB]">
      <div className="ib-wrap">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <span className="ib-kicker">Turnkey software stacks</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Explore every blueprint
            </h2>
            <p className="text-[16.5px] text-[#64748B] max-w-2xl leading-[1.65]">
              Production-tested architecture blueprints engineered for rapid commercial deployment. Select any category to explore specifications, tech stacks, and timelines.
            </p>
          </div>

          <div className="text-[13px] font-semibold text-[#64748B] bg-white px-4 py-2 rounded-full border border-[#E5E7EB] self-start md:self-auto">
            Showing <span className="text-[#0B5FFF] font-bold">{filteredBlueprints.length}</span> of 94 Blueprints
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none mb-8">
          {BLUEPRINT_CATEGORIES.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 rounded-full text-[13px] font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B5FFF] text-white shadow-[0_6px_18px_-6px_rgba(11, 95, 255,0.55)]'
                    : 'bg-white text-[#0F172A] hover:border-[#93C5FD] border border-[#E5E7EB]'
                }`}
              >
                <span>{cat.name}</span>
                <span className={`text-[11px] px-1.5 rounded-full ${isSelected ? 'bg-white/25 text-white' : 'bg-[#F1F5F9] text-[#64748B]'}`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Blueprints Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredBlueprints.map((item) => {
            const Icon = ICON_MAP[item.iconName] || Layers;

            return (
              <div
                key={item.id}
                className="ib-card flex flex-col justify-between overflow-hidden group"
              >
                <div className={`relative h-40 w-full bg-gradient-to-br ${item.gradient} p-4 flex flex-col justify-between overflow-hidden`}>
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:14px_14px]" />

                  <div className="flex items-center justify-between z-10">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/35 backdrop-blur-sm text-white border border-white/20">
                      {item.categoryBadge}
                    </span>
                    {item.popular && (
                      <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#0B5FFF] text-white">
                        Popular
                      </span>
                    )}
                  </div>

                  <div className="relative my-auto flex items-center justify-center z-10">
                    <div className="w-14 h-14 rounded-[14px] bg-white/20 backdrop-blur-md border border-white/30 flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7" />
                    </div>
                  </div>

                  <div className="flex items-center justify-between z-10 text-[11px] font-semibold text-white/90">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {item.timeline}
                    </span>
                    <span>Ready Stack</span>
                  </div>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-[16.5px] font-bold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-[13.5px] text-[#64748B] mt-1.5 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F1F5F9] flex flex-wrap gap-1.5">
                    {item.techStack.slice(0, 3).map((t, idx) => (
                      <span key={idx} className="ib-chip !text-[11px]">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
                    <button
                      onClick={() => setActiveBlueprint(item)}
                      className="w-full inline-flex items-center justify-between text-[13.5px] font-semibold text-[#0B5FFF] hover:text-[#0849CC] transition-colors cursor-pointer"
                    >
                      <span>View blueprint</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-14 p-7 sm:p-9 rounded-[24px] bg-[#EFF6FF] border border-[#BFDBFE] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <span className="ib-kicker mb-2">Need a custom architecture?</span>
            <h3 className="text-[22px] sm:text-[26px] font-bold text-[#0F172A]">
              Can&apos;t find your exact industry blueprint?
            </h3>
            <p className="text-[14.5px] text-[#64748B] mt-1 max-w-xl">
              We design custom software blueprints tailored to your proprietary business workflows, databases, and operational needs.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link href="/contact" className="ib-btn-p">
              Request Custom Blueprint
            </Link>
            <a
              href={`${whatsappBaseUrl}?text=${encodeURIComponent('Hi BHSOFT, I need a custom app architecture blueprint for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ib-btn-g !px-3.5"
              title="Chat on WhatsApp"
            >
              <MessageSquare className="w-5 h-5" />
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
          className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-[#0B1120]/70 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-2xl bg-white rounded-[24px] border border-[#E5E7EB] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className={`p-6 bg-gradient-to-r ${activeBlueprint.gradient} text-white flex items-center justify-between`}>
              <div>
                <span className="text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-black/30 border border-white/20">
                  {activeBlueprint.categoryBadge} BLUEPRINT
                </span>
                <h3 id="blueprint-modal-title" className="text-[24px] font-extrabold mt-2">
                  {activeBlueprint.title}
                </h3>
                <p className="text-[13px] text-white/90 mt-1 flex items-center gap-1.5">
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

            <div className="p-6 overflow-y-auto space-y-6 flex-1 bg-white">
              <div>
                <h4 className="text-[12px] font-bold text-[#0B5FFF] uppercase tracking-wider mb-2">
                  Architecture Overview
                </h4>
                <p className="text-[15px] text-[#64748B] leading-relaxed">
                  {activeBlueprint.description}
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-bold text-[#0284C7] uppercase tracking-wider mb-3">
                  Key Modules &amp; Capabilities Included
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeBlueprint.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 p-3 rounded-[12px] bg-[#F8FAFC] border border-[#E5E7EB] text-[13.5px] text-[#0F172A]">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="text-[12px] font-bold text-[#0F172A] uppercase tracking-wider mb-2">
                  Production Technology Stack
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeBlueprint.techStack.map((tech, idx) => (
                    <span key={idx} className="ib-chip ib-chip-or">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-5 bg-[#F8FAFC] border-t border-[#E5E7EB] flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="text-[12.5px] text-[#64748B] font-medium">
                Full IP Ownership • Clean Docs • Ongoing Support
              </span>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <a
                  href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi BHSOFT, I want to deploy the "${activeBlueprint.title}" blueprint for my business. Can we discuss pricing and timeline?`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ib-btn-g flex-1 sm:flex-none !py-2.5 !px-4 !text-[13.5px]"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Deploy via WhatsApp</span>
                </a>
                <Link
                  href={`/contact?blueprint=${encodeURIComponent(activeBlueprint.title)}`}
                  className="ib-btn-p flex-1 sm:flex-none !py-2.5 !px-4 !text-[13.5px]"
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
