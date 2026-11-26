'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { ArrowRight, Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialStatement() {
  const sectionRef = useRef<HTMLElement>(null);
  const [company, setCompany] = useState('');
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  useGSAP(
    () => {
      gsap.to('.teams-photo-parallax', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
        yPercent: -8,
        ease: 'none',
      });
    },
    { scope: sectionRef }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company || !email) return;
    setSent(true);
    setCompany('');
    setEmail('');
    setTimeout(() => setSent(false), 5000);
  };

  return (
    <section
      id="teams"
      ref={sectionRef}
      className="w-full py-20 sm:py-28 bg-warmgrey/55 text-espresso border-t border-espresso/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16 sm:space-y-20">
        {/* Consistent 4 / 8 Monumental Statement Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start border-b border-espresso/15 pb-12 sm:pb-16">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              STEEPED FOR TEAMS
            </span>
          </div>

          <div className="lg:col-span-8">
            <h2 className="font-serif font-normal text-5xl sm:text-7xl lg:text-[5.5rem] tracking-[-0.025em] leading-[0.96] text-espresso">
              Seriously Good Coffee.
            </h2>
          </div>
        </div>

        {/* Office / Studio Stocking Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-6 space-y-6">
            <h3 className="font-serif font-normal text-3xl sm:text-4xl lg:text-[2.75rem] tracking-[-0.02em] leading-[1.08] text-espresso">
              Your office, fully stocked.
            </h3>
            <p className="text-sm text-espresso/75 max-w-[460px] leading-relaxed">
              Keep your studio or workspace stocked with cold-extracted single-origin coffee delivered monthly. Teams of 15 to 500+ receive wholesale case pricing and complimentary tasting drops.
            </p>
            <Link
              href="/steeped-for-teams"
              className="inline-block text-xs text-espresso underline underline-offset-4 hover:text-crimson transition-colors"
            >
              Explore Steeped for Teams &amp; volume estimator →
            </Link>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <div className="relative aspect-[16/10] overflow-hidden bg-espresso/5">
                <Image
                  src="/images/experience_top.jpg"
                  alt="Studio coffee bar"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="teams-photo-parallax object-cover scale-110"
                />
              </div>
              <div className="relative aspect-[16/10] overflow-hidden bg-espresso/5">
                <Image
                  src="/images/experience_bottom_left.jpg"
                  alt="Artisanal coffee service"
                  fill
                  sizes="(max-width: 1024px) 50vw, 320px"
                  className="teams-photo-parallax object-cover scale-110"
                />
              </div>
            </div>
          </div>

          {/* Flat Editorial Request Form */}
          <div className="lg:col-span-6">
            <div className="bg-paper border border-espresso/15 p-7 sm:p-10 space-y-6">
              <div className="space-y-1">
                <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/55">
                  WHOLESALE &amp; EVENTS
                </span>
                <h4 className="font-serif font-normal text-2xl sm:text-3xl text-espresso">
                  Request an office sample drop
                </h4>
              </div>

              {sent ? (
                <div className="py-10 text-center space-y-2 border border-espresso/15 bg-offwhite">
                  <div className="w-9 h-9 bg-espresso text-paper flex items-center justify-center mx-auto">
                    <Check className="w-4 h-4" />
                  </div>
                  <p className="font-serif text-2xl text-espresso">Received.</p>
                  <p className="text-xs text-espresso/70">
                    Submission received. We&apos;ll send wholesale details shortly.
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
                      className="w-full px-3.5 py-3 bg-offwhite border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso placeholder:text-espresso/35"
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
                      placeholder="you@company.com"
                      className="w-full px-3.5 py-3 bg-offwhite border border-espresso/15 focus:border-espresso focus:outline-none text-sm text-espresso placeholder:text-espresso/35"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-espresso hover:bg-crimson text-paper text-xs tracking-[0.06em] uppercase inline-flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
                  >
                    <span>Get in touch</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
