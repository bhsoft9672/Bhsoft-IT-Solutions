'use client';

import React from 'react';
import { PROCESS_STEPS } from '@/data/siteData';

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#E5E7EB]">
      <div className="ib-wrap">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16 space-y-3">
          <span className="ib-kicker">How we work</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            A clear process from first call to growth
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            Seven transparent stages so you always know what is being built, tested, and launched next.
          </p>
        </div>

        {/* 7-Step Horizontal Timeline on Desktop / Vertical on Mobile */}
        <div className="relative">
          {/* Desktop Gradient Connecting Line */}
          <div
            className="hidden lg:block absolute top-[28px] left-[7%] right-[7%] h-[3px] rounded-full"
            style={{ background: 'linear-gradient(90deg, #0B5FFF 0%, #2563EB 65%, #06B6D4 100%)' }}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-6 lg:gap-4 relative z-10">
            {PROCESS_STEPS.map((st, idx) => {
              const isFinal = idx === PROCESS_STEPS.length - 1;
              return (
                <div
                  key={st.step}
                  className="flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-3"
                >
                  <div
                    className={`w-[56px] h-[56px] rounded-full flex items-center justify-center text-[17px] font-extrabold shrink-0 bg-white border-2 shadow-sm ${
                      isFinal
                        ? 'border-[#06B6D4] !bg-[#ECFEFF] text-[#0E7490]'
                        : 'border-[#0B5FFF] text-[#0B5FFF]'
                    }`}
                  >
                    {st.step}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-[15.5px] font-bold text-[#0F172A] capitalize">
                      {st.name.toLowerCase()}
                    </h3>
                    <p className="text-[13px] text-[#64748B] leading-[1.55]">
                      {st.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
