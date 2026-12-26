import { NavLink } from 'react-router';

export function Header() {
  return (
    <header>
      <h1>Mini-shop</h1>
      <nav aria-label="Main navigation">
        <NavLink to="/products">Products</NavLink>

        <NavLink to="/cart">
          Cart
          <span>0 items</span>
          <span>$0.00</span>
        </NavLink>
      </nav>

      <button type="button" aria-label="Toggle theme">
        Dark theme
      </button>
    </header>
  );
}
