'use client';

import React, { useState } from 'react';
import { COFFEE_FLAVORS } from '@/lib/coffeeData';
import Navbar from '@/components/nav/Navbar';
import CartDrawer from '@/components/cart/CartDrawer';
import LiquidEasterEgg from '@/components/effects/LiquidEasterEgg';
import DialedHero from '@/components/hero/DialedHero';
import ProductShowcase from '@/components/shop/ProductShowcase';
import EditorialStatement from '@/components/statement/EditorialStatement';
import TestimonialsSection from '@/components/reviews/TestimonialsSection';
import FaqSection from '@/components/faq/FaqSection';
import EmailCtaFooter from '@/components/footer/EmailCtaFooter';

export default function CalibreHome() {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);
  const [easterEggActive, setEasterEggActive] = useState(false);

  const activeFlavor = COFFEE_FLAVORS[activeHeroIndex] ?? COFFEE_FLAVORS[0];

  return (
    <div className="relative min-h-screen bg-paper text-espresso">
      <LiquidEasterEgg
        active={easterEggActive}
        onActivate={() => setEasterEggActive(true)}
        onDeactivate={() => setEasterEggActive(false)}
      />
      <Navbar accentColor={activeFlavor.accentColor} />
      <CartDrawer />

      <main>
        <DialedHero
          activeIndex={activeHeroIndex}
          onSelectIndex={setActiveHeroIndex}
        />
        <ProductShowcase />
        <EditorialStatement />
        <TestimonialsSection />
        <FaqSection />
      </main>

      <EmailCtaFooter onTriggerEasterEgg={() => setEasterEggActive(true)} />
    </div>
  );
}
