import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';

vi.mock('@/utils/supabase/client', () => ({ createClient: () => ({ auth: {} }) }));
vi.mock('next/navigation', () => ({
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
  useSearchParams: () => new URLSearchParams(),
}));

import LoginPage from './login/page';
import RegisterPage from './register/page';

describe('auth pages carry the يَنبوع wordmark (NAB-145)', () => {
  it.each([
    ['login', LoginPage],
    ['register', RegisterPage],
  ])('%s links home from the wordmark', (_page, Page) => {
    render(<Page />);
    expect(screen.getByRole('link', { name: 'يَنبوع' })).toHaveAttribute('href', '/');
  });
});
