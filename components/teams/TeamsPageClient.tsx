'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, Check } from 'lucide-react';

export default function TeamsPageClient() {
  const [teamSize, setTeamSize] = useState(40);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [preferredMix, setPreferredMix] = useState('Variety Mix (All 3 Flavors)');
  const [sent, setSent] = useState(false);

  const casesPerMonth = useMemo(() => Math.max(2, Math.ceil(teamSize / 4)), [teamSize]);
  const discountPct = useMemo(() => {
    if (teamSize >= 100) return 28;
    if (teamSize >= 40) return 22;
    return 18;
  }, [teamSize]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !email) return;
    setSent(true);
    setCompany('');
    setEmail('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Editorial Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-espresso/12 pb-12">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              STEEPED FOR TEAMS
            </span>
          </div>
          <div className="lg:col-span-8 space-y-5">
            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.4rem] tracking-[-0.025em] leading-[1.01] text-espresso">
              Your office, fully stocked with single-origin cold brew.
            </h1>
            <p className="text-sm sm:text-base text-espresso/75 max-w-[560px] leading-relaxed">
              Built for design studios, engineering teams, gyms, and conferences. Automated monthly case drops with up to 28% wholesale savings and zero invoicing friction.
            </p>
          </div>
        </div>

        {/* 3 Studio Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-3 border-b border-espresso/12 pb-14 gap-8">
          {[
            {
              num: '01',
              title: 'Scheduled Monthly Drops',
              body: 'Predictable cold-chain replenishment delivered directly to your pantry before shelves run dry.',
            },
            {
              num: '02',
              title: 'Custom Flavor Ratios',
              body: 'Mix Original Black, Toasted Vanilla, and Smooth Mocha across cases based on your team’s favorites.',
            },
            {
              num: '03',
              title: 'Complimentary Tasting Kit',
              body: 'Sample a complimentary 6-can flight with your studio leadership before locking in a monthly cadence.',
            },
          ].map((item) => (
            <div key={item.num} className="space-y-3">
              <span className="text-[10px] tracking-[0.14em] uppercase text-crimson">
                {item.num}
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-normal text-espresso">
                {item.title}
              </h2>
              <p className="text-xs sm:text-sm text-espresso/75 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        {/* Calculator + Request Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-8">
            <div className="grid grid-cols-2 gap-3">
              <div className="relative aspect-[16/11] overflow-hidden bg-offwhite">
                <Image
                  src="/images/experience_top.jpg"
                  alt="Studio pantry setup"
                  fill
                  sizes="(max-width: 1024px) 50vw, 340px"
                  className="object-cover"
                />
              </div>
              <div className="relative aspect-[16/11] overflow-hidden bg-offwhite">
                <Image
                  src="/images/experience_bottom_left.jpg"
                  alt="Cold brew service"
                  fill
                  sizes="(max-width: 1024px) 50vw, 340px"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="p-7 border border-espresso/15 bg-offwhite/60 space-y-5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
                  TEAM HEADCOUNT ESTIMATOR
                </span>
                <span className="font-medium text-espresso">{teamSize} people</span>
              </div>

              <input
                type="range"
                min={10}
                max={250}
                step={5}
                value={teamSize}
                onChange={(e) => setTeamSize(Number(e.target.value))}
                aria-label="Team headcount"
                className="w-full accent-[#c10017] cursor-pointer"
              />

              <div className="grid grid-cols-2 gap-4 pt-3 border-t border-espresso/12">
                <div>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-espresso/55">
                    RECOMMENDED VOLUME
                  </p>
                  <p className="font-serif text-3xl text-espresso mt-1">
                    {casesPerMonth} cases / mo
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-[0.12em] uppercase text-espresso/55">
                    WHOLESALE RATE
                  </p>
                  <p className="font-serif text-3xl text-crimson mt-1">
                    {discountPct}% off
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 border border-espresso/15 bg-paper p-7 sm:p-10 space-y-6">
            <div className="space-y-1">
              <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                OFFICE &amp; EVENT INQUIRY
              </span>
              <h2 className="font-serif text-3xl font-normal text-espresso">
                Request your tasting drop
              </h2>
            </div>

            {sent ? (
              <div className="py-12 text-center space-y-2 border border-espresso/15 bg-offwhite">
                <div className="w-9 h-9 bg-espresso text-paper flex items-center justify-center mx-auto">
                  <Check className="w-4 h-4" />
                </div>
                <p className="font-serif text-2xl text-espresso">Received.</p>
                <p className="text-xs text-espresso/70 max-w-[300px] mx-auto">
                  Our wholesale team will dispatch your tasting kit and {discountPct}% tier sheet within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                    Company or Studio
                  </label>
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder="Studio Name"
                    className="w-full px-3.5 py-3 bg-offwhite border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                    Work Email
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ops@yourstudio.com"
                    className="w-full px-3.5 py-3 bg-offwhite border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                  />
                </div>

                <div>
                  <label className="block text-[11px] uppercase tracking-[0.1em] text-espresso/60 mb-2">
                    Preferred Flavor Mix
                  </label>
                  <select
                    value={preferredMix}
                    onChange={(e) => setPreferredMix(e.target.value)}
                    className="w-full px-3.5 py-3 bg-offwhite border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso"
                  >
                    <option>Variety Mix (All 3 Flavors)</option>
                    <option>Mostly Original Black</option>
                    <option>Original Black + Toasted Vanilla</option>
                    <option>Smooth Mocha + Toasted Vanilla</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 bg-espresso hover:bg-crimson text-paper text-xs tracking-[0.06em] uppercase inline-flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
                >
                  <span>Request Sample Kit ({casesPerMonth} Cases Est.)</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
