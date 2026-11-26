'use client';

import React, { createContext, useContext, useMemo, useState } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/coffeeData';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  packLabel: string;
  frequencyLabel: string;
  unitPrice: number;
  quantity: number;
  accentColor: string;
  image: string;
  isSubscription: boolean;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  subtotal: number;
  totalItems: number;
  freeShippingProgress: number;
  amountToFreeShipping: number;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([
    {
      key: 'original-black::6-pack::subscribe',
      productId: 'original-black',
      name: 'Original Black',
      packLabel: '335ml • 6 Pack',
      frequencyLabel: 'Monthly Subscription (-15%)',
      unitPrice: 39.09,
      quantity: 1,
      accentColor: '#ff4c24',
      image: '/images/coffee1.png',
      isSubscription: true,
    },
  ]);
  const [isOpen, setIsOpen] = useState(false);

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);

  const addItem: CartContextValue['addItem'] = (incoming) => {
    const qty = incoming.quantity ?? 1;
    setItems((prev) => {
      const existing = prev.find((entry) => entry.key === incoming.key);
      if (existing) {
        return prev.map((entry) =>
          entry.key === incoming.key
            ? { ...entry, quantity: entry.quantity + qty }
            : entry
        );
      }
      return [...prev, { ...incoming, quantity: qty }];
    });
    setIsOpen(true);
  };

  const updateQuantity = (key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setItems([]);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const freeShippingProgress = Math.min(
    100,
    Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100)
  );
  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        subtotal,
        totalItems,
        freeShippingProgress,
        amountToFreeShipping,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
