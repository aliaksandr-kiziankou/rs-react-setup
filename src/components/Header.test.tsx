import { describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { Header } from './Header';

describe('Header', () => {
  it('throws an error when used outside ThemeProvider', () => {
    expect(() =>
      render(
        <MemoryRouter>
          <Header />
        </MemoryRouter>,
      ),
    ).toThrow('Header must be used within ThemeProvider');
  });
});
