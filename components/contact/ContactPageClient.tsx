'use client';

import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function ContactPageClient() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) return;
    setSent(true);
    setName('');
    setEmail('');
    setMessage('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-espresso/12 pb-12">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              CONTACT
            </span>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.025em] leading-[1.02] text-espresso">
              Get in touch with Steeped.
            </h1>
            <p className="text-sm text-espresso/75 max-w-[520px] leading-relaxed">
              Questions about your subscription, cold-chain delivery, conference orders, or wholesale partnerships—we reply within one business day.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-4 divide-y divide-espresso/12 border-y border-espresso/12 text-xs">
            <div className="py-5 space-y-1">
              <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                CUSTOMER CONCIERGE
              </p>
              <a
                href="mailto:hello@steepedcoffee.co"
                className="text-sm text-espresso hover:text-crimson transition-colors"
              >
                hello@steepedcoffee.co
              </a>
            </div>
            <div className="py-5 space-y-1">
              <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                WHOLESALE &amp; EVENTS
              </p>
              <a
                href="mailto:teams@steepedcoffee.co"
                className="text-sm text-espresso hover:text-crimson transition-colors"
              >
                teams@steepedcoffee.co
              </a>
            </div>
            <div className="py-5 space-y-1">
              <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                HOURS
              </p>
              <p className="text-sm text-espresso/80">Mon – Fri, 9:00 AM – 6:00 PM EST</p>
            </div>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-espresso/15 bg-offwhite/45 p-7 sm:p-10">
              {sent ? (
                <div className="py-12 text-center space-y-2">
                  <div className="w-10 h-10 bg-espresso text-paper flex items-center justify-center mx-auto">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="font-serif text-3xl text-espresso">Message received.</p>
                  <p className="text-xs text-espresso/70">
                    Thanks for reaching out. Our team will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                        Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full px-3.5 py-3 bg-paper border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@domain.com"
                        className="w-full px-3.5 py-3 bg-paper border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                      Topic
                    </label>
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="w-full px-3.5 py-3 bg-paper border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                    >
                      <option>General Inquiry</option>
                      <option>Subscription Support</option>
                      <option>Office / Wholesale</option>
                      <option>Events &amp; Conferences</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                      Message
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we help?"
                      className="w-full px-3.5 py-3 bg-paper border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3.5 bg-espresso hover:bg-crimson text-paper text-xs tracking-[0.06em] uppercase inline-flex items-center gap-2 transition-colors duration-300 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
