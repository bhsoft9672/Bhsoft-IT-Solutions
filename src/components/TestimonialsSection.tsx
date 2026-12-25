'use client';

import React from 'react';
import { Star } from 'lucide-react';
import { TESTIMONIALS_DATA } from '@/data/testimonialsData';

export default function TestimonialsSection() {
  const items = TESTIMONIALS_DATA.slice(0, 3);

  return (
    <section id="testimonials" className="py-20 sm:py-28 bg-[#F8FAFC] border-y border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="max-w-2xl mb-12 space-y-3">
          <span className="ib-kicker ib-kicker-g">Testimonials</span>
          <h2
            className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
          >
            What our clients say
          </h2>
          <p className="text-[16px] text-[#64748B]">
            Feedback from businesses running BHSOFT websites, voice AI agents, and automation workflows.
          </p>
        </div>

        {/* 3-Column Dashed Border Cards (matching Innova Bharat Section 15) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-[16px] p-7 flex flex-col justify-between gap-6"
              style={{ border: '1.5px dashed #CBD5E1' }}
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1" aria-label={`${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4.5 h-4.5 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>
                <p className="text-[15px] text-[#0F172A] leading-[1.68]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                <div>
                  <div className="text-[15px] font-bold text-[#0F172A]">{item.clientName}</div>
                  <div className="text-[13px] text-[#64748B]">
                    {item.company} — {item.location}
                  </div>
                </div>
                <span className="ib-chip ib-chip-gr shrink-0">
                  {item.metrics.value}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
