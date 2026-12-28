import { beforeEach, describe, expect, it } from 'vitest';
import { useCartStore } from './cartStore';

beforeEach(() => {
  useCartStore.setState({ cartItems: [] });
});

describe('addProduct', () => {
  it('adds a new product if it is not in the cart', () => {
    useCartStore.getState().addProduct(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([{ productId: 5, quantity: 1 }]);
  });

  it('increases quantity if product is already in the cart', () => {
    useCartStore.getState().addProduct(1);
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([
      { productId: 1, quantity: 1 },
      { productId: 5, quantity: 2 },
    ]);
  });
});

describe('removeProduct', () => {
  it('removes the product regardless of its quantity without affecting other products', () => {
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(1);
    useCartStore.getState().removeProduct(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([{ productId: 1, quantity: 1 }]);
  });
});

describe('increaseQuantity', () => {
  it('increases the quantity of a product', () => {
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(1);
    useCartStore.getState().increaseQuantity(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([
      { productId: 5, quantity: 2 },
      { productId: 1, quantity: 1 },
    ]);
  });
});

describe('decreaseQuantity', () => {
  it('decreases the quantity of a product', () => {
    useCartStore.getState().addProduct(5);
    useCartStore.getState().addProduct(5);
    useCartStore.getState().decreaseQuantity(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([{ productId: 5, quantity: 1 }]);
  });

  it('does not affect the product with quantity 1', () => {
    useCartStore.getState().addProduct(5);
    useCartStore.getState().decreaseQuantity(5);
    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([{ productId: 5, quantity: 1 }]);
  });
});
