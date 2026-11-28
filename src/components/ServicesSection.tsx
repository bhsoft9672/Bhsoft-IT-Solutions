'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { 
  Globe, 
  Layers, 
  ShoppingCart, 
  Bot, 
  Cpu, 
  Workflow, 
  Network, 
  Handshake, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles,
  ExternalLink
} from 'lucide-react';

export default function ServicesSection() {
  const [activeTab, setActiveTab] = useState<'all' | 'web' | 'ai' | 'automation'>('all');

  const services = [
    {
      number: '01',
      id: 'web-development',
      category: 'web',
      title: 'WEB DEVELOPMENT',
      subtitle: 'Custom Website Development',
      description: 'Modern, responsive, SEO-friendly websites designed to establish your digital presence and convert visitors into customers.',
      icon: Globe,
      technologies: ['React.js', 'Next.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'],
      features: ['Sub-second page loading speed', 'Mobile-first responsive architecture', 'Technical SEO built-in', 'Interactive 3D & modern aesthetics'],
      badge: 'High Conversion',
      ctaText: 'Build Custom Website',
    },
    {
      number: '02',
      id: 'fullstack-development',
      category: 'web',
      title: 'FULL-STACK DEVELOPMENT',
      subtitle: 'Custom Web Applications',
      description: 'Build scalable web applications, business dashboards, portals, and platforms tailored to your workflows.',
      icon: Layers,
      technologies: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'PostgreSQL', 'REST APIs'],
      features: ['Custom client & admin portals', 'Role-based access control (RBAC)', 'High-concurrency database design', 'Secure REST & GraphQL APIs'],
      badge: 'Scalable Platform',
      ctaText: 'Build Web Application',
    },
    {
      number: '03',
      id: 'ecommerce-development',
      category: 'web',
      title: 'E-COMMERCE DEVELOPMENT',
      subtitle: 'E-commerce Solutions',
      description: 'Launch online stores with product management, shopping carts, checkout systems, payment integrations, and admin dashboards.',
      icon: ShoppingCart,
      technologies: ['Next.js Commerce', 'Stripe', 'Razorpay', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
      features: ['Lightning-fast product catalog', 'One-click multi-currency checkout', 'Automated inventory & orders', 'Custom admin management dashboard'],
      badge: 'Direct to Consumer',
      ctaText: 'Launch Online Store',
    },
    {
      number: '04',
      id: 'ai-agents',
      category: 'ai',
      title: 'AI AGENTS & CHATBOTS',
      subtitle: 'AI-Powered Business Assistants',
      description: 'Create intelligent AI agents that answer customer questions, qualify leads, assist customers, and automate conversations.',
      icon: Bot,
      technologies: ['OpenAI GPT-4o', 'Claude 3.5 Sonnet', 'Gemini Pro', 'LangChain', 'Pinecone', 'WhatsApp API'],
      features: ['Customer support 24/7 in natural tone', 'Dynamic lead qualification & scoring', 'Custom company knowledge base (RAG)', 'WhatsApp & website live integration'],
      badge: '24/7 Autonomous',
      ctaText: 'Deploy AI Agent',
    },
    {
      number: '05',
      id: 'workflow-automation',
      category: 'automation',
      title: 'AI & WORKFLOW AUTOMATION',
      subtitle: 'Automate Repetitive Business Operations',
      description: 'Connect your business applications and eliminate repetitive manual tasks through intelligent workflows.',
      icon: Cpu,
      technologies: ['n8n', 'API Integrations', 'OpenAI', 'Gemini', 'Webhooks', 'CRM Automation'],
      features: ['Zero-touch cross-tool execution', 'Automated invoice & document generation', 'AI sentiment analysis & data routing', 'Error recovery & retry queues'],
      badge: 'Zero Repetitive Work',
      ctaText: 'Automate Workflows',
    },
    {
      number: '06',
      id: 'business-process-automation',
      category: 'automation',
      title: 'BUSINESS PROCESS AUTOMATION',
      subtitle: 'Smart Business Operations',
      description: 'Automate lead management, follow-ups, notifications, reporting, customer onboarding, and internal business processes.',
      icon: Workflow,
      technologies: ['n8n Orchestration', 'PostgreSQL', 'Meta WhatsApp Cloud', 'Slack / Discord API', 'Email Drip'],
      features: ['Multi-channel lead nurturing', 'Automated client onboarding journeys', 'Real-time team notification triggers', 'Daily/weekly executive performance reports'],
      badge: 'Save 30+ hrs/wk',
      ctaText: 'Streamline Operations',
    },
    {
      number: '07',
      id: 'api-integrations',
      category: 'automation',
      title: 'API & THIRD-PARTY INTEGRATIONS',
      subtitle: 'Connect Your Digital Ecosystem',
      description: 'Integrate payment gateways, CRM systems, WhatsApp APIs, email services, Google APIs, and external platforms.',
      icon: Network,
      technologies: ['Stripe / PayPal / Razorpay', 'HubSpot / Salesforce', 'WhatsApp Cloud API', 'Google Cloud', 'AWS SES'],
      features: ['Seamless payment gateway sync', 'Bi-directional CRM synchronization', 'Official Meta WhatsApp Business Cloud API', 'Custom webhook receivers & transformers'],
      badge: 'Seamless Connectivity',
      ctaText: 'Integrate Your Ecosystem',
    },
    {
      number: '08',
      id: 'white-label-development',
      category: 'web',
      title: 'WHITE-LABEL DEVELOPMENT',
      subtitle: 'Your Development Partner Behind the Scenes',
      description: 'We collaborate with digital agencies, marketing companies, and consultants as a white-label development partner. Your Agency Handles the Client Relationship. BHSoft Handles the Technology.',
      icon: Handshake,
      technologies: ['Website Development', 'React & MERN', 'Web Apps', 'E-commerce', 'AI Agents', 'n8n Automation'],
      features: ['Strict NDA & confidential execution', 'Flexible project or retainer collaboration', 'Zero in-house hiring overhead', 'Behind-the-scenes delivery under your brand'],
      badge: 'Agency Partner',
      ctaText: 'Partner With BHSoft',
      isHighlight: true,
    },
  ];

  const filtered = activeTab === 'all' 
    ? services 
    : services.filter(s => s.category === activeTab || (activeTab === 'web' && s.id === 'white-label-development'));

  return (
    <section id="services" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden">
      {/* Background Ambient Lighting */}
      <div className="ambient-glow top-1/4 -left-32 w-[600px] h-[600px] bg-cyan-600/10 pointer-events-none" />
      <div className="ambient-glow bottom-1/4 -right-32 w-[600px] h-[600px] bg-purple-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>FULL-SPECTRUM DIGITAL CAPABILITIES</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Everything You Need to <span className="text-gradient-cyan-blue">Build, Automate &amp; Scale</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            From your first business website to advanced AI-powered platforms, BHSoft delivers complete digital solutions under one roof.
          </p>

          {/* Quick Filter Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'All 8 Services' },
              { id: 'web', label: 'Web & Full-Stack' },
              { id: 'ai', label: 'AI Agents' },
              { id: 'automation', label: 'Workflow Automation' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                    : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/10'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 8 Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((service) => {
            const Icon = service.icon;
            const isHighlight = service.isHighlight;
            return (
              <div
                key={service.id}
                className={`group relative p-7 rounded-3xl glass-panel flex flex-col justify-between transition-all duration-300 hover:-translate-y-2 ${
                  isHighlight 
                    ? 'border-cyan-500/50 bg-gradient-to-b from-cyan-950/20 to-slate-950/80 shadow-[0_0_30px_rgba(34,211,238,0.15)]' 
                    : 'border-white/10 hover:border-cyan-400/40 hover:shadow-[0_20px_40px_-15px_rgba(34,211,238,0.12)]'
                }`}
              >
                {/* Inner Hover Glow */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Top Bar with Number & Icon */}
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-black font-mono text-slate-600 group-hover:text-cyan-400 transition-colors">
                      {service.number}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-center text-cyan-400 group-hover:scale-110 group-hover:border-cyan-400/50 transition-all shadow-inner">
                      <Icon className="w-6 h-6" />
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/20 inline-block mb-1.5">
                      {service.badge}
                    </span>
                    <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition-colors font-heading">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-blue-400 mt-0.5">
                      {service.subtitle}
                    </p>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-normal">
                    {service.description}
                  </p>

                  {/* Bullet Features */}
                  <div className="space-y-1.5 pt-2 border-t border-white/5">
                    {service.features.map((feat, i) => (
                      <div key={i} className="flex items-center gap-2 text-[11px] text-slate-300 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span className="line-clamp-1">{feat}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tech Badges */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {service.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-400 border border-white/5"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card CTA */}
                <div className="pt-6 border-t border-white/5 relative z-10">
                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold font-mono flex items-center justify-center gap-2 transition-all ${
                      isHighlight
                        ? 'bg-cyan-500 hover:bg-cyan-400 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                        : 'bg-slate-900/80 hover:bg-slate-800 text-slate-200 border border-white/10 hover:border-cyan-400/40'
                    }`}
                  >
                    <span>{service.ctaText}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
