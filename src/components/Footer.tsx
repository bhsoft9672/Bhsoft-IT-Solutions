'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, Mail, Phone, MapPin, MessageSquare, ShieldCheck, Heart, Lock } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useSiteSettings } from '@/context/SiteSettingsContext';

const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.64a1.65 1.65 0 0 0-1.66 1.66 1.66 1.66 0 0 0 1.66 1.66 1.66 1.66 0 0 0 1.66-1.66 1.65 1.65 0 0 0-1.66-1.66Z" />
  </svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const { settings } = useSiteSettings();

  const phone = settings?.phone || SITE_CONFIG.phone;
  const phoneRaw = settings?.phoneRaw || SITE_CONFIG.phoneRaw;
  const email = settings?.email || SITE_CONFIG.email;
  const whatsappNumber = settings?.whatsappNumber || SITE_CONFIG.whatsappNumber;
  const companyName = settings?.companyName || 'BHSoft';

  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    'Hi BHSoft, I would like to consult on a project.'
  )}`;

  return (
    <footer className="relative bg-[#070B14] border-t border-white/10 pt-20 pb-12 overflow-hidden text-slate-300">
      {/* Subtle Ambient Glow */}
      <div className="ambient-glow top-0 left-1/2 -translate-x-1/2 w-[700px] h-[250px] bg-cyan-600/10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-16 border-b border-white/10">
          
          {/* Column 1: Brand & Slogan */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-11 h-11 rounded-2xl overflow-hidden border-2 border-cyan-400/40 shadow-[0_0_20px_rgba(34,211,238,0.25)] bg-slate-900 flex items-center justify-center font-black text-white text-base">
                BH
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-black tracking-tight text-white flex items-center gap-1.5 font-heading">
                  BHSoft <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">DIGITAL</span>
                </span>
                <span className="text-[9px] text-slate-400 font-mono tracking-wider uppercase font-semibold">
                  WEB • AI AGENTS • AUTOMATION
                </span>
              </div>
            </Link>

            <p className="text-sm text-slate-300 leading-relaxed max-w-sm font-normal">
              Building Digital Experiences. Automating Business Growth.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold hover:bg-emerald-500/20 transition-colors shadow-2xs font-mono"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                WhatsApp BHSoft
              </a>
              <span className="text-xs text-slate-400 flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" /> Enterprise SLA
              </span>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-bold">
              Services
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link href="/services/web-development" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>Web Development</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/services/fullstack-development" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>Custom Applications</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>E-commerce</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/services/ai-agents" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>AI Agents</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/services/workflow-automation" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>Workflow Automation</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
              <li>
                <Link href="/services/api-integrations" className="hover:text-cyan-400 transition-colors flex items-center gap-1 group font-medium">
                  <span>API Integrations</span>
                  <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Company */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-bold">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-300 font-medium">
              <li>
                <Link href="/about" className="hover:text-cyan-400 transition-colors">About Us</Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-cyan-400 transition-colors">Our Work</Link>
              </li>
              <li>
                <a href="#process" className="hover:text-cyan-400 transition-colors">Our Process</a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cyan-400 transition-colors">Contact Us</Link>
              </li>
              <li>
                <a href="#white-label" className="text-purple-400 font-bold hover:text-purple-300 transition-colors flex items-center gap-1">
                  <span>Partnerships</span>
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">HOT</span>
                </a>
              </li>
              <li>
                <Link href="/blog" className="hover:text-cyan-400 transition-colors">Engineering Blog</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="space-y-3">
            <h3 className="text-xs font-mono tracking-widest text-cyan-400 uppercase font-bold">
              Connect
            </h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400 shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-cyan-400 transition-colors font-medium">
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-emerald-400 shrink-0" />
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="hover:text-emerald-400 transition-colors font-medium">
                  {whatsappNumber}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <LinkedinIcon className="w-4 h-4 text-blue-400 shrink-0" />
                <a href="https://linkedin.com/company/bhsoft-solutions" target="_blank" rel="noopener noreferrer" className="hover:text-blue-400 transition-colors font-medium">
                  LinkedIn
                </a>
              </li>
              <li className="flex items-center gap-2">
                <InstagramIcon className="w-4 h-4 text-pink-400 shrink-0" />
                <a href="https://instagram.com/bhsoft.solutions" target="_blank" rel="noopener noreferrer" className="hover:text-pink-400 transition-colors font-medium">
                  Instagram
                </a>
              </li>
              <li className="pt-2 flex items-start gap-2 text-xs text-slate-400">
                <MapPin className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.location}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 font-mono">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <span>© 2026 {companyName}. All Rights Reserved.</span>
            <Link href="/privacy-policy" className="hover:text-cyan-400 transition-colors underline">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-cyan-400 transition-colors underline">Terms &amp; Conditions</Link>
            <Link href="/sitemap.xml" className="hover:text-cyan-400 transition-colors">Sitemap</Link>
            <Link href="/admin" className="text-slate-400 hover:text-cyan-400 flex items-center gap-1 transition-colors">
              <Lock className="w-3 h-3 text-cyan-400" />
              <span>Admin Portal</span>
            </Link>
          </div>
          <div className="flex items-center gap-4">
            <span>Next.js 16 • Three.js • AI Automation</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
