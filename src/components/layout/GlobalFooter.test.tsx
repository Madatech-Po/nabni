import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import GlobalFooter, { FOOTER_COLUMNS } from './GlobalFooter';

describe('GlobalFooter', () => {
  it('shows the يَنبوع wordmark, linking home (NAB-145)', () => {
    render(<GlobalFooter />);
    expect(screen.getByRole('link', { name: 'يَنبوع' })).toHaveAttribute('href', '/');
    expect(screen.getByTestId('brand-logo')).toBeInTheDocument();
  });
});

describe('GlobalFooter links and copy (NAB-146)', () => {
  it('renders every link from FOOTER_COLUMNS', () => {
    render(<GlobalFooter />);
    for (const column of FOOTER_COLUMNS) {
      for (const { href, label } of column.links) {
        expect(screen.getByRole('link', { name: label })).toHaveAttribute('href', href);
      }
    }
  });

  it('names يَنبوع in the copyright and says nothing about Egypt', () => {
    render(<GlobalFooter />);
    expect(screen.getByText(/© \d{4} يَنبوع/)).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent('مصر');
  });
});

describe('GlobalFooter legal links (NAB-159)', () => {
  it('lists the privacy policy and the terms in FOOTER_COLUMNS', () => {
    const links = FOOTER_COLUMNS.flatMap((column) => column.links);
    expect(links).toContainEqual({ href: '/privacy', label: 'سياسة الخصوصية' });
    expect(links).toContainEqual({ href: '/terms', label: 'الشروط والأحكام' });
  });

  it('links to the privacy policy and the terms', () => {
    render(<GlobalFooter />);
    expect(screen.getByRole('link', { name: 'سياسة الخصوصية' })).toHaveAttribute('href', '/privacy');
    expect(screen.getByRole('link', { name: 'الشروط والأحكام' })).toHaveAttribute('href', '/terms');
  });
});
