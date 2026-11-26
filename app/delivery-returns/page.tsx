import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Delivery & Returns | Steeped Coffee Co.',
  description:
    'Shipping timelines, free delivery threshold, cold-storage care, and our 30-day freshness guarantee.',
};

const POLICY_SECTIONS = [
  {
    num: '01',
    title: 'Dispatch & Cold-Chain Transit',
    body: 'Every Steeped order is roasted, cold-steeped, and nitrogen-sealed in small batches. Orders placed before 1:00 PM EST ship the next business day and arrive within 2–4 business days.',
  },
  {
    num: '02',
    title: 'Free Shipping Threshold',
    body: 'Shipping is automatically free on all orders of $60 or more (including two 6-packs, any 12-pack subscription pair, or wholesale drops). Orders under $60 ship for a flat $6.',
  },
  {
    num: '03',
    title: 'Shelf Stability & Refrigeration',
    body: 'Our 355ml aluminum cans are nitrogen-flushed for ambient shelf stability during transit. For peak flavor and crisp texture, chill cans for at least 3 hours before opening.',
  },
  {
    num: '04',
    title: '30-Day Freshness Guarantee & Subscriptions',
    body: 'If a shipment arrives damaged or doesn’t meet your standards, email hello@steepedcoffee.co within 30 days for a complimentary replacement or refund. Subscriptions can be paused, skipped, or canceled anytime.',
  },
];

export default function DeliveryReturnsPage() {
  return (
    <main className="pt-28 sm:pt-36 pb-20 sm:pb-28 bg-paper text-espresso">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-espresso/12 pb-12">
          <div className="lg:col-span-4 pt-2">
            <span className="text-[10px] tracking-[0.14em] uppercase text-espresso/60">
              POLICIES
            </span>
          </div>
          <div className="lg:col-span-8 space-y-4">
            <h1 className="font-serif font-normal text-4xl sm:text-6xl tracking-[-0.025em] leading-[1.02] text-espresso">
              Delivery &amp; Returns
            </h1>
            <p className="text-sm text-espresso/75 max-w-[520px] leading-relaxed">
              Clear shipping schedules, storage care, and hassle-free replacements.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4 space-y-3">
            <p className="text-xs text-espresso/70 leading-relaxed max-w-[260px]">
              Need to update an address or modify an active delivery?
            </p>
            <Link
              href="/contact"
              className="inline-block text-xs text-espresso underline underline-offset-4 hover:text-crimson"
            >
              Reach our concierge →
            </Link>
          </div>

          <div className="lg:col-span-8 divide-y divide-espresso/15 border-y border-espresso/15">
            {POLICY_SECTIONS.map((sec) => (
              <div key={sec.num} className="py-7 space-y-2.5">
                <span className="text-[10px] tracking-[0.14em] uppercase text-crimson">
                  {sec.num}
                </span>
                <h2 className="font-serif text-2xl sm:text-3xl font-normal text-espresso">
                  {sec.title}
                </h2>
                <p className="text-sm text-espresso/75 leading-relaxed max-w-[660px]">
                  {sec.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
