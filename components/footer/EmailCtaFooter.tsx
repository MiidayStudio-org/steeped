'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface EmailCtaFooterProps {
  onTriggerEasterEgg: () => void;
}

export default function EmailCtaFooter({ onTriggerEasterEgg }: EmailCtaFooterProps) {
  const footerRef = useRef<HTMLElement>(null);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useGSAP(
    () => {
      gsap.from('.footer-wordmark-scrub', {
        scrollTrigger: {
          trigger: footerRef.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: true,
        },
        y: 60,
        opacity: 0.02,
        ease: 'none',
      });
    },
    { scope: footerRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail('');
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <>
      {/* Email CTA Strip */}
      <section className="w-full py-20 sm:py-24 bg-paper text-espresso border-t border-espresso/10">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              NEWSLETTER
            </span>
          </div>

          <div className="lg:col-span-8 space-y-8">
            <div className="space-y-2">
              <h2 className="font-serif font-normal text-4xl sm:text-5xl tracking-[-0.02em] leading-[1.04] text-espresso">
                Subscribe and save
              </h2>
              <p className="text-xs sm:text-sm text-espresso/65">
                New flavors, limited releases and restocks.
              </p>
            </div>

            {submitted ? (
              <div className="py-3.5 px-5 bg-warmgrey/70 border border-espresso/15 inline-flex items-center gap-2.5 text-xs text-espresso">
                <Check className="w-4 h-4 text-crimson" />
                <span>You&apos;re in. Submission received!</span>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex items-center border-b border-espresso/30 focus-within:border-espresso pb-3 gap-3 max-w-[640px] transition-colors"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="YOUR EMAIL ADDRESS"
                  className="flex-1 bg-transparent text-xs sm:text-sm tracking-[0.06em] text-espresso placeholder:text-espresso/40 focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Submit email"
                  className="text-espresso hover:text-crimson transition-colors cursor-pointer shrink-0 p-1"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Editorial Footer */}
      <footer
        ref={footerRef}
        className="w-full bg-espresso-black text-paper pt-16 pb-10 px-5 sm:px-8 overflow-hidden"
      >
        <div className="max-w-[1440px] mx-auto space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-paper/12">
            <div className="md:col-span-5 space-y-4">
              <Link href="/" className="inline-flex items-center gap-2.5">
                <svg viewBox="0 0 36 36" className="w-5 h-5 text-[#f2e5b2]" fill="currentColor">
                  <path d="M18.339 0h-.677A17.71 17.71 0 0 0 0 17.662v.677A17.71 17.71 0 0 0 17.662 36h.677A17.706 17.706 0 0 0 36 18.339v-.677A17.706 17.706 0 0 0 18.34 0m13.209 25.815-7.797-2.071 2.072 7.797-5.718-5.693L18 33.638l-2.108-7.79-5.718 5.696 2.068-7.8-7.797 2.067 5.692-5.717-7.79-2.105 7.79-2.105-5.692-5.718 7.797 2.076-2.072-7.8 5.722 5.688L18 2.344l2.105 7.786 5.718-5.693-2.072 7.797 7.797-2.068-5.692 5.722 7.785 2.105-7.785 2.104 5.688 5.718z" />
                  <circle cx="18" cy="18" r="4.1" fill="#140e0a" />
                </svg>
                <span className="font-serif text-xl tracking-[-0.02em]">Steeped</span>
              </Link>
              <p className="text-xs sm:text-sm text-paper/65 max-w-[340px] leading-relaxed">
                Single-origin cold brew infused with citicoline and adaptogens to help you take on the day.
              </p>
              <button
                type="button"
                onClick={onTriggerEasterEgg}
                className="text-[11px] text-paper/45 hover:text-[#f2e5b2] underline underline-offset-4 transition-colors cursor-pointer"
              >
                Type &quot;STEEPED&quot; or click here
              </button>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-xs sm:text-sm text-paper/75">
              <p className="text-[10px] tracking-[0.14em] uppercase text-paper/45 mb-3">
                Shop
              </p>
              <Link href="/products" className="block hover:text-[#f2e5b2] transition-colors">
                All Cold Brews
              </Link>
              <Link href="/products/original-black" className="block hover:text-[#f2e5b2] transition-colors">
                Original Black
              </Link>
              <Link href="/products/toasted-vanilla" className="block hover:text-[#f2e5b2] transition-colors">
                Toasted Vanilla
              </Link>
              <Link href="/products/smooth-mocha" className="block hover:text-[#f2e5b2] transition-colors">
                Smooth Mocha
              </Link>
              <Link href="/products/variety-pack" className="block hover:text-[#f2e5b2] transition-colors">
                Variety Pack
              </Link>
            </div>

            <div className="md:col-span-2 space-y-2.5 text-xs sm:text-sm text-paper/75">
              <p className="text-[10px] tracking-[0.14em] uppercase text-paper/45 mb-3">
                Company
              </p>
              <Link href="/steeped-for-teams" className="block hover:text-[#f2e5b2] transition-colors">
                Steeped for Teams
              </Link>
              <Link href="/faq" className="block hover:text-[#f2e5b2] transition-colors">
                FAQ
              </Link>
              <Link href="/delivery-returns" className="block hover:text-[#f2e5b2] transition-colors">
                Delivery &amp; Returns
              </Link>
              <Link href="/contact" className="block hover:text-[#f2e5b2] transition-colors">
                Contact
              </Link>
            </div>

            <div className="md:col-span-3 space-y-2.5 text-xs sm:text-sm text-paper/75">
              <p className="text-[10px] tracking-[0.14em] uppercase text-paper/45 mb-3">
                Support
              </p>
              <a
                href="mailto:hello@steepedcoffee.co"
                className="block hover:text-[#f2e5b2] transition-colors"
              >
                hello@steepedcoffee.co
              </a>
              <span className="block text-paper/55">Mon – Fri · 9am – 6pm EST</span>
              <span className="block text-paper/55">Instagram · TikTok · LinkedIn</span>
            </div>
          </div>

          <div className="select-none overflow-hidden text-center py-2">
            <p className="footer-wordmark-scrub font-serif font-normal text-[21vw] sm:text-[17vw] tracking-[-0.04em] leading-[0.84] text-paper/[0.08]">
              Steeped
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-paper/45">
            <span>© 2026 Steeped Coffee Co. All rights reserved.</span>
            <span>Cold Steeped. Deep Focus.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
