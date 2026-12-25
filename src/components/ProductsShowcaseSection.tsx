'use client';

import React from 'react';
import Link from 'next/link';
import { PRODUCTS_DATA } from '@/data/productsData';
import { CheckCircle2, ExternalLink, ArrowRight, MessageSquare } from 'lucide-react';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function ProductsShowcaseSection() {
  const whatsappBaseUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}`;

  return (
    <section id="products" className="py-16 sm:py-24 bg-[#F8FAFC] border-t border-[#E5E7EB]">
      <div className="ib-wrap">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="ib-kicker ib-kicker-g">Ready-to-deploy products</span>
            <h2
              className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
              style={{ fontSize: 'clamp(30px, 3.4vw, 46px)' }}
            >
              Pre-engineered software engines
            </h2>
            <p className="text-[16.5px] text-[#64748B] leading-[1.65]">
              Launch faster with production-ready Voice AI, WhatsApp CRM, and automation systems pre-integrated with payments and admin dashboards.
            </p>
          </div>
          <Link href="/contact" className="ib-btn-p shrink-0 self-start md:self-auto">
            <span>Request Product Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS_DATA.map((prod, idx) => (
            <div key={prod.id} className="ib-card p-7 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className={`ib-chip ${idx % 2 === 0 ? 'ib-chip-or' : 'ib-chip-gr'}`}>
                    {prod.badge}
                  </span>
                  <span className="text-[11.5px] font-semibold text-[#64748B]">
                    {prod.category}
                  </span>
                </div>

                <h3 className="text-[20px] font-bold text-[#0F172A]">{prod.title}</h3>
                <p className="text-[13.5px] font-semibold text-[#0B5FFF] mt-1">{prod.tagline}</p>
                <p className="text-[14.5px] text-[#64748B] leading-[1.6] mt-2.5">{prod.description}</p>

                <div className="grid grid-cols-2 gap-2.5 my-5 p-3.5 rounded-[12px] bg-[#F8FAFC] border border-[#E5E7EB]">
                  {prod.specs.map((s) => (
                    <div key={s.label}>
                      <div className="text-[11px] font-semibold text-[#64748B] uppercase">{s.label}</div>
                      <div className="text-[14px] font-extrabold text-[#0F172A]">{s.value}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 pt-3 border-t border-[#F1F5F9]">
                  {prod.features.slice(0, 3).map((feat) => (
                    <div key={feat} className="flex items-start gap-2 text-[13.5px] text-[#0F172A]">
                      <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span className="line-clamp-2">{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E5E7EB]">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <span className="text-[11px] font-semibold uppercase text-[#64748B] block">Starts At</span>
                    <span className="text-[17px] font-extrabold text-[#0F172A]">{prod.pricingStart}</span>
                  </div>
                  {prod.liveUrl && (
                    <a
                      href={prod.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[12.5px] font-semibold text-[#0E7490] hover:underline"
                    >
                      <span>Live Site</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={`${whatsappBaseUrl}?text=${encodeURIComponent(`Hi BHSOFT, I want a live demo and quotation for "${prod.title}".`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ib-btn-g flex-1 !py-2.5 !px-3 !text-[13.5px]"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>WhatsApp Demo</span>
                  </a>
                  <Link
                    href={`/contact?product=${encodeURIComponent(prod.title)}`}
                    className="ib-btn-s !py-2.5 !px-3.5"
                    aria-label={`Request specs for ${prod.title}`}
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
