import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import GlobalFooter from './GlobalFooter';

describe('GlobalFooter', () => {
  it('shows the يَنبوع wordmark, linking home (NAB-145)', () => {
    render(<GlobalFooter />);
    expect(screen.getByRole('link', { name: 'يَنبوع' })).toHaveAttribute('href', '/');
    expect(screen.getByTestId('brand-logo')).toBeInTheDocument();
  });
});
