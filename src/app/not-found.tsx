import React from 'react';
import Link from 'next/link';
import { ArrowLeft, SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-[75vh] flex items-center justify-center p-6 bg-[#F8FAFC]">
      <div className="text-center max-w-md space-y-5 bg-white border border-[#E5E7EB] rounded-[24px] p-10 shadow-[0_2px_4px_rgba(31,41,55,0.04),0_16px_40px_rgba(31,41,55,0.06)]">
        <div className="w-16 h-16 mx-auto rounded-[16px] bg-[#FFF4EC] border border-[#FFE0CC] flex items-center justify-center text-[#FF6B1A]">
          <SearchX className="w-8 h-8" />
        </div>

        <span className="ib-kicker">404 — Page not found</span>

        <h1 className="text-[28px] font-extrabold text-[#1F2937] tracking-tight">
          We couldn&apos;t find that page
        </h1>

        <p className="text-[15px] text-[#64748B] leading-relaxed">
          The page you&apos;re looking for may have moved or no longer exists. Head back home to explore our services and projects.
        </p>

        <div className="pt-2">
          <Link href="/" className="ib-btn-p">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
