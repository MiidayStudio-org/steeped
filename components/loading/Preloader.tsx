'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export default function Preloader() {
  const containerRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const starRef = useRef<SVGSVGElement>(null);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      const timer = setTimeout(() => setVisible(false), 0);
      return () => clearTimeout(timer);
    }

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        gsap.to(containerRef.current, {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete: () => setVisible(false),
        });
      },
    });

    tl.to(
      starRef.current,
      {
        rotation: 180,
        duration: 0.95,
        ease: 'power3.inOut',
      },
      0
    ).to(
      counter,
      {
        val: 100,
        duration: 0.95,
        ease: 'power2.out',
        onUpdate: () => {
          if (counterRef.current) {
            counterRef.current.textContent = `${Math.round(counter.val)}%`;
          }
        },
      },
      0
    );

    return () => {
      tl.kill();
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 z-[9999] bg-espresso text-paper flex flex-col justify-between p-6 sm:p-10 select-none"
    >
      <div className="flex items-center justify-between text-xs tracking-wide text-paper/65">
        <span>Steeped Performance Cold Brew</span>
        <span>Cold Steeped. Deep Focus.</span>
      </div>

      <div className="flex flex-col items-start sm:items-end sm:flex-row justify-between gap-6">
        <div className="flex items-center gap-4">
          <svg
            ref={starRef}
            viewBox="0 0 36 36"
            className="w-10 h-10 text-vermilion"
            fill="currentColor"
          >
            <path d="M18.339 0h-.677A17.71 17.71 0 0 0 0 17.662v.677A17.71 17.71 0 0 0 17.662 36h.677A17.706 17.706 0 0 0 36 18.339v-.677A17.706 17.706 0 0 0 18.34 0m13.209 25.815-7.797-2.071 2.072 7.797-5.718-5.693L18 33.638l-2.108-7.79-5.718 5.696 2.068-7.8-7.797 2.067 5.692-5.717-7.79-2.105 7.79-2.105-5.692-5.718 7.797 2.076-2.072-7.8 5.722 5.688L18 2.344l2.105 7.786 5.718-5.693-2.072 7.797 7.797-2.068-5.692 5.722 7.785 2.105-7.785 2.104 5.688 5.718z" />
            <circle cx="18" cy="18" r="4.1" fill="#281b13" />
          </svg>
          <span className="font-serif italic text-3xl sm:text-5xl text-paper">
            Slow steeped
          </span>
        </div>

        <span
          ref={counterRef}
          className="text-6xl sm:text-8xl font-normal tracking-tighter leading-none text-paper"
        >
          0%
        </span>
      </div>
    </div>
  );
}
