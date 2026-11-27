'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { SITE_CONFIG } from '@/data/siteConfig';

export interface DynamicSiteSettings {
  companyName: string;
  shortName: string;
  tagline: string;
  heroSubtitle: string;
  siteUrl: string;
  phone: string;
  phoneRaw: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappMessage: string;
  email: string;
  location: string;
  primaryCtaText: string;
  secondaryCtaText: string;
  banner: {
    enabled: boolean;
    badge: string;
    text: string;
    highlightText: string;
    ctaText: string;
    ctaUrl: string;
  };
}

const DEFAULT_DYNAMIC_SETTINGS: DynamicSiteSettings = {
  companyName: SITE_CONFIG.companyName,
  shortName: SITE_CONFIG.shortName,
  tagline: SITE_CONFIG.tagline,
  heroSubtitle: SITE_CONFIG.heroSubtitle,
  siteUrl: SITE_CONFIG.siteUrl,
  phone: SITE_CONFIG.phone,
  phoneRaw: SITE_CONFIG.phoneRaw,
  whatsappNumber: SITE_CONFIG.whatsappNumber,
  whatsappDisplay: SITE_CONFIG.whatsappDisplay,
  whatsappMessage: SITE_CONFIG.whatsappMessage,
  email: SITE_CONFIG.email,
  location: SITE_CONFIG.location,
  primaryCtaText: SITE_CONFIG.primaryCtaText,
  secondaryCtaText: SITE_CONFIG.secondaryCtaText,
  banner: {
    enabled: true,
    badge: 'Special 2026 Offer',
    text: 'Deploy your Autonomous AI Voice Agent or Custom Web Platform in 14 Days.',
    highlightText: 'Autonomous AI Voice Agent',
    ctaText: 'Claim Offer',
    ctaUrl: '/contact',
  },
};

const SiteSettingsContext = createContext<{
  settings: DynamicSiteSettings;
  refreshSettings: () => Promise<void>;
}>({
  settings: DEFAULT_DYNAMIC_SETTINGS,
  refreshSettings: async () => {},
});

export function SiteSettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<DynamicSiteSettings>(DEFAULT_DYNAMIC_SETTINGS);

  const fetchSettings = async () => {
    try {
      const res = await fetch('/api/admin/settings');
      if (res.ok) {
        const data = await res.json();
        if (data.settings) {
          setSettings((prev) => ({
            ...prev,
            ...data.settings,
            banner: {
              ...prev.banner,
              ...(data.settings.banner || {}),
            },
          }));
        }
      }
    } catch {
      // Graceful fallback to default SITE_CONFIG
    }
  };

  useEffect(() => {
    fetchSettings();
  }, []);

  return (
    <SiteSettingsContext.Provider value={{ settings, refreshSettings: fetchSettings }}>
      {children}
    </SiteSettingsContext.Provider>
  );
}

export function useSiteSettings() {
  return useContext(SiteSettingsContext);
}
