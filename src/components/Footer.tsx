'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, MapPin, MessageSquare, ShieldCheck, Heart, Lock } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { SERVICES_DATA } from '@/data/siteData';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function Footer() {
  const { settings } = useSiteSettings();

  const phone = settings?.phone || SITE_CONFIG.phone;
  const phoneRaw = settings?.phoneRaw || SITE_CONFIG.phoneRaw;
  const email = settings?.email || SITE_CONFIG.email;
  const whatsappNumber = settings?.whatsappNumber || SITE_CONFIG.whatsappNumber;
  const companyName = settings?.companyName || SITE_CONFIG.companyName;
  const location = settings?.location || SITE_CONFIG.location;

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    settings?.whatsappMessage || SITE_CONFIG.whatsappMessage
  )}`;

  return (
    <footer className="relative bg-white border-t border-slate-200/90 pt-16 pb-12 overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-blue-500/40 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-24 bg-blue-400/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-slate-100">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-blue-600/40 shadow-sm bg-white">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.logoImage}
                  alt={`${companyName} Logo`}
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-slate-900">
                  BHSOFT <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">IT SOLUTION</span>
                </span>
                <span className="text-[9px] text-slate-500 font-mono tracking-wider uppercase font-semibold">SOFTWARE • WEBSITES • AUTOMATION</span>
              </div>
            </Link>

            <p className="text-sm text-slate-600 leading-relaxed max-w-sm font-normal">
              {settings?.tagline ||
                'Architecting autonomous AI calling agents, enterprise workflow automation, high-performance websites, and scalable software ecosystems designed to save operations time and maximize business growth.'}
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold hover:bg-emerald-100 transition-colors shadow-2xs"
              >
                <MessageSquare className="w-3.5 h-3.5 fill-emerald-600" />
                WhatsApp BHSOFT
              </a>
              <span className="text-xs text-slate-500 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-blue-600" /> Enterprise SLA
              </span>
            </div>
          </div>

          {/* Services Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-blue-700 uppercase font-bold">
              Services
            </h3>
            <ul className="space-y-2 text-sm">
              {SERVICES_DATA.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.id}`}
                    className="text-slate-600 hover:text-blue-600 transition-colors flex items-center gap-1 group font-medium"
                  >
                    <span>{service.title}</span>
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-blue-600" />
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  href="/services"
                  className="text-blue-600 hover:text-blue-700 font-semibold flex items-center gap-1 text-xs"
                >
                  View All Services →
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Solutions Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-blue-700 uppercase font-bold">
              Company &amp; Resources
            </h3>
            <ul className="space-y-2 text-sm text-slate-600 font-medium">
              <li>
                <Link href="/about" className="hover:text-blue-600 transition-colors">About BHSOFT</Link>
              </li>
              <li>
                <Link href="/blog" className="text-blue-600 font-bold hover:text-blue-800 transition-colors flex items-center gap-1">
                  <span>Engineering Blog</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-blue-100 text-blue-700 font-bold">NEW</span>
                </Link>
              </li>
              <li>
                <Link href="/#blueprints" className="hover:text-blue-600 transition-colors">Turnkey Blueprints (94)</Link>
              </li>
              <li>
                <Link href="/#industries" className="hover:text-blue-600 transition-colors">Industries We Serve</Link>
              </li>
              <li>
                <Link href="/#products" className="hover:text-blue-600 transition-colors">Pre-Built Products</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-blue-600 transition-colors">Production Portfolio</Link>
              </li>
              <li>
                <Link href="/#testimonials" className="hover:text-blue-600 transition-colors">Verified Reviews</Link>
              </li>
              <li>
                <Link href="/privacy-policy" className="hover:text-blue-600 transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-and-conditions" className="hover:text-blue-600 transition-colors">Terms &amp; Conditions</Link>
              </li>
            </ul>
          </div>

          {/* Contact Direct Column */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-blue-700 uppercase font-bold">
              Direct Contact
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
                <span>{location}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-600 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-blue-600 transition-colors font-medium">
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-600 shrink-0" />
                <a href={`tel:${phoneRaw}`} className="hover:text-blue-600 transition-colors font-medium">
                  {phone}
                </a>
              </li>
              <li className="pt-2 text-xs text-slate-400 font-medium">
                {SITE_CONFIG.locationNote}
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 {companyName}. All rights reserved.</span>
            <Link href="/privacy-policy" className="hover:text-blue-600 transition-colors underline">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-blue-600 transition-colors underline">Terms</Link>
            <Link href="/sitemap.xml" className="hover:text-blue-600 transition-colors">Sitemap</Link>
            <Link href="/admin" className="text-slate-400 hover:text-blue-600 flex items-center gap-1 font-mono transition-colors">
              <Lock className="w-3 h-3 text-slate-400" />
              <span>Admin Portal</span>
            </Link>
          </div>
          <div className="flex items-center gap-6">
            <span>Built with Next.js, Three.js &amp; AI Systems</span>
            <span className="flex items-center gap-1 font-medium">
              Engineered with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> for High-Performance
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
