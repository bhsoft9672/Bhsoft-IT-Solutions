'use client';

import React, { useState } from 'react';
import { ArrowRight, CheckCircle2, Loader2, MessageSquare } from 'lucide-react';
import confetti from 'canvas-confetti';
import { SITE_CONFIG } from '@/data/siteConfig';

export default function ContactLeadForm() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    websiteUrl: '',
    service: 'Website Development',
    budget: '$500–$1,500',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) {
      setStatus('error');
      setErrorMessage('Please provide your Full Name and Phone / WhatsApp number.');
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
          email: formData.email || `${formData.phone.replace(/[^0-9]/g, '')}@lead.bhsoft.solutions`,
          business: formData.company || 'Not Specified',
          phone: formData.phone,
          service: formData.service,
          budget: formData.budget,
          message: `[Website: ${formData.websiteUrl || 'None'}] ${formData.message || 'Project consultation request.'}`,
          source: 'Contact Page Form',
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit inquiry.');

      setStatus('success');
      try {
        confetti({ particleCount: 70, spread: 60, origin: { y: 0.65 } });
      } catch {
        // ignore if blocked
      }
    } catch (err: unknown) {
      setStatus('error');
      setErrorMessage(
        err instanceof Error ? err.message : 'Something went wrong. Please contact us via WhatsApp.'
      );
    } finally {
      setLoading(false);
    }
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
    SITE_CONFIG.whatsappMessage
  )}`;

  if (status === 'success') {
    return (
      <div
        className="bg-white border border-[#E5E7EB] rounded-[24px] p-8 sm:p-10 text-center space-y-4"
        style={{ boxShadow: '0 2px 4px rgba(31,41,55,0.04), 0 16px 40px rgba(31,41,55,0.08)' }}
      >
        <div className="w-16 h-16 mx-auto rounded-full bg-[#E8F7F0] text-[#16A34A] flex items-center justify-center">
          <CheckCircle2 className="w-8 h-8" />
        </div>
        <h3 className="text-[24px] font-bold text-[#1F2937]">Thank you! Inquiry received.</h3>
        <p className="text-[15.5px] text-[#64748B] max-w-md mx-auto">
          Our engineering team will review your requirements and get back to you within one working day.
        </p>
        <div className="pt-3 flex flex-wrap justify-center gap-3">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="ib-btn-g">
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp Now</span>
          </a>
          <button type="button" onClick={() => setStatus('idle')} className="ib-btn-s">
            Send Another Message
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="bg-white border border-[#E5E7EB] rounded-[24px] p-6 sm:p-9"
      style={{ boxShadow: '0 2px 4px rgba(31,41,55,0.04), 0 16px 40px rgba(31,41,55,0.08)' }}
    >
      <div className="mb-6">
        <h2 className="text-[22px] font-bold text-[#1F2937]">Tell us about your project</h2>
        <p className="text-[14px] text-[#64748B] mt-1">
          Share your goals and we&apos;ll send a clear roadmap and quotation.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cf-name" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Full Name *
            </label>
            <input
              id="cf-name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="ib-input"
            />
          </div>
          <div>
            <label htmlFor="cf-phone" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Phone / WhatsApp *
            </label>
            <input
              id="cf-phone"
              name="phone"
              type="tel"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="ib-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cf-email" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Business Email
            </label>
            <input
              id="cf-email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="ib-input"
            />
          </div>
          <div>
            <label htmlFor="cf-company" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Company Name
            </label>
            <input
              id="cf-company"
              name="company"
              type="text"
              value={formData.company}
              onChange={handleChange}
              placeholder="Your company"
              className="ib-input"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="cf-service" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Service Required
            </label>
            <select
              id="cf-service"
              name="service"
              value={formData.service}
              onChange={handleChange}
              className="ib-input bg-white"
            >
              <option>Website Development</option>
              <option>E-Commerce Development</option>
              <option>AI Agents &amp; Chatbots</option>
              <option>AI Voice Calling Agent</option>
              <option>n8n Workflow Automation</option>
              <option>WhatsApp Cloud API</option>
              <option>Custom Software / Web App</option>
              <option>White-Label Partnership</option>
              <option>Other</option>
            </select>
          </div>
          <div>
            <label htmlFor="cf-budget" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
              Estimated Budget
            </label>
            <select
              id="cf-budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="ib-input bg-white"
            >
              <option>Under $500 / ₹40K</option>
              <option>$500–$1,500</option>
              <option>$1,500–$3,000</option>
              <option>$3,000–$5,000</option>
              <option>$5,000+</option>
            </select>
          </div>
        </div>

        <div>
          <label htmlFor="cf-website" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
            Current Website (Optional)
          </label>
          <input
            id="cf-website"
            name="websiteUrl"
            type="text"
            value={formData.websiteUrl}
            onChange={handleChange}
            placeholder="https://example.com"
            className="ib-input"
          />
        </div>

        <div>
          <label htmlFor="cf-message" className="block text-[13px] font-semibold text-[#1F2937] mb-1.5">
            Project Details *
          </label>
          <textarea
            id="cf-message"
            name="message"
            rows={4}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us what you're building, key features, or target timeline..."
            className="ib-input resize-none"
          />
        </div>

        {status === 'error' && (
          <div className="p-3 rounded-[10px] bg-red-50 border border-red-200 text-[13px] text-red-700 font-medium">
            {errorMessage}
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
              <span>Sending Inquiry...</span>
            </>
          ) : (
            <>
              <span>Send Project Inquiry</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
