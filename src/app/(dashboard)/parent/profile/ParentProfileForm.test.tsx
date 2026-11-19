import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';

const updateParentProfile = vi.fn();
const router = { push: vi.fn(), refresh: vi.fn() };

vi.mock('@/services/lookups', () => ({
  getGovernorates: () => Promise.resolve([{ id: 3, name_ar: 'الرياض' }]),
}));
vi.mock('@/services/profile', () => ({
  updateParentProfile: (...args: unknown[]) => updateParentProfile(...args),
}));
vi.mock('next/navigation', () => ({ useRouter: () => router }));

import ParentProfileForm from './ParentProfileForm';
import { PHONE_ERROR } from '@/utils/phone';

async function renderForm() {
  render(<ParentProfileForm userId="u1" />);
  return screen.findByLabelText(/رقم الهاتف/);
}

async function submitWithPhone(phone: string) {
  const input = await renderForm();
  fireEvent.change(input, { target: { value: phone } });
  fireEvent.submit(input.closest('form')!);
}

beforeEach(() => {
  updateParentProfile.mockReset().mockResolvedValue(undefined);
  router.push.mockReset();
});

describe('ParentProfileForm phone (NAB-151)', () => {
  it('shows a Gulf placeholder on a left-to-right field', async () => {
    const input = await renderForm();
    expect(input).toHaveAttribute('placeholder', '+966 5x xxx xxxx');
    expect(input).toHaveAttribute('dir', 'ltr');
  });

  it.each(['0501234567', '01312345678', '50012345', 'abc'])('rejects %j with the Arabic message', async (phone) => {
    await submitWithPhone(phone);

    expect(await screen.findByRole('alert')).toHaveTextContent(PHONE_ERROR);
    expect(screen.getByRole('alert')).toHaveTextContent('أدخله مع رمز الدولة');
    expect(updateParentProfile).not.toHaveBeenCalled();
  });

  it.each([
    ['+966 50 123 4567', '+966501234567'],
    ['00971551234567', '+971551234567'],
    ['+٩٦٥٦٠٠١٢٣٤٥', '+96560012345'],
    ['01012345678', '+201012345678'],
  ])('saves %j as %s', async (phone, expected) => {
    await submitWithPhone(phone);

    await vi.waitFor(() => expect(updateParentProfile).toHaveBeenCalled());
    expect(updateParentProfile.mock.calls[0][0]).toBe('u1');
    expect(updateParentProfile.mock.calls[0][1]).toMatchObject({ phone: expected });
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
  });
});
