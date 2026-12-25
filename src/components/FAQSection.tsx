'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQS_DATA } from '@/data/siteData';

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section id="faq" className="py-20 sm:py-28 bg-[#F8FAFC] border-t border-[#E5E7EB]">
      <div className="ib-wrap max-w-[860px]">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <span className="ib-kicker">FAQ</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}
          >
            Frequently asked questions
          </h2>
          <p className="text-[16px] text-[#64748B]">
            Quick answers about our services, AI agents, timelines, and project workflow.
          </p>
        </div>

        <div className="space-y-3">
          {FAQS_DATA.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.question}
                className={`bg-white border rounded-[14px] overflow-hidden transition-colors ${
                  isOpen ? 'border-[#93C5FD]' : 'border-[#E5E7EB]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-5 sm:px-6 py-4.5 flex items-center justify-between gap-4 text-left cursor-pointer"
                >
                  <span className="text-[15.5px] font-bold text-[#0F172A]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#0B5FFF]' : 'text-[#64748B]'
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 text-[14.5px] text-[#64748B] leading-[1.68] border-t border-[#F1F5F9] pt-3.5">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
