'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { COFFEE_FLAVORS, CoffeeFlavor } from '@/lib/coffeeData';
import { useCart } from '@/components/cart/CartContext';
import CanVisual from '@/components/hero/CanVisual';
import CoffeeCan3D from '@/components/hero/CoffeeCan3D';

interface ProductDetailClientProps {
  flavor: CoffeeFlavor;
}

export default function ProductDetailClient({ flavor }: ProductDetailClientProps) {
  const { addItem } = useCart();
  const [viewMode, setViewMode] = useState<'studio' | '3d'>('studio');
  const [packCount, setPackCount] = useState<6 | 12 | 24>(12);
  const [cadence, setCadence] = useState<'monthly' | 'biweekly' | 'one-time'>('monthly');

  const packMultiplier = packCount === 6 ? 0.56 : packCount === 12 ? 1 : 1.85;
  const isSubscription = cadence !== 'one-time';
  const discount = isSubscription ? 0.85 : 1;

  const finalPrice = useMemo(
    () => Number((flavor.price * packMultiplier * discount).toFixed(2)),
    [flavor.price, packMultiplier, discount]
  );

  const perCanPrice = useMemo(
    () => (finalPrice / packCount).toFixed(2),
    [finalPrice, packCount]
  );

  const relatedFlavors = useMemo(
    () => COFFEE_FLAVORS.filter((f) => f.id !== flavor.id).slice(0, 3),
    [flavor.id]
  );

  const handleAddToCart = () => {
    addItem({
      key: `${flavor.id}::${packCount}-pack::${cadence}`,
      productId: flavor.id,
      name: flavor.name,
      packLabel: `355ml • ${packCount} Pack`,
      frequencyLabel:
        cadence === 'monthly'
          ? 'Monthly Subscription (-15%)'
          : cadence === 'biweekly'
          ? 'Every 2 Weeks (-15%)'
          : 'One-Time Purchase',
      unitPrice: finalPrice,
      accentColor: flavor.accentColor,
      image: flavor.image,
      isSubscription,
    });
  };

  return (
    <main className="pt-28 sm:pt-32 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-20">
        {/* Breadcrumb */}
        <div className="flex items-center justify-between border-b border-espresso/12 pb-4 text-xs text-espresso/60">
          <Link
            href="/products"
            className="inline-flex items-center gap-2 hover:text-espresso transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to all cold brews</span>
          </Link>
          <span>{flavor.origin}</span>
        </div>

        {/* Main 2-Column PDP Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Sticky Stage (Studio View or Interactive 3D WebGL Can) */}
          <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
            <div
              className="relative w-full aspect-[4/4.2] overflow-hidden flex flex-col items-center justify-end"
              style={{
                background:
                  viewMode === '3d'
                    ? flavor.heroGradient
                    : 'linear-gradient(180deg, #e5e2dd 0%, #d4cfc8 78%, #dfdbd6 78.2%, #ebe9e5 100%)',
              }}
            >
              {viewMode === '3d' ? (
                <div className="w-full h-full">
                  <CoffeeCan3D flavor={flavor} />
                </div>
              ) : (
                <>
                  <div className="relative z-10 w-full flex flex-col items-center">
                    {flavor.id === 'variety-pack' ? (
                      <div className="relative flex items-end justify-center w-[74%]">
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
                      <div className="w-[42%]">
                        <CanVisual flavor={flavor} tight className="w-full h-auto block" />
                      </div>
                    )}
                    <div className="w-[34%] h-2 -mt-1 bg-black/35 blur-[3px] rounded-full" />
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
                      <div className="relative flex items-start justify-center w-[74%]">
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
                      <div className="w-[42%]">
                        <CanVisual
                          flavor={flavor}
                          tight
                          noShadow
                          className="w-full h-auto -scale-y-100 block"
                        />
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* View Toggle */}
            <div className="flex items-center justify-between text-xs">
              <div className="inline-flex border border-espresso/15 bg-offwhite">
                <button
                  type="button"
                  onClick={() => setViewMode('studio')}
                  className={`px-4 py-2 transition-colors cursor-pointer ${
                    viewMode === 'studio'
                      ? 'bg-espresso text-paper'
                      : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  Studio View
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('3d')}
                  className={`px-4 py-2 transition-colors cursor-pointer ${
                    viewMode === '3d'
                      ? 'bg-espresso text-paper'
                      : 'text-espresso/70 hover:text-espresso'
                  }`}
                >
                  Interactive 3D Can
                </button>
              </div>
              <span className="text-espresso/55">
                {viewMode === '3d' ? 'Drag to spin 360°' : '355ml Aluminum Can'}
              </span>
            </div>
          </div>

          {/* Right Configurator & Specs */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-3 border-b border-espresso/12 pb-6">
              <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
                {flavor.serifAccent}
              </p>
              <div className="flex items-baseline justify-between gap-4">
                <h1 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.02em] text-espresso">
                  {flavor.name}
                </h1>
                <span className="text-2xl font-normal text-espresso">
                  ${finalPrice.toFixed(2)}
                </span>
              </div>
              <p className="text-sm text-espresso/75 leading-relaxed pt-1">
                {flavor.longDescription}
              </p>

              <div className="flex flex-wrap gap-2 pt-2">
                {flavor.tastingNotes.map((note) => (
                  <span
                    key={note}
                    className="px-3 py-1 bg-offwhite border border-espresso/12 text-[11px] text-espresso/80"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            {/* Pack Volume */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
                  SELECT PACK SIZE
                </span>
                <span className="text-espresso/65">${perCanPrice} / can</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {([6, 12, 24] as const).map((sz) => (
                  <button
                    key={sz}
                    type="button"
                    onClick={() => setPackCount(sz)}
                    className={`py-3.5 border text-xs transition-colors cursor-pointer ${
                      packCount === sz
                        ? 'bg-espresso text-paper border-espresso'
                        : 'bg-paper text-espresso border-espresso/20 hover:border-espresso'
                    }`}
                  >
                    {sz} Pack
                  </button>
                ))}
              </div>
            </div>

            {/* Cadence */}
            <div className="space-y-3">
              <span className="block text-[10px] tracking-[0.14em] uppercase text-espresso/60">
                DELIVERY FREQUENCY
              </span>
              <div className="space-y-2">
                {[
                  { id: 'monthly', label: 'Deliver every month', tag: 'Save 15%' },
                  { id: 'biweekly', label: 'Deliver every 2 weeks', tag: 'Save 15%' },
                  { id: 'one-time', label: 'One-time purchase', tag: '' },
                ].map((opt) => {
                  const active = cadence === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setCadence(opt.id as 'monthly' | 'biweekly' | 'one-time')
                      }
                      className={`w-full p-4 border flex items-center justify-between text-xs transition-colors cursor-pointer ${
                        active
                          ? 'border-espresso bg-offwhite'
                          : 'border-espresso/15 bg-paper hover:border-espresso/40'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`w-4 h-4 border flex items-center justify-center ${
                            active
                              ? 'bg-espresso border-espresso text-paper'
                              : 'border-espresso/35'
                          }`}
                        >
                          {active && <Check className="w-3 h-3" />}
                        </span>
                        <span>{opt.label}</span>
                      </span>
                      {opt.tag && (
                        <span className="text-[11px] text-crimson font-medium">
                          {opt.tag}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Add to Cart Button */}
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full py-4 text-paper text-xs tracking-[0.06em] uppercase inline-flex items-center justify-center gap-2 transition-opacity hover:opacity-90 cursor-pointer"
              style={{ backgroundColor: flavor.accentColor }}
            >
              <span>Add to Cart — ${finalPrice.toFixed(2)}</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            {/* Hairline Nutrition & Extraction Table */}
            <div className="pt-4">
              <p className="text-[10px] tracking-[0.14em] uppercase text-espresso/60 mb-3">
                SPECIFICATIONS PER 355ML CAN
              </p>
              <div className="divide-y divide-espresso/12 border-y border-espresso/12 text-xs">
                {[
                  ['Single Origin', flavor.origin],
                  ['Roast Profile', flavor.roastProfile],
                  ['Extraction', flavor.steepTime],
                  ['Natural Caffeine', `${flavor.caffeineMg}mg`],
                  ['Citicoline', `${flavor.citicolineMg}mg`],
                  ['Adaptogens (Rhodiola + Ashwagandha)', `${flavor.adaptogensMg}mg`],
                  ['Added Sugar / Calories', `${flavor.sugarG}g / ${flavor.calories} kcal`],
                ].map(([label, value]) => (
                  <div key={label} className="py-3 flex items-center justify-between gap-4">
                    <span className="text-espresso/60">{label}</span>
                    <span className="text-espresso font-medium text-right">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Flavors */}
        <section className="pt-12 border-t border-espresso/12 space-y-8">
          <div className="flex items-baseline justify-between">
            <h2 className="font-serif font-normal text-3xl sm:text-4xl text-espresso">
              Explore more flavors
            </h2>
            <Link
              href="/products"
              className="text-xs text-espresso/75 hover:text-espresso underline underline-offset-4"
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {relatedFlavors.map((rel) => (
              <Link
                key={rel.id}
                href={`/products/${rel.id}`}
                className="group border border-espresso/12 bg-offwhite/50 p-5 flex items-center gap-4 hover:bg-warmgrey/50 transition-colors"
              >
                <div className="w-16 h-22 shrink-0 flex items-center justify-center">
                  <CanVisual flavor={rel} tight className="w-14 h-auto" />
                </div>
                <div>
                  <h3 className="font-serif text-2xl text-espresso group-hover:text-crimson transition-colors">
                    {rel.name}
                  </h3>
                  <p className="text-xs text-espresso/60 mt-1">
                    ${rel.price.toFixed(2)} · {rel.caffeineMg}mg Caffeine
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
