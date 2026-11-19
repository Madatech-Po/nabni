import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import Logo, { BRAND_NAME, LOGO_SIZES } from './Logo';

describe('Logo (NAB-145)', () => {
  it('writes يَنبوع with a decorative drop', () => {
    render(<Logo />);
    expect(screen.getByTestId('brand-logo')).toHaveTextContent(BRAND_NAME);
    expect(screen.getByTestId('brand-logo-drop')).toHaveAttribute('aria-hidden', 'true');
  });

  it.each(Object.entries(LOGO_SIZES))('uses the %s size (%ipx)', (size, px) => {
    render(<Logo size={size as keyof typeof LOGO_SIZES} />);
    expect(screen.getByTestId('brand-logo')).toHaveStyle({ fontSize: `${px}px` });
  });

  it('never goes below the 32px minimum', () => {
    render(<Logo size={20} />);
    expect(screen.getByTestId('brand-logo')).toHaveStyle({ fontSize: '32px' });
  });

  it('is plain text without href', () => {
    render(<Logo />);
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('links home with the brand as its accessible name', () => {
    render(<Logo href="/" size="sm" />);
    expect(screen.getByRole('link', { name: BRAND_NAME })).toHaveAttribute('href', '/');
  });
});
