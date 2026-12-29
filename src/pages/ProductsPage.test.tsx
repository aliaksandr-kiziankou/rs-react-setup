import { beforeEach, describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import { useCartStore } from '../store/cartStore';
import { ProductsPage } from './ProductsPage';
import userEvent from '@testing-library/user-event';

beforeEach(() => {
  useCartStore.setState({ cartItems: [] });
});

describe('ProductsPage', () => {
  it('shows products without marks', () => {
    render(<ProductsPage />);

    expect(screen.queryByLabelText('In cart')).not.toBeInTheDocument();
    expect(screen.getByText('Portal Gun')).toBeInTheDocument();
    expect(screen.getByText('Plumbus')).toBeInTheDocument();
  });

  it('shows marks on products added to cart', async () => {
    const user = userEvent.setup();

    render(<ProductsPage />);

    const heading = screen.getByRole('heading', { name: 'Portal Gun' });
    const card = heading.closest('article');

    if (!card) throw new Error('Product card not found');

    const addButton = within(card).getByRole('button', { name: 'Add to cart' });
    await user.click(addButton);

    expect(screen.queryByLabelText('In cart')).toBeInTheDocument();
  });
});
