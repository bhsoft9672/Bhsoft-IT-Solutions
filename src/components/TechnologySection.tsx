'use client';

import React from 'react';
import { TECH_STACK_CATEGORIES } from '@/data/siteData';

export default function TechnologySection() {
  const innerOrbit = ['Next.js', 'React', 'OpenAI', 'n8n'];
  const outerOrbit = ['PostgreSQL', 'Twilio', 'WhatsApp', 'Tailwind'];

  return (
    <section id="technology" className="py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#E5E7EB] overflow-hidden">
      <div className="ib-wrap">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
          <span className="ib-kicker ib-kicker-g">Technology</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            Tools and platforms we build with
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            Production-grade frameworks, modern cloud databases, and official AI &amp; messaging APIs engineered for speed and reliability.
          </p>
        </div>

        {/* 2-Column Split: Orbital Diagram + 2x3 Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.15fr] gap-12 items-center">
          {/* Left: Animated Dual-Ring Orbital Diagram */}
          <div className="relative h-[340px] sm:h-[380px] flex items-center justify-center select-none">
            {/* Soft Ambient Halo */}
            <div
              className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
              style={{ background: 'radial-gradient(circle, rgba(11, 95, 255,0.12) 0%, rgba(6, 182, 212,0.08) 55%, transparent 75%)' }}
            />

            {/* Outer Green Solid Ring */}
            <div className="relative w-[300px] h-[300px] sm:w-[340px] sm:h-[340px] rounded-full border border-[#06B6D4]/40 ib-orbit-ccw flex items-center justify-center">
              {outerOrbit.map((label, i) => {
                const angle = i * 90;
                return (
                  <div
                    key={label}
                    className="absolute top-1/2 left-1/2"
                    style={{
                      transform: `rotate(${angle}deg) translate(150px) rotate(-${angle}deg)`,
                    }}
                  >
                    <div className="ib-orbit-pill-ccw -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-white border border-[#A5F3FC] text-[12px] font-bold text-[#0E7490] shadow-[0_4px_14px_rgba(31,41,55,0.08)] whitespace-nowrap">
                      {label}
                    </div>
                  </div>
                );
              })}

              {/* Inner Orange Dashed Ring */}
              <div className="relative w-[200px] h-[200px] sm:w-[220px] sm:h-[220px] rounded-full border-2 border-dashed border-[#0B5FFF]/45 ib-orbit-cw">
                {innerOrbit.map((label, i) => {
                  const angle = i * 90 + 45;
                  return (
                    <div
                      key={label}
                      className="absolute top-1/2 left-1/2"
                      style={{
                        transform: `rotate(${angle}deg) translate(102px) rotate(-${angle}deg)`,
                      }}
                    >
                      <div className="ib-orbit-pill-cw -translate-x-1/2 -translate-y-1/2 px-3 py-1.5 rounded-full bg-white border border-[#BFDBFE] text-[12px] font-bold text-[#1D4ED8] shadow-[0_4px_14px_rgba(31,41,55,0.08)] whitespace-nowrap">
                        {label}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Center Glowing Orange-Green Sphere */}
            <div
              className="absolute w-[112px] h-[112px] rounded-full flex flex-col items-center justify-center text-center text-white shadow-[0_18px_38px_-10px_rgba(11, 95, 255,0.45)] border-4 border-white"
              style={{ background: 'linear-gradient(135deg, #0B5FFF 0%, #2563EB 52%, #06B6D4 100%)' }}
            >
              <span className="text-[15px] font-extrabold tracking-tight leading-none">BHSOFT</span>
              <span className="text-[11px] font-semibold text-white/90 mt-1">Tech stack</span>
            </div>
          </div>

          {/* Right: 2x3 Bento Grid of Category Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {TECH_STACK_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.category}
                className="bg-white border border-[#E5E7EB] rounded-[16px] p-5 shadow-[0_1px_2px_rgba(31,41,55,0.04)] hover:border-[#93C5FD] transition-colors"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className={`w-2 h-2 rounded-full ${idx % 2 === 0 ? 'bg-[#0B5FFF]' : 'bg-[#06B6D4]'}`} />
                  <h3 className="text-[14.5px] font-bold text-[#0F172A]">{cat.category}</h3>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span key={item} className="ib-chip">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
