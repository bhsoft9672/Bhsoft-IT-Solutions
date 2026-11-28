'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowUpRight, ChevronDown, Sparkles, Globe, Layers, ShoppingCart, Bot, Cpu, Workflow, Network, Handshake } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function Navbar() {
  const { settings } = useSiteSettings();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Industries', href: '/#industries' },
    { name: 'Process', href: '/#process' },
    { name: 'Work', href: '/projects' },
    { name: 'White-Label', href: '/#white-label', highlight: true },
    { name: 'Blog', href: '/blog' },
    { name: 'Contact', href: '/#contact' },
  ];

  const brandName = settings?.shortName || 'BHSoft';

  const serviceItems = [
    { title: 'Web Development', href: '/services/web-development', icon: Globe, desc: 'Responsive, fast Next.js websites' },
    { title: 'Full-Stack Development', href: '/services/fullstack-development', icon: Layers, desc: 'Custom platforms & dashboards' },
    { title: 'E-commerce Solutions', href: '/services/ecommerce-development', icon: ShoppingCart, desc: 'High-conversion online stores' },
    { title: 'AI Agents & Chatbots', href: '/services/ai-agents', icon: Bot, desc: '24/7 autonomous assistants' },
    { title: 'AI & Workflow Automation', href: '/services/workflow-automation', icon: Cpu, desc: 'n8n & zero-touch processes' },
    { title: 'Process Automation', href: '/services/business-process-automation', icon: Workflow, desc: 'Smart business operations' },
    { title: 'API Integrations', href: '/services/api-integrations', icon: Network, desc: 'CRMs, WhatsApp & payment bridges' },
    { title: 'White-Label Development', href: '/#white-label', icon: Handshake, desc: 'Dedicated partner for agencies' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#070B14]/90 backdrop-blur-xl border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)] py-3'
          : 'bg-[#070B14]/40 backdrop-blur-md border-b border-white/5 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo with Glowing Emblem */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-xl overflow-hidden border border-cyan-400/50 shadow-[0_0_15px_rgba(34,211,238,0.3)] group-hover:scale-105 transition-transform bg-slate-900 flex items-center justify-center font-black text-white text-base">
              BH
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-white flex items-center gap-1.5 font-heading">
                {brandName} <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">DIGITAL</span>
              </span>
              <span className="text-[9px] text-slate-400 font-mono tracking-wider uppercase font-semibold">
                WEB • AI AGENTS • AUTOMATION
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7">
            {/* Services Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setServicesDropdown(true)}
              onMouseLeave={() => setServicesDropdown(false)}
            >
              <button
                className="flex items-center gap-1 text-sm font-semibold text-slate-300 hover:text-cyan-400 transition-colors py-2"
                aria-expanded={servicesDropdown}
              >
                Services
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    servicesDropdown ? 'rotate-180 text-cyan-400' : ''
                  }`}
                />
              </button>

              {servicesDropdown && (
                <div className="absolute top-full -left-12 w-96 pt-2 z-50">
                  <div className="p-3.5 rounded-2xl glass-panel border border-white/10 shadow-2xl backdrop-blur-2xl space-y-1">
                    <div className="grid grid-cols-1 gap-1">
                      {serviceItems.map((srv, idx) => {
                        const Icon = srv.icon;
                        return (
                          <Link
                            key={idx}
                            href={srv.href}
                            className="flex items-start gap-3 p-2.5 rounded-xl hover:bg-slate-900/80 transition-colors group"
                          >
                            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 mt-0.5 group-hover:scale-105 transition-transform shrink-0">
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white group-hover:text-cyan-300 flex items-center gap-1">
                                {srv.title}
                                <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                              </div>
                              <p className="text-[11px] text-slate-400 line-clamp-1">{srv.desc}</p>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-semibold transition-colors flex items-center gap-1.5 ${
                    link.highlight
                      ? 'text-purple-400 hover:text-purple-300'
                      : isActive
                      ? 'text-cyan-400 font-bold'
                      : 'text-slate-300 hover:text-cyan-400'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.highlight && (
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-purple-500/20 text-purple-300 font-bold">
                      AGENCY
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Action Button */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/#contact"
              className="relative inline-flex items-center justify-center px-6 py-2.5 text-xs font-bold font-mono tracking-wide uppercase text-slate-950 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.3)] hover:shadow-[0_0_30px_rgba(34,211,238,0.5)] hover:scale-105 active:scale-95 transition-all group overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                Start Your Project
                <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </span>
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-300 hover:text-white focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-cyan-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden mt-4 pb-6 pt-3 border-t border-white/10 glass-panel rounded-2xl p-5 shadow-2xl">
            <div className="space-y-3 mb-6">
              <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase font-bold">Services</div>
              <div className="grid grid-cols-1 gap-1.5 pl-2 border-l border-cyan-500/30">
                {serviceItems.map((srv, idx) => (
                  <Link
                    key={idx}
                    href={srv.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm font-medium text-slate-300 hover:text-cyan-400 flex items-center justify-between py-1"
                  >
                    <span>{srv.title}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-slate-500" />
                  </Link>
                ))}
              </div>

              <div className="text-xs font-mono text-cyan-400 tracking-wider uppercase pt-3 mb-2 font-bold">Navigation</div>
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="block text-sm font-semibold text-slate-300 hover:text-cyan-400 py-1.5"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full flex items-center justify-center gap-2 px-5 py-3 text-xs font-bold font-mono uppercase tracking-wider text-slate-950 bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 rounded-xl shadow-md"
            >
              Start Your Project →
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
