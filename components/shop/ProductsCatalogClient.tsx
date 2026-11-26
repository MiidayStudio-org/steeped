'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { COFFEE_FLAVORS, CoffeeFlavor } from '@/lib/coffeeData';
import { useCart } from '@/components/cart/CartContext';
import CanVisual from '@/components/hero/CanVisual';

export default function ProductsCatalogClient() {
  const { addItem } = useCart();
  const [purchaseType, setPurchaseType] = useState<'subscribe' | 'one-time'>('subscribe');
  const [packCount, setPackCount] = useState<6 | 12 | 24>(12);
  const [filter, setFilter] = useState<'all' | 'single' | 'flight'>('all');

  const packMultiplier = packCount === 6 ? 0.56 : packCount === 12 ? 1 : 1.85;

  const computePrice = (flavor: CoffeeFlavor) => {
    const base = flavor.price * packMultiplier;
    return purchaseType === 'subscribe' ? base * 0.85 : base;
  };

  const filtered = COFFEE_FLAVORS.filter((f) => {
    if (filter === 'single') return f.id !== 'variety-pack';
    if (filter === 'flight') return f.id === 'variety-pack';
    return true;
  });

  const handleAdd = (flavor: CoffeeFlavor) => {
    const unitPrice = Number(computePrice(flavor).toFixed(2));
    addItem({
      key: `${flavor.id}::${packCount}-pack::${purchaseType}`,
      productId: flavor.id,
      name: flavor.name,
      packLabel: `355ml • ${packCount} Pack`,
      frequencyLabel:
        purchaseType === 'subscribe' ? 'Monthly Subscription (-15%)' : 'One-Time Purchase',
      unitPrice,
      accentColor: flavor.accentColor,
      image: flavor.image,
      isSubscription: purchaseType === 'subscribe',
    });
  };

  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Editorial Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-espresso/12 pb-12">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              SHOP ALL ({COFFEE_FLAVORS.length})
            </span>
          </div>

          <div className="lg:col-span-8 space-y-7">
            <h1 className="font-serif font-normal text-4xl sm:text-6xl lg:text-[4.2rem] tracking-[-0.025em] leading-[1.02] text-espresso">
              Single-origin cold brew, engineered for steady clarity.
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
              {/* Filter Tabs */}
              <div className="flex flex-wrap items-center gap-5 text-xs">
                {[
                  { id: 'all', label: 'All Brews' },
                  { id: 'single', label: 'Single Flavors' },
                  { id: 'flight', label: 'Variety Flight' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setFilter(tab.id as 'all' | 'single' | 'flight')}
                    className={`pb-1 border-b transition-colors cursor-pointer ${
                      filter === tab.id
                        ? 'border-espresso text-espresso font-medium'
                        : 'border-transparent text-espresso/50 hover:text-espresso'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Pack Size & Cadence */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="inline-flex border border-espresso/15 bg-offwhite">
                  {([6, 12, 24] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setPackCount(sz)}
                      className={`px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                        packCount === sz
                          ? 'bg-espresso text-paper'
                          : 'text-espresso/70 hover:text-espresso'
                      }`}
                    >
                      {sz} Pack
                    </button>
                  ))}
                </div>

                <div className="inline-flex border border-espresso/15 bg-offwhite">
                  <button
                    type="button"
                    onClick={() => setPurchaseType('subscribe')}
                    className={`px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      purchaseType === 'subscribe'
                        ? 'bg-espresso text-paper'
                        : 'text-espresso/70 hover:text-espresso'
                    }`}
                  >
                    Subscribe -15%
                  </button>
                  <button
                    type="button"
                    onClick={() => setPurchaseType('one-time')}
                    className={`px-3.5 py-1.5 text-xs transition-colors cursor-pointer ${
                      purchaseType === 'one-time'
                        ? 'bg-espresso text-paper'
                        : 'text-espresso/70 hover:text-espresso'
                    }`}
                  >
                    One-Time
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2-Column Editorial Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((flavor) => {
            const finalPrice = computePrice(flavor);
            return (
              <article
                key={flavor.id}
                className="group border border-espresso/12 bg-offwhite/50 flex flex-col justify-between"
              >
                <Link
                  href={`/products/${flavor.id}`}
                  className="relative w-full aspect-[4/3.6] overflow-hidden flex flex-col items-center justify-end"
                  style={{
                    background:
                      'linear-gradient(180deg, #e5e2dd 0%, #d4cfc8 78%, #dfdbd6 78.2%, #ebe9e5 100%)',
                  }}
                >
                  <div className="relative z-10 w-full flex flex-col items-center group-hover:-translate-y-1 transition-transform duration-500">
                    {flavor.id === 'variety-pack' ? (
                      <div className="relative flex items-end justify-center w-[70%]">
                        <CanVisual
                          flavor={COFFEE_FLAVORS[1]}
                          tight
                          className="w-[46%] h-auto -mr-[18%] opacity-95"
                        />
                        <CanVisual
                          flavor={COFFEE_FLAVORS[0]}
                          tight
                          className="w-[50%] h-auto z-10"
                        />
                        <CanVisual
                          flavor={COFFEE_FLAVORS[2]}
                          tight
                          className="w-[46%] h-auto -ml-[18%] opacity-95"
                        />
                      </div>
                    ) : (
                      <div className="w-[38%]">
                        <CanVisual flavor={flavor} tight className="w-full h-auto block" />
                      </div>
                    )}
                    <div className="w-[32%] h-2 -mt-1 bg-black/30 blur-[3px] rounded-full" />
                  </div>

                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative w-full h-[22%] overflow-hidden flex justify-center -mt-1 opacity-30"
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
                    }}
                  >
                    {flavor.id === 'variety-pack' ? (
                      <div className="relative flex items-start justify-center w-[70%]">
                        <CanVisual
                          flavor={COFFEE_FLAVORS[1]}
                          tight
                          noShadow
                          className="w-[46%] h-auto -mr-[18%] -scale-y-100"
                        />
                        <CanVisual
                          flavor={COFFEE_FLAVORS[0]}
                          tight
                          noShadow
                          className="w-[50%] h-auto -scale-y-100 z-10"
                        />
                        <CanVisual
                          flavor={COFFEE_FLAVORS[2]}
                          tight
                          noShadow
                          className="w-[46%] h-auto -ml-[18%] -scale-y-100"
                        />
                      </div>
                    ) : (
                      <div className="w-[38%]">
                        <CanVisual
                          flavor={flavor}
                          tight
                          noShadow
                          className="w-full h-auto -scale-y-100 block"
                        />
                      </div>
                    )}
                  </div>
                </Link>

                <div className="p-6 sm:p-8 space-y-5 bg-paper border-t border-espresso/10">
                  <div className="flex items-baseline justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                        {flavor.origin} · {flavor.caffeineMg}mg Caffeine
                      </p>
                      <Link href={`/products/${flavor.id}`}>
                        <h2 className="font-serif text-3xl font-normal text-espresso mt-1 hover:text-crimson transition-colors">
                          {flavor.name}
                        </h2>
                      </Link>
                    </div>
                    <span className="text-lg text-espresso">${finalPrice.toFixed(2)}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-espresso/75 leading-relaxed">
                    {flavor.description}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-espresso/10">
                    <Link
                      href={`/products/${flavor.id}`}
                      className="text-xs text-espresso/75 hover:text-espresso underline underline-offset-4 inline-flex items-center gap-1.5"
                    >
                      <span>View details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleAdd(flavor)}
                      className="px-5 py-2.5 bg-espresso hover:bg-crimson text-paper text-xs tracking-[0.04em] transition-colors cursor-pointer"
                    >
                      Add {packCount}-Pack — ${finalPrice.toFixed(2)}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
