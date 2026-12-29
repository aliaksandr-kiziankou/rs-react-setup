import { create } from 'zustand';
import type { CartState } from './types';
import { persist } from 'zustand/middleware';
import products from '../data/products.json';

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      cartItems: [],
      products,
      addProduct: (productId) =>
        set((state) => {
          const itemInCart = state.cartItems.find((item) => item.productId === productId);

          if (itemInCart) {
            return {
              cartItems: state.cartItems.map((item) =>
                item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
              ),
            };
          }

          return {
            cartItems: [...state.cartItems, { productId, quantity: 1 }],
          };
        }),
      removeProduct: (productId) =>
        set((state) => {
          return {
            cartItems: state.cartItems.filter((item) => item.productId !== productId),
          };
        }),
      increaseQuantity: (productId) =>
        set((state) => {
          return {
            cartItems: state.cartItems.map((item) =>
              item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item,
            ),
          };
        }),
      decreaseQuantity: (productId) =>
        set((state) => {
          return {
            cartItems: state.cartItems.map((item) =>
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
        cartItems: state.cartItems,
      }),
    },
  ),
);
