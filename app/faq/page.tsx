import type { Metadata } from 'next';
import FaqPageClient from '@/components/faq/FaqPageClient';

export const metadata: Metadata = {
  title: 'FAQ | Steeped Cold Brew Coffee',
  description:
    'Answers on cold brew extraction, citicoline & adaptogens, subscriptions, and wholesale delivery.',
};

export default function FaqPage() {
  return <FaqPageClient />;
}
