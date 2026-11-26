'use client';

import React, { useEffect } from 'react';

interface LiquidEasterEggProps {
  active: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

export default function LiquidEasterEgg({
  active,
  onActivate,
  onDeactivate,
}: LiquidEasterEggProps) {
  useEffect(() => {
    let buffer = '';
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA')) {
        return;
      }
      if (e.key.length === 1) {
        buffer = (buffer + e.key.toUpperCase()).slice(-10);
        if (buffer.endsWith('SADNESS') || buffer.endsWith('STEEPED')) {
          onActivate();
          buffer = '';
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onActivate]);

  useEffect(() => {
    if (!active) return;
    const timer = setTimeout(() => onDeactivate(), 3200);
    return () => clearTimeout(timer);
  }, [active, onDeactivate]);

  if (!active) return null;

  return (
    <div className="fixed inset-0 z-[9500] pointer-events-none overflow-hidden">
      <div className="animate-liquid-flood absolute inset-0 bg-vermilion text-paper flex flex-col items-center justify-center px-6 text-center">
        <p className="text-xs uppercase tracking-[0.2em] opacity-80 mb-3">
          S.A.D.N.E.S.S.
        </p>
        <h2 className="text-3xl sm:text-6xl font-normal tracking-tight max-w-[780px] leading-tight">
          You&apos;ve unlocked 5% off your next order.
        </h2>
        <p className="font-serif italic text-xl sm:text-2xl mt-4 opacity-90">
          Use code STEEPED5 at checkout.
        </p>
      </div>
    </div>
  );
}
