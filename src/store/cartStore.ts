import { create } from 'zustand';
import type { CartState } from './types';
import { persist } from 'zustand/middleware';
import products from '../data/products.json';

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      products,
      addProduct: (productId) =>
        set((state) => {
          const itemInCart = state.items.find((item) => item.productId === productId);

          if (itemInCart) {
            return {
              items: state.items.map((item) =>
                item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }

          return {
            items: [...state.items, { productId, quantity: 1 }],
          };
        }),
      removeProduct: (productId) =>
        set((state) => {
          return {
            items: state.items.filter((item) => item.productId !== productId),
          };
        }),
      increaseQuantity: (productId) =>
        set((state) => {
          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          };
        }),
      decreaseQuantity: (productId) =>
        set((state) => {
          return {
            items: state.items.map((item) =>
              item.productId === productId && item.quantity > 1
                ? { ...item, quantity: item.quantity - 1 }
                : item,
            ),
          };
        }),
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
      }),
    },
  ),
);
