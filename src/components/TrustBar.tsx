'use client';

import React from 'react';
import { 
  Bot, 
  Workflow, 
  Globe, 
  Smartphone, 
  Cloud, 
  Users, 
  Network, 
  Database,
  Cpu,
  Handshake
} from 'lucide-react';

const BADGES = [
  { name: 'WEB DEVELOPMENT', icon: Globe },
  { name: 'FULL-STACK APPS', icon: Database },
  { name: 'E-COMMERCE ENGINES', icon: Smartphone },
  { name: 'AI AGENTS & CHATBOTS', icon: Bot },
  { name: 'WORKFLOW AUTOMATION', icon: Workflow },
  { name: 'N8N PIPELINES', icon: Cpu },
  { name: 'API INTEGRATIONS', icon: Network },
  { name: 'WHITE-LABEL AGENCY PARTNER', icon: Handshake },
  { name: 'CLOUD & DEVOPS', icon: Cloud },
];

export default function TrustBar() {
  return (
    <div className="relative py-8 bg-[#0D1424]/60 backdrop-blur-xl border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <span className="text-[11px] font-mono tracking-widest uppercase text-slate-400 font-bold">
          DIGITAL INNOVATION • INTELLIGENT AUTOMATION • REAL GROWTH
        </span>
      </div>

      {/* Marquee loop */}
      <div className="flex overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-6 shrink-0">
          {[...BADGES, ...BADGES].map((badge, idx) => {
            const Icon = badge.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-900/80 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-400/40 transition-colors whitespace-nowrap shadow-xs"
              >
                <Icon className="w-4 h-4 text-cyan-400" />
                <span className="text-xs font-mono font-bold tracking-wider">{badge.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
