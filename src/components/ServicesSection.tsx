'use client';

import React from 'react';
import Link from 'next/link';
import {
  Globe,
  ShoppingCart,
  Bot,
  PhoneCall,
  Workflow,
  Cpu,
  ArrowRight,
} from 'lucide-react';

export default function ServicesSection() {
  const cards = [
    {
      title: 'Website Development',
      desc: 'Fast, responsive, SEO-ready business websites built with Next.js and React to turn visitors into qualified leads.',
      tags: ['Next.js', 'Business Sites', 'Landing Pages'],
      href: '/services/web-development',
      icon: Globe,
      tone: 'or',
    },
    {
      title: 'E-Commerce Solutions',
      desc: 'Online stores with custom product catalogs, payment gateways, WhatsApp checkout, and easy admin dashboards.',
      tags: ['Custom Stores', 'UPI / Stripe', 'Catalogs'],
      href: '/services/ecommerce-website-development',
      icon: ShoppingCart,
      tone: 'gr',
    },
    {
      title: 'AI Agents & Chatbots',
      desc: '24/7 intelligent assistants trained on your knowledge base to answer queries, qualify leads, and book meetings.',
      tags: ['RAG Agents', 'WhatsApp', 'Lead Scoring'],
      href: '/services/ai-agents',
      icon: Bot,
      tone: 'or',
    },
    {
      title: 'AI Voice Calling Agents',
      desc: 'Low-latency phone agents that answer inbound calls, confirm bookings, and run outbound follow-ups automatically.',
      tags: ['Inbound', 'Outbound', 'Hindi & English'],
      href: '/services/voice-ai-agents',
      icon: PhoneCall,
      tone: 'gr',
    },
    {
      title: 'Workflow Automation',
      desc: 'Connect WhatsApp, CRM, spreadsheets, payments, and email with n8n pipelines to remove repetitive manual work.',
      tags: ['n8n', 'Webhooks', 'CRM Sync'],
      href: '/services/automation',
      icon: Workflow,
      tone: 'or',
    },
    {
      title: 'Custom Software & Apps',
      desc: 'Tailor-made dashboards, booking portals, mobile apps, and internal SaaS tools engineered around your workflow.',
      tags: ['SaaS', 'Mobile Apps', 'APIs'],
      href: '/services/custom-software',
      icon: Cpu,
      tone: 'gr',
    },
  ];

  return (
    <section id="services" className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        {/* Left-Aligned Header */}
        <div className="max-w-2xl mb-12 sm:mb-14 space-y-3">
          <span className="ib-kicker">What we do</span>
          <h2
            className="font-bold text-[#1F2937] tracking-[-0.03em] leading-[1.14]"
            style={{ fontSize: 'clamp(30px, 3.6vw, 48px)' }}
          >
            Everything you need to build &amp; grow online
          </h2>
          <p className="text-[17px] text-[#64748B] leading-[1.65]">
            From your first business website to full AI automation pipelines — BHSOFT delivers reliable digital systems under one roof.
          </p>
        </div>

        {/* 3x2 Elevated White Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.title}
                href={card.href}
                className="ib-card p-7 flex flex-col justify-between group"
              >
                <div>
                  <div
                    className={`w-11 h-11 rounded-[10px] flex items-center justify-center mb-5 ${
                      card.tone === 'or'
                        ? 'bg-[#FFF4EC] text-[#FF6B1A]'
                        : 'bg-[#E8F7F0] text-[#16A34A]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-[20px] font-bold text-[#1F2937] tracking-[-0.01em] group-hover:text-[#FF6B1A] transition-colors">
                    {card.title}
                  </h3>

                  <p className="text-[15px] text-[#64748B] leading-[1.6] mt-2.5">
                    {card.desc}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {card.tags.map((tag) => (
                      <span key={tag} className="ib-chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-[#F1F5F9] inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#FF6B1A] group-hover:gap-2.5 transition-all">
                  <span>Explore service</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Centered Orange CTA */}
        <div className="mt-12 text-center">
          <Link href="/#audit" className="ib-btn-p !px-7 !py-3.5">
            <span>Get Free Quote</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
