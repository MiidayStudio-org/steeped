import type { Metadata } from 'next';
import ProductsCatalogClient from '@/components/shop/ProductsCatalogClient';

export const metadata: Metadata = {
  title: 'Shop Cold Brew | Steeped Coffee Co.',
  description:
    'Explore Original Black, Toasted Vanilla, Smooth Mocha, and the Steeped Variety Pack cold brew coffee.',
};

export default function ProductsPage() {
  return <ProductsCatalogClient />;
}
