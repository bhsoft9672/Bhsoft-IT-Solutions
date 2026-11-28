'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, Sparkles, MessageSquare, Phone, Mail, MapPin, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function ContactLeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    websiteUrl: '',
    phone: '',
    service: 'Website Development',
    budget: '$1,000–$3,000',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your Full Name and Business Email.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setErrorMessage('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          business: formData.company || 'Not Specified',
          phone: formData.phone || 'Provided via form',
          service: formData.service,
          budget: formData.budget,
          message: `[Website: ${formData.websiteUrl || 'None'}] ${formData.message}`,
          source: 'Website Contact Form',
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to submit inquiry');
      }

      setStatus('success');
      try {
        confetti({
          particleCount: 90,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch {
        // Ignore confetti if blocked
      }
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(err instanceof Error ? err.message : 'Something went wrong. Please connect with us directly via WhatsApp.');
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent('Hi BHSoft, I am contacting you regarding a new project inquiry.')}`;

  return (
    <section id="contact" className="relative py-28 sm:py-36 bg-[#070B14] overflow-hidden border-t border-white/5">
      {/* Ambient Lighting */}
      <div className="ambient-glow -top-32 left-1/3 w-[700px] h-[700px] bg-cyan-600/10 pointer-events-none" />
      <div className="ambient-glow -bottom-32 right-1/4 w-[700px] h-[700px] bg-purple-600/15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>START A CONVERSATION</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading">
            Let&apos;s Discuss <span className="text-gradient-cyan-blue">Your Next Project</span>.
          </h2>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal">
            Tell us what you&apos;re planning to build. Our team will review your requirements and get back to you within 24 business hours.
          </p>
        </div>

        {/* 2-Column Contact Container: Direct Contact Info + Interactive Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Official Contact Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="p-8 rounded-3xl glass-panel border border-white/10 space-y-6">
              <h3 className="text-2xl font-bold text-white font-heading">
                Direct Engineering Desk
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Connect with our team directly for immediate project assessments, technical consultations, or urgent white-label agency staffing.
              </p>

              <div className="space-y-4 pt-2">
                {/* Official Email */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Official Business Email</div>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="text-sm font-semibold text-white hover:text-cyan-400 transition-colors">
                      {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>

                {/* WhatsApp Support */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Instant WhatsApp Support</div>
                    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-semibold text-white hover:text-emerald-400 transition-colors">
                      {SITE_CONFIG.whatsappNumber}
                    </a>
                  </div>
                </div>

                {/* Direct Phone */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Direct Phone Line</div>
                    <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="text-sm font-semibold text-white hover:text-purple-400 transition-colors">
                      {SITE_CONFIG.phone}
                    </a>
                  </div>
                </div>

                {/* Headquarters Location */}
                <div className="flex items-start gap-3.5 p-3.5 rounded-2xl bg-slate-900/80 border border-white/5">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-slate-400 font-bold">Headquarters &amp; Global Delivery</div>
                    <div className="text-sm font-semibold text-white">{SITE_CONFIG.location}</div>
                  </div>
                </div>
              </div>

              {/* Guarantees */}
              <div className="pt-4 border-t border-white/5 space-y-2 text-xs font-mono text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-cyan-400" />
                  <span>Strict Non-Disclosure (NDA) Guaranteed</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span>Sub-24h Technical Roadmap &amp; Quote</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-white/10 relative">
              {status === 'success' ? (
                <div className="py-14 text-center space-y-4">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-cyan-500/20 border border-cyan-400/50 flex items-center justify-center text-cyan-300 shadow-[0_0_30px_rgba(34,211,238,0.3)]">
                    <CheckCircle2 className="w-9 h-9" />
                  </div>
                  <h3 className="text-2xl font-black text-white font-heading">Consultation Request Received!</h3>
                  <p className="text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-cyan-400 font-bold">{formData.name}</span>. An engineer from BHSoft will review your requirements and reply to <span className="text-white font-mono">{formData.email}</span> within 24 hours.
                  </p>
                  <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`Hi BHSoft, I just submitted an inquiry for ${formData.company || 'my project'}.`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-6 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold font-mono uppercase tracking-wider transition-colors shadow-md"
                    >
                      Fast-Track via WhatsApp →
                    </a>
                    <button
                      onClick={() => {
                        setStatus('idle');
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          websiteUrl: '',
                          phone: '',
                          service: 'Website Development',
                          budget: '$1,000–$3,000',
                          message: '',
                        });
                      }}
                      className="px-4 py-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  {status === 'error' && (
                    <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  {/* Row 1: Full Name & Business Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        required
                        placeholder="e.g. Alex Morgan"
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Business Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="e.g. alex@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 2: Company Name & Website URL */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Company Name
                      </label>
                      <input
                        type="text"
                        name="company"
                        placeholder="e.g. Apex Dynamics Ltd"
                        value={formData.company}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Website URL (Optional)
                      </label>
                      <input
                        type="url"
                        name="websiteUrl"
                        placeholder="https://example.com"
                        value={formData.websiteUrl}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Row 3: Service Required & Project Budget */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Service Required *
                      </label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                      >
                        <option value="Website Development">Website Development</option>
                        <option value="Full-Stack Development">Full-Stack Development</option>
                        <option value="E-commerce Development">E-commerce Development</option>
                        <option value="AI Agents & Chatbots">AI Agents &amp; Chatbots</option>
                        <option value="AI Workflow Automation">AI Workflow Automation</option>
                        <option value="API Integrations">API Integrations</option>
                        <option value="White-Label Partnership">White-Label Partnership</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                        Project Budget *
                      </label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm focus:outline-none focus:border-cyan-400 transition-colors"
                      >
                        <option value="Under $500">Under $500</option>
                        <option value="$500–$1,000">$500–$1,000</option>
                        <option value="$1,000–$3,000">$1,000–$3,000</option>
                        <option value="$3,000–$5,000">$3,000–$5,000</option>
                        <option value="$5,000+">$5,000+</option>
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label className="block text-xs font-mono font-bold uppercase text-slate-300 mb-1.5">
                      Project Details *
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      required
                      placeholder="Describe your project, main objectives, timeline, or problems you are looking to solve..."
                      value={formData.message}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/90 border border-white/10 text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
                    />
                  </div>

                  {/* Submit CTA */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-500 hover:from-blue-500 hover:to-cyan-400 text-slate-950 font-black text-xs sm:text-sm uppercase tracking-wider font-mono transition-all shadow-[0_0_30px_rgba(34,211,238,0.3)] hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                        <span>Transmitting Requirements...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4 text-slate-950" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
