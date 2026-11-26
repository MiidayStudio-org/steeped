'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { COFFEE_FLAVORS, CoffeeFlavor } from '@/lib/coffeeData';
import { useCart } from '@/components/cart/CartContext';
import CanVisual from '@/components/hero/CanVisual';

gsap.registerPlugin(ScrollTrigger);

export default function ProductShowcase() {
  const sectionRef = useRef<HTMLElement>(null);
  const { addItem } = useCart();

  const [purchaseType, setPurchaseType] = useState<'subscribe' | 'one-time'>('subscribe');
  const [startIdx, setStartIdx] = useState(0);

  // Show 3 products at a time in the studio showcase (slides across all 4 SKUs)
  const visibleFlavors: CoffeeFlavor[] = [0, 1, 2].map(
    (offset) => COFFEE_FLAVORS[(startIdx + offset) % COFFEE_FLAVORS.length]
  );

  useGSAP(
    () => {
      gsap.from('.product-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
      });
    },
    { scope: sectionRef }
  );

  const computePrice = (flavor: CoffeeFlavor) =>
    purchaseType === 'subscribe' ? flavor.price * 0.85 : flavor.price;

  const handleAdd = (flavor: CoffeeFlavor) => {
    const unitPrice = Number(computePrice(flavor).toFixed(2));
    addItem({
      key: `${flavor.id}::12-pack::${purchaseType}`,
      productId: flavor.id,
      name: flavor.name,
      packLabel: '355ml • 12 Pack',
      frequencyLabel:
        purchaseType === 'subscribe' ? 'Monthly Subscription (-15%)' : 'One-Time Purchase',
      unitPrice,
      accentColor: flavor.accentColor,
      image: flavor.image,
      isSubscription: purchaseType === 'subscribe',
    });
  };

  return (
    <section
      id="products"
      ref={sectionRef}
      className="w-full pt-16 sm:pt-24 pb-20 sm:pb-28 bg-paper text-espresso"
    >
      {/* Top Editorial Header Row matching reference layout */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 pb-12 sm:pb-16">
        <div className="product-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 pt-1.5">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/65">
              {COFFEE_FLAVORS.length - 1} PRODUCTS
            </span>
          </div>

          <div className="lg:col-span-8 space-y-5">
            <h2 className="font-serif font-normal text-3xl sm:text-5xl lg:text-[3.4rem] tracking-[-0.02em] leading-[1.06] text-espresso max-w-[780px]">
              Small-batch cold brew delivered monthly. Your ritual, fully Steeped.
            </h2>

            {/* Subtle editorial cadence toggle + Shop all route */}
            <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPurchaseType('subscribe')}
                  className={`pb-0.5 border-b transition-colors cursor-pointer ${
                    purchaseType === 'subscribe'
                      ? 'border-espresso text-espresso font-medium'
                      : 'border-transparent text-espresso/50 hover:text-espresso'
                  }`}
                >
                  Monthly Subscription (Save 15%)
                </button>
                <span className="text-espresso/25">/</span>
                <button
                  type="button"
                  onClick={() => setPurchaseType('one-time')}
                  className={`pb-0.5 border-b transition-colors cursor-pointer ${
                    purchaseType === 'one-time'
                      ? 'border-espresso text-espresso font-medium'
                      : 'border-transparent text-espresso/50 hover:text-espresso'
                  }`}
                >
                  One-Time Purchase
                </button>
              </div>
              <Link
                href="/products"
                className="text-espresso/75 hover:text-espresso underline underline-offset-4 transition-colors"
              >
                Shop all cold brews →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 3-Column Studio Grey Wall Can Showcase (tight edge-to-edge gap) */}
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {visibleFlavors.map((flavor) => {
            const finalPrice = computePrice(flavor);
            return (
              <article
                key={flavor.id}
                className="product-reveal group relative flex flex-col"
              >
                {/* Studio Backdrop + Glossy Tabletop Stage matching reference */}
                <div
                  onClick={() => handleAdd(flavor)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleAdd(flavor);
                    }
                  }}
                  aria-label={`Add ${flavor.name} to cart`}
                  className="relative w-full aspect-[4/4.2] overflow-hidden flex flex-col items-center justify-end cursor-pointer"
                  style={{
                    background:
                      'linear-gradient(180deg, #e5e2dd 0%, #d4cfc8 78%, #dfdbd6 78.2%, #ebe9e5 100%)',
                  }}
                >
                  {/* Large Upright Can anchored cleanly on the 78% horizon */}
                  <div className="relative z-10 w-full flex flex-col items-center group-hover:-translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.65,0.05,0,1)]">
                    {flavor.id === 'variety-pack' ? (
                      <div className="relative flex items-end justify-center w-[76%]">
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
                        <CanVisual
                          flavor={flavor}
                          tight
                          className="w-full h-auto block"
                        />
                      </div>
                    )}

                    {/* Contact Shadow sitting directly under the can base on the horizon */}
                    <div className="w-[34%] h-2 -mt-1 bg-black/35 blur-[3px] rounded-full z-[5]" />
                  </div>

                  {/* Glossy Tabletop Mirror Reflection filling the bottom 22% floor */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none relative w-full h-[22%] overflow-hidden flex justify-center -mt-1 opacity-32 select-none"
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0) 85%)',
                    }}
                  >
                    {flavor.id === 'variety-pack' ? (
                      <div className="relative flex items-start justify-center w-[76%]">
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
                </div>

                {/* Clean Single-Line Product Metadata Bar Underneath */}
                <div className="flex items-center justify-between pt-3 px-1 text-xs">
                  <div className="flex items-baseline gap-2">
                    <Link
                      href={`/products/${flavor.id}`}
                      className="text-espresso font-normal hover:text-crimson transition-colors"
                    >
                      {flavor.name}
                    </Link>
                    <span className="text-espresso/45">355ml</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-espresso">${finalPrice.toFixed(2)}</span>
                    <button
                      type="button"
                      onClick={() => handleAdd(flavor)}
                      className="text-espresso/75 hover:text-vermilion underline underline-offset-4 transition-colors cursor-pointer"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Prev / Dial Indicator / Next Controls */}
        <div className="flex items-center justify-between pt-10 px-2 border-b border-espresso/12 pb-6">
          <button
            type="button"
            onClick={() =>
              setStartIdx((prev) => (prev - 1 + COFFEE_FLAVORS.length) % COFFEE_FLAVORS.length)
            }
            className="text-xs text-espresso/75 hover:text-espresso transition-colors cursor-pointer"
          >
            Prev
          </button>

          <div className="flex items-center gap-2">
            {COFFEE_FLAVORS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setStartIdx(idx)}
                aria-label={`View ${item.name}`}
                className="py-2 px-1 cursor-pointer"
              >
                <span
                  className={`block w-[1.5px] transition-all duration-300 ${
                    idx === startIdx ? 'h-5 bg-espresso' : 'h-2.5 bg-espresso/25'
                  }`}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setStartIdx((prev) => (prev + 1) % COFFEE_FLAVORS.length)}
            className="text-xs text-espresso/75 hover:text-espresso transition-colors cursor-pointer"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
