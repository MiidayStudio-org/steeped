import type { Metadata } from 'next';
import TeamsPageClient from '@/components/teams/TeamsPageClient';

export const metadata: Metadata = {
  title: 'Steeped for Teams | Wholesale & Office Cold Brew',
  description:
    'Stock your studio, office, or event with single-origin Steeped cold brew cases at wholesale rates.',
};

export default function TeamsPage() {
  return <TeamsPageClient />;
}
