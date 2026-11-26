'use client';

import React, { useEffect, useState } from 'react';
import { X, Plus, Minus, ArrowRight, Check } from 'lucide-react';
import { useLenis } from 'lenis/react';
import { useCart } from './CartContext';
import { COFFEE_FLAVORS, FREE_SHIPPING_THRESHOLD } from '@/lib/coffeeData';
import CanVisual from '@/components/hero/CanVisual';

export default function CartDrawer() {
  const lenis = useLenis();
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    clearCart,
    subtotal,
    totalItems,
    freeShippingProgress,
    amountToFreeShipping,
  } = useCart();

  const [checkedOutOrder, setCheckedOutOrder] = useState<string | null>(null);

  useEffect(() => {
    if (!lenis) return;
    if (isOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [isOpen, lenis]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  const handleCheckout = () => {
    const orderCode = `DL-${Math.floor(10000 + Math.random() * 90000)}`;
    setCheckedOutOrder(orderCode);
    clearCart();
    setTimeout(() => {
      setCheckedOutOrder(null);
      closeCart();
    }, 4500);
  };

  return (
    <>
      <div
        onClick={closeCart}
        aria-hidden={!isOpen}
        className={`fixed inset-0 z-[90] bg-espresso-black/45 backdrop-blur-xs transition-opacity duration-500 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Cart"
        className={`fixed top-0 right-0 z-[100] h-full w-full max-w-[440px] bg-paper text-espresso border-l border-espresso/15 shadow-2xl flex flex-col transition-transform duration-700 ease-[cubic-bezier(0.65,0.05,0,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-espresso/12">
          <div className="flex items-baseline gap-2.5">
            <h3 className="text-xl font-normal tracking-tight text-espresso">Cart</h3>
            <span className="text-xs text-espresso/55">({totalItems})</span>
          </div>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Close cart"
            className="w-9 h-9 rounded-full border border-espresso/15 flex items-center justify-center text-espresso hover:bg-espresso hover:text-paper transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Free Shipping Bar */}
        <div className="px-6 py-4 bg-warmgrey/55 border-b border-espresso/10">
          <div className="flex items-center justify-between text-xs text-espresso mb-2">
            <span>
              {amountToFreeShipping <= 0 ? (
                <span>You&apos;ve unlocked free shipping.</span>
              ) : (
                <span>
                  Add <strong>${amountToFreeShipping.toFixed(2)}</strong> for free shipping
                </span>
              )}
            </span>
            <span className="text-espresso/60">
              ${Math.min(subtotal, FREE_SHIPPING_THRESHOLD).toFixed(0)}/${FREE_SHIPPING_THRESHOLD}
            </span>
          </div>
          <div className="w-full h-[3px] bg-espresso/12 rounded-full overflow-hidden">
            <div
              className="h-full bg-vermilion transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div
          data-lenis-prevent
          className="flex-1 overflow-y-auto px-6 py-5 space-y-4"
        >
          {checkedOutOrder ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-full bg-espresso text-paper flex items-center justify-center mb-4">
                <Check className="w-5 h-5" />
              </div>
              <p className="font-serif italic text-3xl text-espresso mb-2">
                Order confirmed.
              </p>
              <p className="text-sm text-espresso/75 max-w-[260px]">
                Order #{checkedOutOrder} is confirmed and queued for small-batch cold extraction.
              </p>
            </div>
          ) : items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <p className="font-serif italic text-2xl text-espresso mb-2">
                Your cart is empty
              </p>
              <p className="text-xs text-espresso/65 max-w-[240px] mb-6">
                Pick a roast flavor or grab the Variety Pack to stock your fridge.
              </p>
              <a
                href="#products"
                onClick={closeCart}
                className="px-6 py-3 rounded-full bg-espresso text-paper text-xs tracking-wide hover:bg-vermilion transition-colors"
              >
                Shop Cold Brew
              </a>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.key}
                className="flex gap-4 pb-4 border-b border-espresso/10 last:border-b-0"
              >
                <div
                  className="relative w-20 h-24 rounded-lg border border-espresso/10 overflow-hidden shrink-0 flex items-center justify-center p-1.5"
                  style={{
                    backgroundColor:
                      COFFEE_FLAVORS.find((f) => f.id === item.productId)?.thumbBg ??
                      '#b9575f',
                  }}
                >
                  <CanVisual
                    flavor={
                      COFFEE_FLAVORS.find((f) => f.id === item.productId) ??
                      COFFEE_FLAVORS[0]
                    }
                    className="w-14 h-20 -rotate-6"
                  />
                </div>

                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h4 className="text-sm font-medium text-espresso truncate">
                        {item.name}
                      </h4>
                      <button
                        type="button"
                        onClick={() => removeItem(item.key)}
                        className="text-[11px] text-espresso/50 hover:text-vermilion underline cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                    <p className="text-xs text-espresso/60 mt-0.5">{item.packLabel}</p>
                    <p className="text-[11px] text-espresso/55 mt-0.5">
                      {item.frequencyLabel}
                    </p>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="inline-flex items-center rounded-full border border-espresso/15 bg-offwhite">
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="w-7 h-7 flex items-center justify-center text-espresso/70 hover:text-espresso cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2.5 text-xs text-espresso">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(item.key, 1)}
                        aria-label="Increase quantity"
                        className="w-7 h-7 flex items-center justify-center text-espresso/70 hover:text-espresso cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <span className="text-sm font-medium text-espresso">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && !checkedOutOrder && (
          <div className="p-6 border-t border-espresso/12 bg-offwhite/70 space-y-4">
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-espresso/70">Subtotal</span>
              <span className="text-xl font-medium text-espresso">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleCheckout}
              className="w-full py-3.5 rounded-full bg-espresso hover:bg-vermilion text-paper text-xs tracking-wide flex items-center justify-center gap-2 transition-colors duration-300 cursor-pointer"
            >
              <span>Checkout</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
