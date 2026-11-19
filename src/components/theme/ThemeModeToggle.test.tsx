import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import AppThemeProvider from '@/theme/ThemeProvider';
import { COLOR_MODE_STORAGE_KEY } from '@/theme/colorMode';
import ThemeModeToggle, { TO_DARK_LABEL, TO_LIGHT_LABEL } from './ThemeModeToggle';

let prefersDark = false;

function mockMatchMedia() {
  window.matchMedia = vi.fn((query: string) => ({
    matches: query.includes('dark') ? prefersDark : false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })) as unknown as typeof window.matchMedia;
}

const renderToggle = () =>
  render(
    <AppThemeProvider>
      <ThemeModeToggle />
    </AppThemeProvider>,
  );

beforeEach(() => {
  prefersDark = false;
  localStorage.clear();
  document.documentElement.removeAttribute('data-mui-color-scheme');
  mockMatchMedia();
});

afterEach(() => {
  localStorage.clear();
});

describe('ThemeModeToggle (NAB-143)', () => {
  it('follows a light device by default and offers dark mode', async () => {
    renderToggle();

    expect(await screen.findByRole('button', { name: TO_DARK_LABEL })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'light');
  });

  it('follows a dark device by default and offers light mode', async () => {
    prefersDark = true;
    renderToggle();

    expect(await screen.findByRole('button', { name: TO_LIGHT_LABEL })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'dark');
  });

  it('switches to dark and remembers the choice', async () => {
    renderToggle();
    fireEvent.click(await screen.findByRole('button', { name: TO_DARK_LABEL }));

    expect(await screen.findByRole('button', { name: TO_LIGHT_LABEL })).toBeInTheDocument();
    await waitFor(() => expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'dark'));
    expect(localStorage.getItem(COLOR_MODE_STORAGE_KEY)).toBe('dark');
  });

  it('switches back to light', async () => {
    localStorage.setItem(COLOR_MODE_STORAGE_KEY, 'dark');
    renderToggle();
    fireEvent.click(await screen.findByRole('button', { name: TO_LIGHT_LABEL }));

    expect(await screen.findByRole('button', { name: TO_DARK_LABEL })).toBeInTheDocument();
    expect(localStorage.getItem(COLOR_MODE_STORAGE_KEY)).toBe('light');
  });

  it('restores a stored choice over the device setting', async () => {
    prefersDark = true;
    localStorage.setItem(COLOR_MODE_STORAGE_KEY, 'light');
    renderToggle();

    expect(await screen.findByRole('button', { name: TO_DARK_LABEL })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('data-mui-color-scheme', 'light');
  });
});
