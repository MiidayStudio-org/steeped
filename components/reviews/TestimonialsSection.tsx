'use client';

import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { TESTIMONIALS } from '@/lib/coffeeData';

gsap.registerPlugin(ScrollTrigger);

export default function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.from('.testi-reveal', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
        y: 24,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
      });
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="w-full py-20 sm:py-28 bg-paper text-espresso border-t border-espresso/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-14">
        {/* Consistent 4 / 8 Header Row */}
        <div className="testi-reveal grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              TESTIMONIALS
            </span>
          </div>
          <div className="lg:col-span-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-serif font-normal text-4xl sm:text-5xl lg:text-[3.5rem] tracking-[-0.02em] leading-[1.04] text-espresso">
              They can confirm.
            </h2>
            <p className="text-xs text-espresso/60">
              Verified subscribers across studios &amp; teams
            </p>
          </div>
        </div>

        {/* Clean Flat 3-Column Studio Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.index}
              className="testi-reveal p-7 sm:p-8 bg-offwhite border border-espresso/10 flex flex-col justify-between gap-10"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                  <span>{item.index}</span>
                  <span>{item.flavor}</span>
                </div>
                <p className="font-serif text-xl sm:text-2xl font-normal leading-[1.25] text-espresso">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-espresso/12 flex items-baseline justify-between gap-2">
                <p className="text-xs font-medium text-espresso">{item.name}</p>
                <p className="text-xs text-espresso/55">{item.role}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
