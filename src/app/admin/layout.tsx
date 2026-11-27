import React from 'react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Dashboard | BHSOFT IT SOLUTION',
  description: 'Enterprise Management & Leads Administration Panel',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 antialiased selection:bg-blue-600 selection:text-white font-sans">
      {children}
    </div>
  );
}
