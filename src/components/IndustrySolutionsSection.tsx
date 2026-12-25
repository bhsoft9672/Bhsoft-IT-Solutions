'use client';

import React from 'react';
import Link from 'next/link';
import {
  Stethoscope,
  ShoppingBag,
  Megaphone,
  GraduationCap,
  Building2,
  Briefcase,
  Rocket,
  UtensilsCrossed,
  Factory,
  Plane,
  HeartPulse,
  Truck,
  ArrowRight,
} from 'lucide-react';

export default function IndustrySolutionsSection() {
  const industries = [
    { title: 'Healthcare & Clinics', desc: 'Voice AI booking, reminders and patient portals.', icon: Stethoscope, tone: 'or' },
    { title: 'E-Commerce & Retail', desc: 'Fast stores, payments and cart recovery.', icon: ShoppingBag, tone: 'gr' },
    { title: 'Digital Agencies', desc: 'White-label web, app and AI delivery.', icon: Megaphone, tone: 'or' },
    { title: 'Education & EdTech', desc: 'Course portals and admission chatbots.', icon: GraduationCap, tone: 'gr' },
    { title: 'Real Estate', desc: 'Property showcases and buyer qualification.', icon: Building2, tone: 'or' },
    { title: 'Restaurants & Cafes', desc: 'Direct zero-commission ordering & QR menus.', icon: UtensilsCrossed, tone: 'gr' },
    { title: 'Professional Services', desc: 'Client onboarding, docs and invoicing.', icon: Briefcase, tone: 'or' },
    { title: 'Startups & SaaS', desc: 'Rapid MVPs and scalable web platforms.', icon: Rocket, tone: 'gr' },
    { title: 'Diagnostic Labs', desc: 'Test catalogs and home sample bookings.', icon: HeartPulse, tone: 'or' },
    { title: 'Manufacturing', desc: 'B2B catalogs, dealers and lead CRMs.', icon: Factory, tone: 'gr' },
    { title: 'Travel & Hospitality', desc: 'Booking flows, itineraries and WhatsApp support.', icon: Plane, tone: 'or' },
    { title: 'Logistics & Fleet', desc: 'Tracking portals and dispatch automation.', icon: Truck, tone: 'gr' },
  ];

  return (
    <section id="industries" className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="ib-kicker">Industries</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Built for the way your sector works
            </h2>
            <p className="text-[17px] text-[#64748B] leading-[1.65]">
              Tailored websites, booking systems, and AI workflows configured for real operational needs across 12+ industries.
            </p>
          </div>
          <Link href="/industries" className="ib-btn-s shrink-0 self-start md:self-auto">
            <span>All Industries</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 4-Column Crisp White Card Grid (matching Innova Bharat Section 9) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {industries.map((ind) => {
            const Icon = ind.icon;
            return (
              <Link
                key={ind.title}
                href={`/contact?industry=${encodeURIComponent(ind.title)}`}
                className="ib-card p-6 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-4 ${
                      ind.tone === 'or'
                        ? 'bg-[#EFF6FF] text-[#0B5FFF]'
                        : 'bg-[#ECFEFF] text-[#0284C7]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-[17.5px] font-bold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                    {ind.title}
                  </h3>
                  <p className="text-[14px] text-[#64748B] leading-[1.55] mt-1.5">
                    {ind.desc}
                  </p>
                </div>

                <div className="mt-5 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#0B5FFF]">
                  <span>View solution</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
