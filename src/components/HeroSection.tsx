'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, CheckCircle2, Zap, Search, ShieldCheck, TrendingUp } from 'lucide-react';

const TYPED_PHRASES = [
  'high-performance websites',
  'autonomous AI voice agents',
  'WhatsApp automation flows',
  'custom web applications',
  'e-commerce stores',
];

export default function HeroSection() {
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [text, setText] = useState(TYPED_PHRASES[0]);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = TYPED_PHRASES[phraseIdx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text.length < current.length) {
      timeout = setTimeout(() => setText(current.slice(0, text.length + 1)), 58);
    } else if (!deleting && text.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 1700);
    } else if (deleting && text.length > 0) {
      timeout = setTimeout(() => setText(current.slice(0, text.length - 1)), 32);
    } else if (deleting && text.length === 0) {
      setDeleting(false);
      setPhraseIdx((prev) => (prev + 1) % TYPED_PHRASES.length);
    }

    return () => clearTimeout(timeout);
  }, [text, deleting, phraseIdx]);

  return (
    <section className="relative bg-white overflow-hidden pt-12 pb-16 sm:pt-16 sm:pb-24 lg:pt-20 lg:pb-28">
      {/* Subtle 56px CSS Grid with Elliptical Radial Fade */}
      <div className="ib-hero-grid absolute inset-0 opacity-60 pointer-events-none" />

      {/* Warm Peach & Soft Mint Radial Glow Blobs */}
      <div
        className="absolute -top-24 right-[8%] w-[460px] h-[460px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(11, 95, 255,0.16) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />
      <div
        className="absolute bottom-[-80px] right-[24%] w-[420px] h-[420px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(6, 182, 212,0.14) 0%, transparent 70%)', filter: 'blur(40px)' }}
      />

      <div className="ib-wrap relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
          {/* LEFT COLUMN */}
          <div className="space-y-6">
            {/* Pill Badge with Pulsing Green Dot */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white border border-[#E5E7EB] text-[13.5px] font-semibold text-[#0F172A] shadow-[0_2px_10px_rgba(31,41,55,0.04)]">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4] ib-dot-pulse" />
              <span>Websites • AI Agents • Automation</span>
            </div>

            {/* Bold 3-line H1 */}
            <h1
              className="font-extrabold text-[#0F172A] tracking-[-0.035em] leading-[1.05]"
              style={{ fontSize: 'clamp(38px, 5vw, 68px)' }}
            >
              Transforming Ideas Into{' '}
              <span className="ib-hl block sm:inline">Digital Excellence</span>
            </h1>

            {/* Typewriter Line */}
            <div className="text-[19px] sm:text-[22px] font-semibold text-[#0F172A] min-h-[34px]">
              <span>We build </span>
              <span className="text-[#0B5FFF] border-b-[2.5px] border-[#0B5FFF]/60 pb-0.5">
                {text}
              </span>
              <span className="ib-cursor" aria-hidden="true" />
            </div>

            {/* Lead Paragraph */}
            <p className="text-[17px] sm:text-[18.5px] text-[#64748B] leading-[1.65] max-w-[540px]">
              BHSOFT builds fast websites, custom software, AI calling agents, and WhatsApp automation systems that save hours every week and turn visitors into loyal customers.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="pt-1 flex flex-wrap items-center gap-3.5">
              <Link href="/#audit" className="ib-btn-p !py-3.5 !px-6 !text-[15.5px]">
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#services" className="ib-btn-s !py-3.5 !px-6 !text-[15.5px]">
                <span>Explore Our Services</span>
              </a>
            </div>

            {/* Trust Micro Note */}
            <div className="flex items-center gap-2 text-[14px] font-medium text-[#64748B]">
              <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
              <span>Free Consultation • Clear Quote • No Obligation</span>
            </div>

            {/* Dashed Divider + 3 Micro-Badges */}
            <div className="pt-5 border-t border-dashed border-[#E5E7EB] max-w-[520px] flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13.5px] font-semibold text-[#0F172A]">
              <span className="inline-flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#0284C7]" />
                Speed-optimised
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Search className="w-4 h-4 text-[#0284C7]" />
                SEO-ready
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#0284C7]" />
                Secure builds
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN — Layered HTML/CSS UI Mockup Composition */}
          <div className="relative mx-auto w-full max-w-[560px] pt-4 pb-12 sm:pb-16">
            {/* Main Browser Window Mockup */}
            <div
              className="relative bg-white border border-[#E5E7EB] rounded-[20px] overflow-hidden"
              style={{ boxShadow: '0 24px 60px -20px rgba(31,41,55,0.16), 0 4px 16px rgba(31,41,55,0.05)' }}
            >
              {/* Browser Chrome Bar */}
              <div className="h-10 bg-[#F8FAFC] border-b border-[#E5E7EB] px-4 flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F87171]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]" />
                </div>
                <div className="flex-1 bg-white border border-[#E5E7EB] rounded-full px-3 py-1 text-[11px] font-mono text-[#64748B] truncate max-w-[230px]">
                  bhsoft.solutions
                </div>
                <span className="ml-auto hidden sm:inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#0B1120] text-white text-[10.5px] font-semibold">
                  <Check className="w-3 h-3 text-[#06B6D4]" />
                  Live · 0.6s
                </span>
              </div>

              {/* Browser Skeleton / Preview Body */}
              <div className="p-5 sm:p-6 bg-white space-y-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-[8px] bg-[#EFF6FF] border border-[#BFDBFE] flex items-center justify-center text-[11px] font-extrabold text-[#0B5FFF]">
                      BH
                    </div>
                    <div className="h-2.5 w-20 rounded-full bg-[#0F172A]/15" />
                  </div>
                  <div className="flex items-center gap-2.5">
                    <div className="h-2 w-10 rounded-full bg-[#E5E7EB]" />
                    <div className="h-2 w-10 rounded-full bg-[#E5E7EB]" />
                    <div className="h-6 px-3 rounded-[7px] bg-[#0B5FFF] text-white text-[10px] font-bold flex items-center">
                      Get Quote
                    </div>
                  </div>
                </div>

                {/* Inner Mini Hero */}
                <div className="grid grid-cols-[1.2fr_1fr] gap-4 pt-1">
                  <div className="space-y-2.5">
                    <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#ECFEFF] text-[#0E7490] text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                      AI Pipeline Active
                    </div>
                    <div className="h-4 w-full rounded bg-[#0F172A]/90" />
                    <div className="h-4 w-4/5 rounded bg-[#0B5FFF]/85" />
                    <div className="space-y-1.5 pt-1">
                      <div className="h-2 w-full rounded-full bg-[#E5E7EB]" />
                      <div className="h-2 w-5/6 rounded-full bg-[#E5E7EB]" />
                    </div>
                    <div className="pt-2 flex items-center gap-2">
                      <span className="h-7 px-3 rounded-[7px] bg-[#0B5FFF] text-white text-[10px] font-bold inline-flex items-center">
                        Book Demo →
                      </span>
                      <span className="h-7 px-3 rounded-[7px] border border-[#E5E7EB] text-[#0F172A] text-[10px] font-semibold inline-flex items-center">
                        View Work
                      </span>
                    </div>
                  </div>

                  {/* Mini Stat Tiles */}
                  <div className="rounded-[12px] bg-[#EFF6FF]/75 border border-[#BFDBFE] p-3 flex flex-col justify-between gap-2">
                    <div className="bg-white rounded-[8px] border border-[#E5E7EB] p-2.5">
                      <div className="text-[10px] text-[#64748B] font-medium">Lead Reply</div>
                      <div className="text-[15px] font-extrabold text-[#0F172A]">&lt; 3 sec</div>
                    </div>
                    <div className="bg-white rounded-[8px] border border-[#E5E7EB] p-2.5">
                      <div className="text-[10px] text-[#64748B] font-medium">Workflow Sync</div>
                      <div className="text-[15px] font-extrabold text-[#0284C7]">24/7 Auto</div>
                    </div>
                  </div>
                </div>

                {/* Mini 3-column feature row */}
                <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-[#F1F5F9]">
                  {['Next.js', 'Voice AI', 'WhatsApp'].map((label, idx) => (
                    <div key={label} className="rounded-[10px] bg-[#F8FAFC] border border-[#E5E7EB] p-2.5 text-center">
                      <div className={`w-6 h-6 mx-auto rounded-[6px] mb-1.5 ${idx === 1 ? 'bg-[#ECFEFF]' : 'bg-[#EFF6FF]'}`} />
                      <div className="text-[11px] font-bold text-[#0F172A]">{label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating Dark Code Card (Bottom-Left) */}
            <div
              className="hidden sm:block absolute -left-6 -bottom-1 w-[250px] bg-[#0B1120] border border-[#1E2D4A] rounded-[14px] overflow-hidden ib-float"
              style={{ boxShadow: '0 20px 45px -15px rgba(17,24,39,0.5)' }}
            >
              <div className="flex items-center justify-between px-3 py-2 bg-[#0B1120] border-b border-[#0F172A] text-[10.5px] font-mono text-[#94A3B8]">
                <span>agent.ts</span>
                <span className="text-[#06B6D4]">● active</span>
              </div>
              <pre className="p-3.5 text-[11px] leading-[1.6] font-mono text-[#CBD5E1] overflow-hidden">
                <code>
                  <span className="text-[#94A3B8]">{'// Auto-qualify lead'}</span>{'\n'}
                  <span className="text-[#0B5FFF]">const</span> reply = <span className="text-[#06B6D4]">await</span> ai.<span className="text-[#FBBF24]">run</span>({'\n'}
                  {'  '}channel: <span className="text-[#86EFAC]">&apos;whatsapp&apos;</span>,{'\n'}
                  {'  '}theme: <span className="text-[#86EFAC]">&apos;#0B5FFF&apos;</span>{'\n'}
                  );
                </code>
              </pre>
            </div>

            {/* Floating Frosted Metric Card (Top-Right) */}
            <div
              className="hidden sm:block absolute -right-5 top-16 w-[195px] rounded-[14px] border border-[#E5E7EB] p-3.5 ib-float-delay"
              style={{
                background: 'rgba(255,255,255,0.92)',
                backdropFilter: 'blur(8px)',
                boxShadow: '0 16px 36px -12px rgba(31,41,55,0.14)',
              }}
            >
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[#64748B]">
                <TrendingUp className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>Google ranking</span>
              </div>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="text-[22px] font-extrabold text-[#0F172A] leading-none">#3</span>
                <span className="text-[11.5px] font-semibold text-[#0284C7]">from #27</span>
              </div>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#ECFEFF] overflow-hidden">
                <div className="h-full w-[82%] rounded-full bg-[#06B6D4]" />
              </div>
            </div>

            {/* Floating Core Web Vitals Ring Card (Bottom-Right) */}
            <div
              className="absolute right-1 sm:-right-3 -bottom-2 bg-white border border-[#E5E7EB] rounded-[14px] px-3.5 py-2.5 flex items-center gap-3 ib-float"
              style={{ boxShadow: '0 14px 32px -12px rgba(31,41,55,0.16)' }}
            >
              <div className="relative w-11 h-11 flex items-center justify-center">
                <svg viewBox="0 0 36 36" className="w-11 h-11 -rotate-90">
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#ECFEFF"
                    strokeWidth="3.5"
                  />
                  <path
                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    fill="none"
                    stroke="#06B6D4"
                    strokeWidth="3.5"
                    strokeDasharray="98, 100"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute text-[12px] font-extrabold text-[#0E7490]">98</span>
              </div>
              <div className="leading-tight">
                <div className="text-[12.5px] font-bold text-[#0F172A]">Performance</div>
                <div className="text-[11px] text-[#64748B]">Core Web Vitals</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
