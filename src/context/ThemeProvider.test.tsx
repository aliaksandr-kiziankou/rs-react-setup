import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useContext } from 'react';
import { ThemeContext } from './ThemeContext';
import { ThemeProvider } from './ThemeProvider';

function TestComponent() {
  const context = useContext(ThemeContext);

  if (!context) return null;

  return (
    <>
      <span>{context.theme}</span>
      <button onClick={context.toggleTheme}>Toggle theme</button>
    </>
  );
}

describe('ThemeProvider', () => {
  it('shows light theme by default', () => {
    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    expect(screen.getByText('light')).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });

  it('toggle switches the theme', async () => {
    const user = userEvent.setup();

    render(
      <ThemeProvider>
        <TestComponent />
      </ThemeProvider>,
    );

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');

    const toggleButton = screen.getByRole('button', { name: 'Toggle theme' });
    await user.click(toggleButton);

    expect(document.documentElement).toHaveAttribute('data-theme', 'dark');

    await user.click(toggleButton);

    expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  });
});
