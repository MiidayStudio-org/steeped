'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/coffeeData';

export default function FaqSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const previewItems = FAQ_ITEMS.slice(0, 4);

  return (
    <section
      id="faq"
      className="w-full py-20 sm:py-28 bg-warmgrey/45 text-espresso border-t border-espresso/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left 4-Col Editorial Header matching 3 PRODUCTS grid */}
        <div className="lg:col-span-4 space-y-5">
          <span className="block text-[10px] tracking-[0.14em] uppercase text-espresso/60">
            FAQ
          </span>
          <h2 className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.04] text-espresso">
            Some answers
          </h2>
          <p className="text-xs sm:text-sm text-espresso/70 leading-relaxed max-w-[280px]">
            Everything you need to know about cold extraction, caffeine, and monthly drops.
          </p>
          <div className="flex items-center gap-5 text-xs">
            <Link
              href="/faq"
              className="text-espresso underline underline-offset-4 hover:text-crimson transition-colors"
            >
              View all FAQ
            </Link>
            <Link
              href="/contact"
              className="text-espresso/75 underline underline-offset-4 hover:text-crimson transition-colors"
            >
              Get in touch
            </Link>
          </div>
        </div>

        {/* Right 8-Col Clean Hairline Accordion */}
        <div className="lg:col-span-8 divide-y divide-espresso/15 border-y border-espresso/15">
          {previewItems.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                >
                  <span className="font-serif text-xl sm:text-2xl font-normal text-espresso group-hover:text-crimson transition-colors">
                    {item.q}
                  </span>
                  <span className="text-espresso/75 shrink-0">
                    {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                  </span>
                </button>
                {isOpen && (
                  <p className="pt-3 pr-10 text-xs sm:text-sm text-espresso/75 leading-relaxed max-w-[660px]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
