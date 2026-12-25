'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Phone, Mail, Globe, Lock, MapPin, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function Footer() {
  const { settings } = useSiteSettings();
  const [subEmail, setSubEmail] = useState('');
  const [subDone, setSubDone] = useState(false);

  const phone = settings?.phone || SITE_CONFIG.phone;
  const phoneRaw = settings?.phoneRaw || SITE_CONFIG.phoneRaw;
  const email = settings?.email || SITE_CONFIG.email;
  const companyName = settings?.companyName || 'BHSOFT IT SOLUTION';
  const brandShort = settings?.shortName || 'BHSOFT';

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subEmail.trim()) return;
    try {
      await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Newsletter Subscriber',
          email: subEmail.trim(),
          phone: 'Email Signup',
          service: 'Updates & Insights',
          message: `Subscribed for updates via footer form: ${subEmail.trim()}`,
          source: 'Footer Newsletter',
        }),
      });
    } catch {
      // ignore silently and confirm UI
    }
    setSubDone(true);
    setSubEmail('');
  };

  return (
    <footer className="bg-[#0B1120] text-[#A5B0C0] pt-16 sm:pt-20 pb-24 md:pb-10">
      <div className="ib-wrap">
        {/* 5-Column Grid (1.6fr 1fr 1fr 1fr 1.3fr) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.3fr] gap-10 pb-14 border-b border-[#0F172A]">
          {/* Column 1: Brand + Tagline + Newsletter */}
          <div className="space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-[10px] overflow-hidden border border-[#1E2D4A] bg-[#111A2E] flex items-center justify-center shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SITE_CONFIG.logoImage}
                  alt={`${brandShort} Logo`}
                  className="w-full h-full object-cover"
                  width={40}
                  height={40}
                />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[19px] font-extrabold tracking-tight">
                  <span className="text-[#CBD5E1]">BH</span>
                  <span className="text-[#38BDF8]">SOFT</span>
                </span>
                <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#06B6D4] mt-0.5">
                  IT SOLUTIONS
                </span>
              </div>
            </Link>

            <p className="text-[14.5px] text-[#CBD5E1] leading-relaxed max-w-xs">
              Transforming Ideas Into Digital Excellence — Websites, AI Agents &amp; Business Automation.
            </p>

            {/* Newsletter inline form */}
            <form onSubmit={handleSubscribe} className="pt-1 flex flex-col sm:flex-row gap-2 max-w-sm">
              <input
                type="email"
                required
                value={subEmail}
                onChange={(e) => setSubEmail(e.target.value)}
                placeholder="Your email for updates"
                aria-label="Email address for updates"
                className="flex-1 min-w-0 bg-[#111A2E] text-white placeholder-[#64748B] border border-[#1E2D4A] focus:border-[#0B5FFF] rounded-[10px] px-3.5 py-2.5 text-[13.5px] outline-none transition-colors"
              />
              <button
                type="submit"
                className="bg-[#0B5FFF] hover:bg-[#0849CC] text-white font-semibold text-[13.5px] px-4 py-2.5 rounded-[10px] transition-colors shrink-0 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
            {subDone && (
              <div className="inline-flex items-center gap-1.5 text-[12.5px] text-[#06B6D4] font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Subscribed! We&apos;ll share updates occasionally.</span>
              </div>
            )}
          </div>

          {/* Column 2: Services */}
          <div className="space-y-3.5">
            <h3 className="text-[14px] font-bold text-white tracking-tight">Services</h3>
            <ul className="space-y-2.5 text-[14px] text-[#94A3B8]">
              <li><Link href="/services/web-development" className="hover:text-[#0B5FFF] transition-colors">Website Development</Link></li>
              <li><Link href="/services/ecommerce-website-development" className="hover:text-[#0B5FFF] transition-colors">E-Commerce</Link></li>
              <li><Link href="/services/ai-agents" className="hover:text-[#0B5FFF] transition-colors">AI Agents &amp; Chatbots</Link></li>
              <li><Link href="/services/voice-ai-agents" className="hover:text-[#0B5FFF] transition-colors">Voice AI Calling</Link></li>
              <li><Link href="/services/automation" className="hover:text-[#0B5FFF] transition-colors">n8n Automation</Link></li>
              <li><Link href="/services/whatsapp-automation" className="hover:text-[#0B5FFF] transition-colors">WhatsApp API</Link></li>
            </ul>
          </div>

          {/* Column 3: Solutions */}
          <div className="space-y-3.5">
            <h3 className="text-[14px] font-bold text-white tracking-tight">Solutions</h3>
            <ul className="space-y-2.5 text-[14px] text-[#94A3B8]">
              <li><Link href="/#solutions" className="hover:text-[#0B5FFF] transition-colors">Business Growth</Link></li>
              <li><Link href="/industries" className="hover:text-[#0B5FFF] transition-colors">Healthcare &amp; Clinics</Link></li>
              <li><Link href="/industries" className="hover:text-[#0B5FFF] transition-colors">E-Commerce Brands</Link></li>
              <li><Link href="/industries" className="hover:text-[#0B5FFF] transition-colors">Real Estate</Link></li>
              <li><Link href="/trending-solutions" className="hover:text-[#0B5FFF] transition-colors">Turnkey Blueprints</Link></li>
              <li><Link href="/products" className="hover:text-[#0B5FFF] transition-colors">AI Products</Link></li>
            </ul>
          </div>

          {/* Column 4: Company */}
          <div className="space-y-3.5">
            <h3 className="text-[14px] font-bold text-white tracking-tight">Company</h3>
            <ul className="space-y-2.5 text-[14px] text-[#94A3B8]">
              <li><Link href="/about" className="hover:text-[#0B5FFF] transition-colors">About</Link></li>
              <li><Link href="/projects" className="hover:text-[#0B5FFF] transition-colors">Work</Link></li>
              <li><Link href="/services" className="hover:text-[#0B5FFF] transition-colors">All Services</Link></li>
              <li><Link href="/blog" className="hover:text-[#0B5FFF] transition-colors">Blog</Link></li>
              <li><Link href="/#audit" className="hover:text-[#0B5FFF] transition-colors">Free Audit</Link></li>
              <li><Link href="/contact" className="hover:text-[#0B5FFF] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Column 5: Contact */}
          <div className="space-y-3.5">
            <h3 className="text-[14px] font-bold text-white tracking-tight">Contact</h3>
            <ul className="space-y-3 text-[14px] text-[#94A3B8]">
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#0B5FFF] shrink-0" />
                <a href={`tel:${phoneRaw}`} className="hover:text-white transition-colors font-medium">
                  {phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#0B5FFF] shrink-0" />
                <a href={`mailto:${email}`} className="hover:text-white transition-colors break-all">
                  {email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="w-4 h-4 text-[#0B5FFF] shrink-0" />
                <a href={SITE_CONFIG.siteUrl} className="hover:text-white transition-colors">
                  www.{SITE_CONFIG.domain}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#0B5FFF] shrink-0 mt-0.5" />
                <span className="text-[13px] leading-snug">{SITE_CONFIG.location}</span>
              </li>
              <li className="flex items-center gap-2.5 pt-1">
                <Lock className="w-4 h-4 text-[#06B6D4] shrink-0" />
                <Link href="/admin" className="text-[#CBD5E1] hover:text-[#06B6D4] transition-colors font-medium">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & Legal Bar */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[13px] text-[#94A3B8] md:pr-20">
          <div>© 2026 {companyName}. All Rights Reserved.</div>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="/terms-and-conditions" className="hover:text-white transition-colors">Terms &amp; Conditions</Link>
            <a href="/sitemap.xml" className="hover:text-white transition-colors">Sitemap</a>
            <a href="/llms.txt" className="hover:text-white transition-colors">llms.txt</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
