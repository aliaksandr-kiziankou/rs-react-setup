import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import { useCartStore } from '../store/cartStore';
import { CartSummary } from './CartSummary';

beforeEach(() => {
  useCartStore.setState({ cartItems: [] });
});

describe('cartSummary', () => {
  it('shows 0 items and $0.00 for empty cart', () => {
    render(<CartSummary />);

    expect(screen.getByText('0 items')).toBeInTheDocument();
    expect(screen.getByText('$0.00')).toBeInTheDocument();
  });

  it('shows correct total and item count for two identical products', () => {
    const product = useCartStore.getState().products[0];

    useCartStore.setState({
      cartItems: [{ productId: product.id, quantity: 2 }],
    });

    render(<CartSummary />);

    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('$599.98')).toBeInTheDocument();
  });

  it('shows $0.00 for unknown products', () => {
    useCartStore.setState({
      cartItems: [{ productId: 1001, quantity: 2 }],
    });

    render(<CartSummary />);

    expect(screen.getByText('2 items')).toBeInTheDocument();
    expect(screen.getByText('$0.00')).toBeInTheDocument();
  });
});
