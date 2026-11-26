'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { useCart } from '@/components/cart/CartContext';

interface NavbarProps {
  accentColor?: string;
}

const links = [
  { label: 'Shop', href: '/products' },
  { label: 'For Teams', href: '/steeped-for-teams' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar({ accentColor = '#c10017' }: NavbarProps) {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { totalItems, openCart } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const lightNavMode = !isHome || pastHero;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        lightNavMode
          ? 'bg-paper/90 backdrop-blur-md border-b border-espresso/10 text-espresso py-3.5'
          : 'bg-transparent text-paper py-5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 flex items-center justify-between gap-6">
        {/* Left: Crisp Starburst + Serif Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 group shrink-0"
        >
          <svg
            viewBox="0 0 36 36"
            className="w-5 h-5 transition-transform duration-700 group-hover:rotate-45"
            style={{ color: lightNavMode ? accentColor : '#f2e5b2' }}
            fill="currentColor"
          >
            <path d="M18.339 0h-.677A17.71 17.71 0 0 0 0 17.662v.677A17.71 17.71 0 0 0 17.662 36h.677A17.706 17.706 0 0 0 36 18.339v-.677A17.706 17.706 0 0 0 18.34 0m13.209 25.815-7.797-2.071 2.072 7.797-5.718-5.693L18 33.638l-2.108-7.79-5.718 5.696 2.068-7.8-7.797 2.067 5.692-5.717-7.79-2.105 7.79-2.105-5.692-5.718 7.797 2.076-2.072-7.8 5.722 5.688L18 2.344l2.105 7.786 5.718-5.693-2.072 7.797 7.797-2.068-5.692 5.722 7.785 2.105-7.785 2.104 5.688 5.718z" />
            <circle cx="18" cy="18" r="4.1" fill={lightNavMode ? '#fcfcfc' : '#2a0407'} />
          </svg>
          <span className="font-serif text-xl sm:text-[22px] tracking-[-0.02em] leading-none">
            Steeped
          </span>
        </Link>

        {/* Center: Clean Bare Editorial Route Links */}
        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
          {links.map((item) => {
            const active = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-xs tracking-[0.04em] transition-opacity py-1 group ${
                  active ? 'opacity-100 font-medium' : 'opacity-75 hover:opacity-100'
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[1px] bg-current transition-all duration-300 ${
                    active ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Right: Minimal Cart Trigger + Mobile Menu */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={openCart}
            className={`px-4 py-1.5 text-xs tracking-[0.04em] transition-colors duration-300 cursor-pointer border ${
              lightNavMode
                ? 'border-espresso/20 bg-espresso text-paper hover:bg-crimson hover:border-crimson'
                : 'border-paper/30 bg-paper/10 backdrop-blur-sm text-paper hover:bg-paper hover:text-espresso'
            }`}
          >
            Cart ({totalItems})
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation"
            className={`md:hidden w-8 h-8 border flex items-center justify-center cursor-pointer ${
              lightNavMode
                ? 'border-espresso/20 text-espresso'
                : 'border-paper/30 text-paper'
            }`}
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden mx-5 mt-3 bg-paper/95 backdrop-blur-md border border-espresso/15 p-5 flex flex-col gap-3 shadow-lg text-espresso">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="font-serif text-lg py-1.5 border-b border-espresso/10 last:border-b-0"
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
