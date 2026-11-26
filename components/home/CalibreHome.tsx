'use client';

import React, { useState } from 'react';
import DialedHero from '@/components/hero/DialedHero';
import ProductShowcase from '@/components/shop/ProductShowcase';
import EditorialStatement from '@/components/statement/EditorialStatement';
import TestimonialsSection from '@/components/reviews/TestimonialsSection';
import FaqSection from '@/components/faq/FaqSection';

export default function CalibreHome() {
  const [activeHeroIndex, setActiveHeroIndex] = useState(0);

  return (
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
  );
}
