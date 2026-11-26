'use client';

import React, { useState } from 'react';
import Navbar from '@/components/nav/Navbar';
import CartDrawer from '@/components/cart/CartDrawer';
import LiquidEasterEgg from '@/components/effects/LiquidEasterEgg';
import EmailCtaFooter from '@/components/footer/EmailCtaFooter';

export default function SiteShell({ children }: { children: React.ReactNode }) {
  const [easterEggActive, setEasterEggActive] = useState(false);

  return (
    <div className="relative min-h-screen flex flex-col bg-paper text-espresso">
      <LiquidEasterEgg
        active={easterEggActive}
        onActivate={() => setEasterEggActive(true)}
        onDeactivate={() => setEasterEggActive(false)}
      />
      <Navbar />
      <CartDrawer />

      <div className="flex-1">{children}</div>

      <EmailCtaFooter onTriggerEasterEgg={() => setEasterEggActive(true)} />
    </div>
  );
}
