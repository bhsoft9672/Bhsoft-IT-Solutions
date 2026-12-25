'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function FinalCtaSection() {
  const { settings } = useSiteSettings();
  const whatsappNumber = settings?.whatsappNumber || SITE_CONFIG.whatsappNumber;
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  return (
    <section className="py-12 sm:py-16 bg-white">
      <div className="ib-wrap">
        <div className="relative rounded-[24px] bg-[#0B1120] text-white px-7 py-12 sm:px-14 sm:py-16 overflow-hidden">
          {/* Soft warm amber / green radial glow on the right */}
          <div
            className="absolute -top-24 -right-16 w-[440px] h-[440px] rounded-full pointer-events-none"
            style={{ background: 'radial-gradient(circle, rgba(11, 95, 255,0.28) 0%, rgba(6, 182, 212,0.16) 45%, transparent 72%)', filter: 'blur(40px)' }}
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl space-y-3">
              <h2
                className="font-bold text-white tracking-[-0.03em] leading-[1.15]"
                style={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}
              >
                Have a project in mind?
              </h2>
              <p className="text-[16.5px] text-[#A5B0C0] leading-[1.65]">
                Tell us what you want to build or automate. We&apos;ll reply within one working day with next steps and a clear quote.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <Link href="/#audit" className="ib-btn-p !py-3.5 !px-6">
                <span>Start Your Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ib-btn-dk !py-3.5 !px-6"
              >
                <MessageSquare className="w-4 h-4 text-[#22C55E]" />
                <span>Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
