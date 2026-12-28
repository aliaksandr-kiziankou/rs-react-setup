import { NavLink } from 'react-router';
import { CartSummary } from './CartSummary';
import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';

export function Header() {
  const themeContext = useContext(ThemeContext);

  if (!themeContext) {
    throw new Error('Header must be used within ThemeProvider');
  }

  const { theme, toggleTheme } = themeContext;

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

      <button type="button" aria-label="Toggle theme" onClick={toggleTheme}>
        {theme === 'light' ? 'Dark theme' : 'Light theme'}
      </button>
    </header>
  );
}
