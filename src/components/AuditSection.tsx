'use client';

import React, { useState } from 'react';
import { ArrowRight, Zap, Search, Bot, ShieldCheck, CheckCircle2, Loader2 } from 'lucide-react';

export default function AuditSection() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    businessType: 'Business / Services',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.email.trim()) {
      setStatus('error');
      setErrorMsg('Please fill in your name, email, and phone number.');
      return;
    }

    setLoading(true);
    setStatus('idle');
    setErrorMsg('');

    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          phone: form.phone,
          business: form.businessType,
          service: 'Free Website & Automation Audit',
          message: `[Website: ${form.website || 'Not provided'}] ${form.message || 'Requested free website and automation audit.'}`,
          source: 'Homepage Audit Form',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not submit audit request.');
      setStatus('success');
      setForm({
        name: '',
        email: '',
        phone: '',
        website: '',
        businessType: 'Business / Services',
        message: '',
      });
    } catch (err: unknown) {
      setStatus('error');
      setErrorMsg(err instanceof Error ? err.message : 'Something went wrong. Please try WhatsApp instead.');
    } finally {
      setLoading(false);
    }
  };

  const bullets = [
    { label: 'Speed & Core Web Vitals', desc: 'Pinpoint render blockers, heavy images & layout shifts', icon: Zap },
    { label: 'SEO & indexing issues', desc: 'Schema, metadata, crawl errors & mobile usability', icon: Search },
    { label: 'AI & automation gaps', desc: 'Find manual tasks AI agents or n8n can automate', icon: Bot },
    { label: 'Security & UX review', desc: 'Check SSL, lead capture friction & conversion clarity', icon: ShieldCheck },
  ];

  return (
    <section id="audit" className="py-20 sm:py-28 bg-white">
      <div className="ib-wrap">
        <div
          className="rounded-[24px] border border-[#E5E7EB] p-6 sm:p-10 lg:p-14"
          style={{
            background: 'linear-gradient(110deg, #EFF6FF 0%, #FFFFFF 48%, #ECFEFF 100%)',
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.08fr] gap-10 lg:gap-14 items-center">
            {/* Left Copy & 4 Orange-Icon Bullets */}
            <div className="space-y-6">
              <div className="space-y-3">
                <span className="ib-kicker ib-kicker-g">Free website audit</span>
                <h2
                  className="font-bold text-[#0F172A] tracking-[-0.03em] leading-[1.14]"
                  style={{ fontSize: 'clamp(28px, 3.2vw, 42px)' }}
                >
                  Not sure what&apos;s holding your website back?
                </h2>
                <p className="text-[16px] text-[#64748B] leading-[1.65] max-w-lg">
                  Get a practical review of your site speed, SEO, conversion flow, and automation opportunities — sent by our engineers within one working day.
                </p>
              </div>

              <div className="space-y-4">
                {bullets.map((b) => {
                  const Icon = b.icon;
                  return (
                    <div key={b.label} className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-[10px] bg-white border border-[#BFDBFE] text-[#0B5FFF] flex items-center justify-center shrink-0 shadow-xs">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="text-[15.5px] font-bold text-[#0F172A]">{b.label}</div>
                        <div className="text-[13.5px] text-[#64748B]">{b.desc}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Elevated White Form Card */}
            <div
              className="bg-white border border-[#E5E7EB] rounded-[24px] p-6 sm:p-8"
              style={{ boxShadow: '0 2px 4px rgba(31,41,55,0.05), 0 18px 42px rgba(31,41,55,0.08)' }}
            >
              {status === 'success' ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#ECFEFF] text-[#0284C7] flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-[22px] font-bold text-[#0F172A]">Audit Request Received!</h3>
                  <p className="text-[15px] text-[#64748B] max-w-sm mx-auto">
                    Thank you! Our team will review your website and reply within one working day with practical recommendations.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="ib-btn-s mt-2"
                  >
                    Submit Another Website
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="audit-name" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                        Name *
                      </label>
                      <input
                        id="audit-name"
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Your full name"
                        className="ib-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="audit-email" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                        Email *
                      </label>
                      <input
                        id="audit-email"
                        type="email"
                        required
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        placeholder="you@company.com"
                        className="ib-input"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="audit-phone" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        id="audit-phone"
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="+91 98765 43210"
                        className="ib-input"
                      />
                    </div>
                    <div>
                      <label htmlFor="audit-url" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                        Website URL
                      </label>
                      <input
                        id="audit-url"
                        type="text"
                        value={form.website}
                        onChange={(e) => setForm({ ...form, website: e.target.value })}
                        placeholder="https://yourbusiness.com"
                        className="ib-input"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="audit-type" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                      Business type *
                    </label>
                    <select
                      id="audit-type"
                      value={form.businessType}
                      onChange={(e) => setForm({ ...form, businessType: e.target.value })}
                      className="ib-input bg-white"
                    >
                      <option>Business / Services</option>
                      <option>E-Commerce / Retail</option>
                      <option>Healthcare &amp; Clinics</option>
                      <option>Real Estate</option>
                      <option>Restaurants &amp; Hospitality</option>
                      <option>Digital Agency (White-Label)</option>
                      <option>Education / EdTech</option>
                      <option>Startup / SaaS</option>
                      <option>Other</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="audit-msg" className="block text-[13px] font-semibold text-[#0F172A] mb-1.5">
                      What would you like reviewed?
                    </label>
                    <textarea
                      id="audit-msg"
                      rows={3}
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Website speed, SEO ranking, WhatsApp chatbot, AI calling agent..."
                      className="ib-input resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
                      {errorMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="ib-btn-p w-full !py-3.5 disabled:opacity-70"
                  >
                    {loading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Submitting...</span>
                      </>
                    ) : (
                      <>
                        <span>Request Free Audit</span>
                        <ArrowRight className="w-4 h-4" />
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
