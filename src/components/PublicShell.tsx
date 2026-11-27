'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import WhatsAppFloating from '@/components/WhatsAppFloating';
import CustomCursor from '@/components/CustomCursor';
import LoadingScreen from '@/components/LoadingScreen';
import { SiteSettingsProvider } from '@/context/SiteSettingsContext';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith('/admin');

  if (isAdminRoute) {
    return (
      <SiteSettingsProvider>
        {children}
      </SiteSettingsProvider>
    );
  }

  return (
    <SiteSettingsProvider>
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      {children}
      <Footer />
      <WhatsAppFloating />
    </SiteSettingsProvider>
  );
}
