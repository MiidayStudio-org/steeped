'use client';

import React, { useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { CoffeeFlavor, COFFEE_FLAVORS } from '@/lib/coffeeData';
import { useCart } from '@/components/cart/CartContext';
import CoffeeCan3D from './CoffeeCan3D';
import CanVisual from './CanVisual';

gsap.registerPlugin(ScrollTrigger);

interface DialedHeroProps {
  activeIndex: number;
  onSelectIndex: (idx: number) => void;
}

export default function DialedHero({ activeIndex, onSelectIndex }: DialedHeroProps) {
  const heroFlavors: CoffeeFlavor[] = COFFEE_FLAVORS.slice(0, 3);
  const activeFlavor = heroFlavors[activeIndex] ?? heroFlavors[0];
  const { addItem } = useCart();
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.dialed-hero-fade', {
        y: 22,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.2,
      });

      gsap.to('.hero-can-parallax', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: -55,
        ease: 'none',
      });

      gsap.to('.hero-title-parallax', {
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
        y: 35,
        ease: 'none',
      });
    },
    { scope: containerRef }
  );

  const handleQuickBuy = () => {
    addItem({
      key: `${activeFlavor.id}::12-pack::one-time`,
      productId: activeFlavor.id,
      name: activeFlavor.name,
      packLabel: activeFlavor.sizeLabel,
      frequencyLabel: 'One-Time Purchase',
      unitPrice: activeFlavor.price,
      accentColor: activeFlavor.accentColor,
      image: activeFlavor.image,
      isSubscription: false,
    });
  };

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative w-full min-h-screen text-paper overflow-hidden flex flex-col justify-between px-4 sm:px-8 pt-16 sm:pt-20 pb-7 sm:pb-8 gap-5 md:gap-0 transition-all duration-700"
      style={{ background: activeFlavor.heroGradient }}
    >
      {/* Quick-Buy Card: Below Title on Mobile (order-2), Top-Right on Desktop (md:order-1) */}
      <div className="order-2 md:order-1 relative z-30 w-full flex items-start md:justify-end">
        <div className="dialed-hero-fade w-full md:max-w-[310px] bg-offwhite text-espresso p-2.5 shadow-2xl flex items-stretch gap-3">
          <Link
            href={`/products/${activeFlavor.id}`}
            className="relative w-16 h-16 shrink-0 flex items-center justify-center overflow-hidden p-1"
            style={{ backgroundColor: activeFlavor.thumbBg }}
          >
            <CanVisual flavor={activeFlavor} className="w-12 h-14 -rotate-12" />
          </Link>

          <div className="flex-1 min-w-0 flex flex-col justify-between py-0.5">
            <div className="flex items-baseline justify-between gap-2 text-xs">
              <Link
                href={`/products/${activeFlavor.id}`}
                className="font-normal truncate hover:text-vermilion transition-colors"
              >
                {activeFlavor.name}
              </Link>
              <span className="text-espresso/55 shrink-0">{activeFlavor.sizeLabel}</span>
            </div>

            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-normal">${activeFlavor.price.toFixed(2)}</span>
              <button
                type="button"
                onClick={handleQuickBuy}
                className="text-xs text-espresso/85 hover:text-vermilion underline-offset-4 hover:underline transition-colors cursor-pointer"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Title Stage: Top on Mobile (order-1), Center-Left on Desktop (md:order-2) */}
      <div className="order-1 md:order-2 relative md:flex-1 flex flex-col md:flex-row md:items-center w-full md:my-auto pt-2 md:pt-0">
        <div className="hero-title-parallax relative z-10 pointer-events-none select-none w-full md:pr-10">
          <h1 className="dialed-hero-fade font-sans font-normal uppercase text-paper tracking-[-0.03em] leading-[0.88] text-[16vw] sm:text-[12vw] md:text-[10.5vw] lg:text-[9.8vw]">
            <span className="block">{activeFlavor.titleLine1}</span>
            <span className="block">{activeFlavor.titleLine2}</span>
          </h1>
          <p className="dialed-hero-fade hidden md:block text-xs text-paper/75 mt-2 tracking-wide">
            Real Coffee Drink
          </p>
        </div>

        {/* Far-Right Brand Mark (Desktop) */}
        <div className="hidden md:flex items-center gap-2 absolute right-0 top-1/2 -translate-y-1/2 z-30 text-paper">
          <svg viewBox="0 0 36 36" className="w-5 h-5" fill="currentColor">
            <path d="M18.339 0h-.677A17.71 17.71 0 0 0 0 17.662v.677A17.71 17.71 0 0 0 17.662 36h.677A17.706 17.706 0 0 0 36 18.339v-.677A17.706 17.706 0 0 0 18.34 0m13.209 25.815-7.797-2.071 2.072 7.797-5.718-5.693L18 33.638l-2.108-7.79-5.718 5.696 2.068-7.8-7.797 2.067 5.692-5.717-7.79-2.105 7.79-2.105-5.692-5.718 7.797 2.076-2.072-7.8 5.722 5.688L18 2.344l2.105 7.786 5.718-5.693-2.072 7.797 7.797-2.068-5.692 5.722 7.785 2.105-7.785 2.104 5.688 5.718z" />
            <circle cx="18" cy="18" r="4.1" fill={activeFlavor.heroBg} />
          </svg>
          <span className="font-serif text-xl tracking-[-0.02em]">Steeped</span>
        </div>
      </div>

      {/* Spec Grid: 2-Col Below Buy Card on Mobile (order-3), Bottom-Left 3-Col on Desktop (md:order-3) */}
      <div className="order-3 relative z-30 w-full md:pt-4">
        <div className="dialed-hero-fade grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6 max-w-[780px] text-xs">
          <div className="hidden md:block space-y-1">
            <p className="font-serif text-xl sm:text-2xl text-paper font-normal">
              {activeFlavor.name}
            </p>
            <p className="text-paper/65 leading-snug">
              Performance
              <br />
              Cold Brew
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-paper/60 text-[11px]">{activeFlavor.specCol2Title}</p>
            <p className="text-paper/95 leading-snug max-w-[190px]">
              {activeFlavor.specCol2Body}
            </p>
          </div>

          <div className="space-y-1">
            <p className="text-paper/60 text-[11px]">{activeFlavor.specCol3Title}</p>
            <p className="text-paper/95 leading-snug max-w-[180px]">
              {activeFlavor.specCol3Body}
            </p>
          </div>
        </div>
      </div>

      {/* Single Responsive 3D Can Stage: Centered flow on mobile (order-4), Absolute Right on Desktop */}
      <div className="order-4 hero-can-parallax relative mx-auto w-[290px] h-[310px] md:mx-0 md:absolute md:right-[9%] lg:right-[13%] md:top-[51%] md:-translate-y-1/2 md:w-[400px] lg:w-[480px] md:h-[470px] lg:h-[540px] z-20 flex items-center justify-center">
        <CoffeeCan3D flavor={activeFlavor} />
      </div>

      {/* Bottom-Center 3 Flavor Square Thumbnails (order-5) */}
      <div className="order-5 relative z-30 flex items-center justify-center gap-3 pt-1">
        {heroFlavors.map((flav, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={flav.id}
              type="button"
              onClick={() => onSelectIndex(idx)}
              aria-label={`Select ${flav.name}`}
              className={`relative w-16 h-16 sm:w-18 sm:h-18 overflow-hidden transition-all cursor-pointer border flex items-center justify-center p-1 ${
                active
                  ? 'border-paper scale-105 shadow-xl'
                  : 'border-paper/20 opacity-65 hover:opacity-100'
              }`}
              style={{ backgroundColor: flav.thumbBg }}
            >
              <CanVisual flavor={flav} className="w-12 h-14 -rotate-12" />
            </button>
          );
        })}
      </div>
    </section>
  );
}
