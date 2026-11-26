import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { COFFEE_FLAVORS } from '@/lib/coffeeData';
import ProductDetailClient from '@/components/shop/ProductDetailClient';

export function generateStaticParams() {
  return COFFEE_FLAVORS.map((flavor) => ({ slug: flavor.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const flavor = COFFEE_FLAVORS.find((f) => f.id === slug);
  if (!flavor) {
    return { title: 'Not Found | Steeped Coffee Co.' };
  }
  return {
    title: `${flavor.name} | Steeped Cold Brew`,
    description: flavor.description,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const flavor = COFFEE_FLAVORS.find((f) => f.id === slug);
  if (!flavor) {
    notFound();
  }
  return <ProductDetailClient flavor={flavor} />;
}
