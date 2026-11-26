import type { Metadata } from 'next';
import ContactPageClient from '@/components/contact/ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact | Steeped Cold Brew Coffee',
  description:
    'Reach Steeped Coffee Co. customer concierge, subscription support, and wholesale partnerships.',
};

export default function ContactPage() {
  return <ContactPageClient />;
}
