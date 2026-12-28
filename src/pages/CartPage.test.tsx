import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { useCartStore } from '../store/cartStore';
import { CartPage } from './CartPage';
import userEvent from '@testing-library/user-event';

beforeEach(() => {
  useCartStore.setState({ cartItems: [] });
});

describe('CartPage rendering', () => {
  it('shows Your cart is empty message for empty cart', () => {
    render(<CartPage />);

    expect(screen.getByText('Your cart is empty')).toBeInTheDocument();
  });

  it('shows products in the cart', () => {
    useCartStore.setState({
      cartItems: [{ productId: 1, quantity: 2 }],
    });

    render(<CartPage />);

    expect(screen.getByText('$299.99')).toBeInTheDocument();
    expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
    expect(screen.getByText('Portal Gun')).toBeInTheDocument();
  });
});

describe('CartPage quantity controls', () => {
  it('increases the quantity of an item', async () => {
    const user = userEvent.setup();

    useCartStore.setState({
      cartItems: [{ productId: 1, quantity: 1 }],
    });

    render(<CartPage />);

    const increaseButton = screen.getByRole('button', { name: 'Increase quantity' });
    await user.click(increaseButton);

    expect(screen.getByText('Quantity: 2')).toBeInTheDocument();
  });

  it('decreases the quantity of an item', async () => {
    const user = userEvent.setup();

    useCartStore.setState({
      cartItems: [{ productId: 1, quantity: 2 }],
    });

    render(<CartPage />);

    const decreaseButton = screen.getByRole('button', { name: 'Decrease quantity' });
    await user.click(decreaseButton);

    expect(screen.getByText('Quantity: 1')).toBeInTheDocument();
  });
});

describe('CartPage removing items', () => {
  it('removes the item', async () => {
    const user = userEvent.setup();

    useCartStore.setState({
      cartItems: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 3 },
      ],
    });

    render(<CartPage />);

    const productCard = screen.getByRole('article', {
      name: 'Plumbus',
    });

    const removeButton = within(productCard).getByRole('button', {
      name: /remove/iu,
    });

    await user.click(removeButton);

    const { cartItems } = useCartStore.getState();

    expect(cartItems).toEqual([{ productId: 1, quantity: 2 }]);
  });
});
