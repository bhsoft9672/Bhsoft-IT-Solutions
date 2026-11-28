'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { useSiteSettings } from '@/context/SiteSettingsContext';

export default function PromoBanner() {
  const { settings } = useSiteSettings();
  const [visible, setVisible] = useState(true);

  // Check if dismissed previously in session
  useEffect(() => {
    const isDismissed = sessionStorage.getItem('bhsoft_promo_dismissed');
    if (isDismissed === 'true') {
      setVisible(false);
    }
  }, []);

  const handleDismiss = () => {
    setVisible(false);
    sessionStorage.setItem('bhsoft_promo_dismissed', 'true');
  };

  // If dismissed or explicitly disabled in admin settings
  if (!visible || !settings.banner?.enabled) return null;

  const badgeText = settings.banner?.badge || 'Special 2026 Offer';
  const mainText = settings.banner?.text || 'Deploy your Autonomous AI Voice Agent or Custom Web Platform in 14 Days.';
  const highlight = settings.banner?.highlightText || '';
  const ctaText = settings.banner?.ctaText || 'Claim Offer';
  const ctaUrl = settings.banner?.ctaUrl || '/contact';

  const isExternal = ctaUrl.startsWith('http') || ctaUrl.startsWith('https://wa.me');

  return (
    <div className="relative bg-gradient-to-r from-slate-950 via-[#0D1424] to-slate-950 text-white py-2.5 px-4 text-xs font-medium border-b border-cyan-500/20 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left / Center content */}
        <div className="flex-1 flex flex-wrap items-center justify-center sm:justify-start gap-2 text-center sm:text-left">
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-mono text-[10px] font-bold uppercase tracking-wider shadow-xs backdrop-blur-xs">
            <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
            {badgeText}
          </span>
          <span className="text-white/95 font-semibold">
            {highlight && mainText.includes(highlight) ? (
              <>
                {mainText.split(highlight)[0]}
                <strong className="text-cyan-400 font-bold">{highlight}</strong>
                {mainText.split(highlight)[1]}
              </>
            ) : (
              mainText
            )}
          </span>
          <span className="hidden md:inline text-slate-400">
            • Free Technical Architecture Blueprint &amp; Consultation included.
          </span>
        </div>

        {/* Right CTA + Close */}
        <div className="flex items-center gap-3 shrink-0">
          {isExternal ? (
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500 text-slate-950 font-bold text-[11px] hover:bg-cyan-400 transition-all shadow-xs hover:scale-105 active:scale-95 font-mono"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-3 h-3" />
            </a>
          ) : (
            <Link
              href={ctaUrl}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-cyan-500 text-slate-950 font-bold text-[11px] hover:bg-cyan-400 transition-all shadow-xs hover:scale-105 active:scale-95 font-mono"
            >
              <span>{ctaText}</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
          )}

          <Link
            href="/contact"
            className="inline-flex sm:hidden items-center gap-1 px-2.5 py-1 rounded-full bg-cyan-500 text-slate-950 font-bold text-[11px]"
          >
            <span>Book Call</span>
          </Link>

          <button
            onClick={handleDismiss}
            aria-label="Dismiss banner"
            className="p-1 rounded-full hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
