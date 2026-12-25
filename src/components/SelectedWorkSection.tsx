'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { PROJECTS_DATA } from '@/data/siteData';

export default function SelectedWorkSection() {
  const featured = PROJECTS_DATA.slice(0, 6);

  return (
    <section id="work" className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        {/* Header Row matching Innova Bharat Section 12 */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div className="max-w-xl space-y-3">
            <span className="ib-kicker">Our work</span>
            <h2
              className="font-bold text-[#1F2937] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Recent projects
            </h2>
            <p className="text-[16.5px] text-[#64748B] leading-[1.6]">
              Real websites, AI voice agents, and automation platforms shipped for growing businesses.
            </p>
          </div>

          <Link href="/projects" className="ib-btn-s shrink-0 self-start sm:self-auto">
            <span>View Our Work</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* 3-Column Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((proj, idx) => {
            const toneBg = idx % 3 === 0 ? 'bg-[#FFF4EC]' : idx % 3 === 1 ? 'bg-[#E8F7F0]' : 'bg-[#F8FAFC]';
            return (
              <div key={proj.slug} className="ib-card overflow-hidden flex flex-col justify-between group">
                <div>
                  {/* Framed Screenshot Thumbnail */}
                  <div className={`relative h-52 ${toneBg} p-4 pb-0 border-b border-[#E5E7EB] overflow-hidden`}>
                    <div className="w-full h-full rounded-t-[12px] overflow-hidden border border-b-0 border-[#E5E7EB] bg-white shadow-sm">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={proj.image || '/images/projects/maira-rugs.webp'}
                        alt={proj.title}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                      />
                    </div>
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/95 border border-[#E5E7EB] text-[11px] font-bold text-[#1F2937] shadow-xs">
                      {proj.statusBadge.includes('Live') ? 'Live Project' : 'Production'}
                    </span>
                  </div>

                  {/* Body */}
                  <div className="p-6 space-y-2.5">
                    <div className="flex flex-wrap gap-1.5">
                      <span className="ib-chip ib-chip-or">{proj.industry.split('&')[0].trim()}</span>
                      <span className="ib-chip">{proj.techStack[0]}</span>
                    </div>

                    <h3 className="text-[19px] font-bold text-[#1F2937] group-hover:text-[#FF6B1A] transition-colors">
                      {proj.title}
                    </h3>

                    <p className="text-[14px] text-[#64748B] leading-[1.55] line-clamp-2">
                      {proj.subtitle}
                    </p>
                  </div>
                </div>

                {/* Footer Action */}
                <div className="px-6 pb-5 pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-3">
                  <Link
                    href={`/projects/${proj.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF6B1A] hover:text-[#E85A0C] transition-colors"
                  >
                    <span>View case study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>

                  {proj.url && !proj.url.includes('bhsoft.solutions/services') && (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#15803D] hover:underline"
                    >
                      <span>Live site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
