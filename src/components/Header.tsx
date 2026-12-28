import { NavLink } from 'react-router';
import { CartSummary } from './CartSummary';

export function Header() {
  return (
    <header>
      <h1>Mini-shop</h1>
      <nav aria-label="Main navigation">
        <NavLink to="/products">Products</NavLink>

        <NavLink to="/cart" aria-label="Cart">
          Cart
          <CartSummary />
        </NavLink>
      </nav>

      <button type="button" aria-label="Toggle theme">
        Dark theme
      </button>
    </header>
  );
}
