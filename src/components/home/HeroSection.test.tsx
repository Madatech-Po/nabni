import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const push = vi.fn();
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

import HeroSection, { educatorSearchHref } from './HeroSection';

const SEARCH_LABEL = 'ابحث عن متخصص، مادة، أو محافظة';

beforeEach(() => {
  push.mockReset();
});

describe('educatorSearchHref (NAB-130)', () => {
  it('puts the trimmed text in q', () => {
    expect(educatorSearchHref('  تخاطب ')).toBe(`/educators?q=${encodeURIComponent('تخاطب')}`);
  });

  it('goes to the whole directory when the text is empty', () => {
    expect(educatorSearchHref('   ')).toBe('/educators');
  });

  it('encodes characters that would break the URL', () => {
    expect(educatorSearchHref('a&b=c')).toBe('/educators?q=a%26b%3Dc');
  });
});

describe('HeroSection search (NAB-130)', () => {
  it('searches the directory when Enter is pressed', async () => {
    render(<HeroSection />);

    await userEvent.type(screen.getByRole('textbox', { name: SEARCH_LABEL }), 'منى{Enter}');

    expect(push).toHaveBeenCalledWith(`/educators?q=${encodeURIComponent('منى')}`);
  });

  it('searches the directory from the search button', async () => {
    render(<HeroSection />);

    await userEvent.type(screen.getByRole('textbox', { name: SEARCH_LABEL }), 'رياضيات');
    await userEvent.click(screen.getByRole('button', { name: 'ابحث عن متخصص' }));

    expect(push).toHaveBeenCalledWith(`/educators?q=${encodeURIComponent('رياضيات')}`);
  });

  it('opens the whole directory when the box is empty', async () => {
    render(<HeroSection />);

    await userEvent.click(screen.getByRole('button', { name: 'ابحث عن متخصص' }));

    expect(push).toHaveBeenCalledWith('/educators');
  });
});

describe('HeroSection buttons follow the viewer (NAB-170 to NAB-173)', () => {
  const link = (name: string) => screen.queryByRole('link', { name });

  it.each(['visitor', 'parent', 'educator', 'admin'] as const)('never offers %s a request form', (role) => {
    render(<HeroSection viewerRole={role} />);

    expect(link('أنشئ طلبًا')).toBeNull();
  });

  it('offers visitors joining as an educator', () => {
    render(<HeroSection />);

    expect(link('انضم كمتخصص')).toHaveAttribute('href', '/register?role=educator');
    expect(link('تصفّح طلبات أولياء الأمور')).toBeNull();
  });

  it.each(['parent', 'admin'] as const)('shows %s the search only', (role) => {
    render(<HeroSection viewerRole={role} />);

    expect(link('انضم كمتخصص')).toBeNull();
    expect(link('تصفّح طلبات أولياء الأمور')).toBeNull();
  });

  it('gives educators the open requests instead of the educator search', () => {
    render(<HeroSection viewerRole="educator" />);

    expect(link('تصفّح طلبات أولياء الأمور')).toHaveAttribute('href', '/requests');
    expect(screen.queryByRole('search')).toBeNull();
    expect(screen.queryByRole('button', { name: 'ابحث عن متخصص' })).toBeNull();
    expect(link('انضم كمتخصص')).toBeNull();
  });

  it.each(['visitor', 'parent', 'admin'] as const)('keeps the educator search for %s', (role) => {
    render(<HeroSection viewerRole={role} />);

    expect(screen.getByRole('search')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'ابحث عن متخصص' })).toBeInTheDocument();
  });
});
