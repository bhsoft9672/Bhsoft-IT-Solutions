'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Rocket,
  BookOpen,
  Layers,
  Package,
  HelpCircle,
  Cpu,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function Navbar() {
  const { settings } = useSiteSettings();
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openMenu, setOpenMenu] = useState<'services' | 'resources' | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const whatsappNumber = settings?.whatsappNumber || SITE_CONFIG.whatsappNumber;
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;
  const brandShort = settings?.shortName || 'BHSOFT';

  const serviceColumns = [
    {
      groups: [
        {
          heading: 'WEB DEVELOPMENT',
          links: [
            { label: 'Website Development', href: '/services/web-development' },
            { label: 'E-Commerce Stores', href: '/services/ecommerce-website-development' },
            { label: 'Landing Pages & Funnels', href: '/services/web-development' },
            { label: 'Technical SEO & Speed', href: '/services/seo-services' },
          ],
        },
        {
          heading: 'SOFTWARE & APPS',
          links: [
            { label: 'Custom Software & SaaS', href: '/services/custom-software' },
            { label: 'Mobile Apps (iOS / Android)', href: '/services/app-development' },
            { label: 'CRM & Lead Pipelines', href: '/services/crm' },
            { label: 'API & Webhooks', href: '/services/automation' },
          ],
        },
      ],
    },
    {
      groups: [
        {
          heading: 'AI & AUTOMATION',
          links: [
            { label: 'AI Agents & Chatbots', href: '/services/ai-agents' },
            { label: 'AI Voice Calling Agents', href: '/services/voice-ai-agents' },
            { label: 'n8n Workflow Automation', href: '/services/automation' },
            { label: 'WhatsApp Cloud API', href: '/services/whatsapp-automation' },
          ],
        },
        {
          heading: 'PARTNERSHIPS',
          links: [
            { label: 'White-Label Development', href: '/#solutions' },
            { label: 'Turnkey Blueprints', href: '/trending-solutions' },
            { label: 'Ready-to-Deploy Products', href: '/products' },
          ],
        },
      ],
    },
    {
      groups: [
        {
          heading: 'INDUSTRY SYSTEMS',
          links: [
            { label: 'Healthcare & Clinics', href: '/industries' },
            { label: 'E-Commerce & Retail', href: '/industries' },
            { label: 'Real Estate & PropTech', href: '/industries' },
            { label: 'Restaurants & Cloud Kitchens', href: '/industries' },
          ],
        },
        {
          heading: 'GROWTH & INFRA',
          links: [
            { label: 'SEO & Google Ranking', href: '/services/seo-services' },
            { label: 'Core Web Vitals Audit', href: '/#audit' },
            { label: 'Cloud Deployment & Support', href: '/contact' },
          ],
        },
      ],
    },
  ];

  const resources = [
    {
      title: 'Blogs',
      desc: 'Articles & engineering insights',
      href: '/blog',
      icon: BookOpen,
      tone: 'orange',
    },
    {
      title: 'Blueprints',
      desc: 'Turnkey app & SaaS stacks',
      href: '/trending-solutions',
      icon: Layers,
      tone: 'green',
    },
    {
      title: 'Products',
      desc: 'Ready-to-deploy AI tools',
      href: '/products',
      icon: Package,
      tone: 'orange',
    },
    {
      title: 'Tech Stack',
      desc: 'Platforms we engineer with',
      href: '/#technology',
      icon: Cpu,
      tone: 'green',
    },
    {
      title: 'FAQ',
      desc: 'Quick answers & timelines',
      href: '/#faq',
      icon: HelpCircle,
      tone: 'orange',
    },
    {
      title: 'Free Audit',
      desc: 'Website & workflow review',
      href: '/#audit',
      icon: MessageSquare,
      tone: 'green',
    },
  ];

  return (
    <>
      {/* Top thin scroll-progress bar (#0B5FFF -> #06B6D4) */}
      <div className="fixed top-0 left-0 right-0 z-[120] h-[3px] bg-transparent pointer-events-none">
        <div
          className="h-full transition-[width] duration-75 ease-out"
          style={{
            width: `${progress}%`,
            background: 'linear-gradient(90deg, #0B5FFF 0%, #2563EB 50%, #06B6D4 100%)',
          }}
        />
      </div>

      {/* Main Sticky Header (78px tall) */}
      <header
        className={`ib-hdr sticky top-0 z-[100] w-full ${scrolled ? 'scr' : ''}`}
        onMouseLeave={() => setOpenMenu(null)}
      >
        <div className="ib-wrap h-[74px] sm:h-[78px] flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="w-10 h-10 rounded-[10px] overflow-hidden border border-[#E5E7EB] bg-white shadow-xs flex items-center justify-center shrink-0">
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
                <span className="text-[#334155]">BH</span>
                <span className="text-[#0B5FFF]">SOFT</span>
              </span>
              <span className="text-[10.5px] font-bold tracking-[0.14em] uppercase text-[#0284C7] mt-0.5">
                IT SOLUTIONS
              </span>
            </div>
          </Link>

          {/* Center: Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-7 text-[15px] font-medium text-[#0F172A]">
            <Link href="/" className="hover:text-[#0B5FFF] transition-colors">
              Home
            </Link>

            {/* Services Mega-Menu Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('services')}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'services' ? null : 'services')}
                aria-expanded={openMenu === 'services'}
                className={`inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  openMenu === 'services' ? 'text-[#0B5FFF]' : 'hover:text-[#0B5FFF]'
                }`}
              >
                <span>Services</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === 'services' ? 'rotate-180 text-[#0B5FFF]' : 'text-[#64748B]'
                  }`}
                />
              </button>
            </div>

            <Link href="/#solutions" className="hover:text-[#0B5FFF] transition-colors">
              Solutions
            </Link>
            <Link href="/#industries" className="hover:text-[#0B5FFF] transition-colors">
              Industries
            </Link>
            <Link href="/projects" className="hover:text-[#0B5FFF] transition-colors">
              Work
            </Link>
            <Link href="/about" className="hover:text-[#0B5FFF] transition-colors">
              About
            </Link>

            {/* Resources Dropdown Trigger */}
            <div
              className="relative"
              onMouseEnter={() => setOpenMenu('resources')}
            >
              <button
                type="button"
                onClick={() => setOpenMenu(openMenu === 'resources' ? null : 'resources')}
                aria-expanded={openMenu === 'resources'}
                className={`inline-flex items-center gap-1 py-2 transition-colors cursor-pointer ${
                  openMenu === 'resources' ? 'text-[#0B5FFF]' : 'hover:text-[#0B5FFF]'
                }`}
              >
                <span>Resources</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    openMenu === 'resources' ? 'rotate-180 text-[#0B5FFF]' : 'text-[#64748B]'
                  }`}
                />
              </button>

              {openMenu === 'resources' && (
                <div className="absolute right-0 lg:left-1/2 lg:-translate-x-1/2 top-full pt-3 z-50">
                  <div
                    className="w-[560px] max-w-[92vw] bg-white border border-[#E5E7EB] p-5 grid grid-cols-2 gap-3"
                    style={{
                      borderRadius: '24px',
                      boxShadow: '0 2px 4px rgba(31,41,55,.05), 0 16px 40px rgba(31,41,55,.10)',
                    }}
                  >
                    {resources.map((item) => {
                      const Icon = item.icon;
                      return (
                        <Link
                          key={item.title}
                          href={item.href}
                          onClick={() => setOpenMenu(null)}
                          className="flex items-start gap-3.5 p-3 rounded-[14px] hover:bg-[#F8FAFC] border border-transparent hover:border-[#E5E7EB] transition-all group"
                        >
                          <div
                            className={`w-10 h-10 rounded-[10px] flex items-center justify-center shrink-0 ${
                              item.tone === 'orange'
                                ? 'bg-[#EFF6FF] text-[#0B5FFF]'
                                : 'bg-[#ECFEFF] text-[#0284C7]'
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="text-[14.5px] font-bold text-[#0F172A] group-hover:text-[#0B5FFF] transition-colors">
                              {item.title}
                            </div>
                            <div className="text-[12.5px] text-[#64748B] leading-snug">
                              {item.desc}
                            </div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <Link href="/contact" className="hover:text-[#0B5FFF] transition-colors">
              Contact
            </Link>
          </nav>

          {/* Right: Primary Orange CTA & Mobile Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <Link href="/#audit" className="hidden lg:inline-flex ib-btn-p !py-2.5 !px-5 !text-[14.5px]">
              Get Free Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Open menu"
              className="lg:hidden w-11 h-11 rounded-[10px] border border-[#E5E7EB] bg-white flex items-center justify-center text-[#0F172A] hover:border-[#0B5FFF] hover:text-[#0B5FFF] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Full-Width Centered Services Mega-Menu */}
        {openMenu === 'services' && (
          <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 w-[min(980px,94vw)]">
            <div
              className="bg-white border border-[#E5E7EB] p-7 grid grid-cols-4 gap-6"
              style={{
                borderRadius: '24px',
                boxShadow: '0 2px 4px rgba(31,41,55,.05), 0 18px 44px rgba(31,41,55,.10)',
              }}
            >
              {serviceColumns.map((col, cIdx) => (
                <div key={cIdx} className="space-y-5">
                  {col.groups.map((grp) => (
                    <div key={grp.heading}>
                      <div className="text-[11px] font-bold tracking-[0.08em] text-[#94A3B8] uppercase mb-2.5">
                        {grp.heading}
                      </div>
                      <ul className="space-y-1.5">
                        {grp.links.map((lk) => (
                          <li key={lk.label}>
                            <Link
                              href={lk.href}
                              onClick={() => setOpenMenu(null)}
                              className="text-[14px] font-medium text-[#0F172A] hover:text-[#0B5FFF] transition-colors block py-0.5"
                            >
                              {lk.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              ))}

              {/* Warm Peach Highlight Column */}
              <div className="bg-[#EFF6FF] border border-[#BFDBFE] rounded-[16px] p-5 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-[10px] bg-white border border-[#BFDBFE] flex items-center justify-center text-[#0B5FFF]">
                    <Rocket className="w-5 h-5" />
                  </div>
                  <h4 className="text-[17px] font-bold text-[#0F172A] leading-snug">
                    Not sure what you need?
                  </h4>
                  <p className="text-[13px] text-[#64748B] leading-relaxed">
                    Tell us your business goal and we&apos;ll recommend the right website, AI agent, or automation workflow.
                  </p>
                </div>

                <div className="space-y-2.5 pt-5">
                  <Link
                    href="/#audit"
                    onClick={() => setOpenMenu(null)}
                    className="ib-btn-p w-full !py-2.5 !px-4 !text-[13.5px]"
                  >
                    Start Your Project
                  </Link>
                  <Link
                    href="/services"
                    onClick={() => setOpenMenu(null)}
                    className="inline-flex items-center justify-center gap-1 w-full text-[13px] font-semibold text-[#1D4ED8] hover:text-[#0B5FFF] transition-colors"
                  >
                    <span>All services</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mobile Slide-Down Drawer */}
        {mobileOpen && (
          <div className="lg:hidden bg-white border-t border-[#E5E7EB] max-h-[78vh] overflow-y-auto px-5 py-5 space-y-5 shadow-lg">
            <div className="grid grid-cols-2 gap-2 text-[14.5px] font-semibold text-[#0F172A]">
              <Link href="/" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Home</Link>
              <Link href="/services" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">All Services</Link>
              <Link href="/#solutions" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Solutions</Link>
              <Link href="/industries" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Industries</Link>
              <Link href="/projects" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Work</Link>
              <Link href="/about" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">About</Link>
              <Link href="/blog" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Blog</Link>
              <Link href="/trending-solutions" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Blueprints</Link>
              <Link href="/products" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Products</Link>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="px-3 py-2.5 rounded-[10px] bg-[#F8FAFC] hover:text-[#0B5FFF]">Contact</Link>
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-[13px] text-[#64748B]">
              <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="inline-flex items-center gap-1.5 font-semibold text-[#0F172A]">
                <Phone className="w-4 h-4 text-[#0B5FFF]" />
                {SITE_CONFIG.phone}
              </a>
              <Link href="/contact" onClick={() => setMobileOpen(false)} className="font-semibold text-[#0B5FFF] hover:underline">
                Get Free Quote →
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Mobile Fixed Bottom Dual Action Bar (matching Innova Bharat reference) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-[95] bg-white/95 backdrop-blur-md border-t border-[#E5E7EB] px-3 py-2.5 grid grid-cols-2 gap-2.5 shadow-[0_-6px_24px_rgba(31,41,55,0.08)]">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 bg-[#16A34A] hover:bg-[#15803D] text-white font-semibold py-2.5 px-3 text-[14px] rounded-[10px] shadow-[0_6px_18px_-6px_rgba(22,163,74,0.55)]"
        >
          <MessageSquare className="w-4 h-4" />
          <span>WhatsApp</span>
        </a>
        <Link
          href="/#audit"
          className="ib-btn-p !py-2.5 !px-3 !text-[14px] !rounded-[10px]"
        >
          <span>Get Free Quote</span>
        </Link>
      </div>
    </>
  );
}
