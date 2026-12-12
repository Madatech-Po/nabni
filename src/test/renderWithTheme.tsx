import type { ReactElement } from 'react';
import { render, type RenderOptions } from '@testing-library/react';
import AppThemeProvider from '@/theme/ThemeProvider';

// jsdom has no matchMedia; the colour-scheme provider reads it for the device setting. A light device.
if (typeof window !== 'undefined' && typeof window.matchMedia !== 'function') {
  window.matchMedia = ((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  })) as unknown as typeof window.matchMedia;
}

/** render() inside the app's theme provider, for components that use the colour scheme (NAB-166). */
export function renderWithTheme(ui: ReactElement, options?: Omit<RenderOptions, 'wrapper'>) {
  return render(ui, { wrapper: AppThemeProvider, ...options });
}
