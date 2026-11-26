'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '@/lib/coffeeData';

const CATEGORIES = [
  'All',
  'Cold Brew & Craft',
  'Subscriptions & Orders',
  'Shipping & Storage',
  'Wholesale & Teams',
];

export default function FaqPageClient() {
  const [activeCat, setActiveCat] = useState('All');
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const visible =
    activeCat === 'All'
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === activeCat);

  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-espresso/12 pb-12">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              FAQ
            </span>
          </div>
          <div className="lg:col-span-8 space-y-6">
            <h1 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.025em] leading-[1.02] text-espresso">
              Some answers
            </h1>
            <div className="flex flex-wrap gap-4 text-xs">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setActiveCat(cat);
                    setOpenIdx(0);
                  }}
                  className={`pb-1 border-b transition-colors cursor-pointer ${
                    activeCat === cat
                      ? 'border-espresso text-espresso font-medium'
                      : 'border-transparent text-espresso/50 hover:text-espresso'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-sm text-espresso/75 leading-relaxed max-w-[280px]">
              Still have a question about ingredients, shipping, or team accounts?
            </p>
            <Link
              href="/contact"
              className="inline-block text-xs text-espresso underline underline-offset-4 hover:text-crimson"
            >
              Contact support →
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-espresso/15 border-y border-espresso/15">
            {visible.map((item, idx) => {
              const isOpen = openIdx === idx;
              return (
                <div key={item.q} className="py-6">
                  <button
                    type="button"
                    onClick={() => setOpenIdx(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-6 text-left cursor-pointer group"
                  >
                    <div>
                      <span className="block text-[10px] tracking-[0.12em] uppercase text-espresso/45 mb-1">
                        {item.category}
                      </span>
                      <span className="font-serif text-2xl font-normal text-espresso group-hover:text-crimson transition-colors">
                        {item.q}
                      </span>
                    </div>
                    <span className="text-espresso/75 shrink-0">
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                  {isOpen && (
                    <p className="pt-3 pr-10 text-sm text-espresso/75 leading-relaxed max-w-[660px]">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
