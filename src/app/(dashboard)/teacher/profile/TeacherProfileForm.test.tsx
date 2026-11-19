import { beforeEach, describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const updateEducatorProfile = vi.fn();
const router = { push: vi.fn(), refresh: vi.fn() };

vi.mock('@/services/lookups', () => ({
  getGovernorates: () => Promise.resolve([{ id: 3, name_ar: 'القاهرة' }]),
  getServiceCategories: () => Promise.resolve([{ id: 1, name_ar: 'تأسيس قراءة', slug: 'reading' }]),
  getEducationLevels: () => Promise.resolve([{ id: 2, name_ar: 'ابتدائي', min_age: 6, max_age: 12 }]),
}));
vi.mock('@/services/profile', () => ({
  updateEducatorProfile: (...args: unknown[]) => updateEducatorProfile(...args),
  uploadAvatar: vi.fn(),
}));
vi.mock('next/navigation', () => ({ useRouter: () => router }));

import TeacherProfileForm from './TeacherProfileForm';
import { PHONE_ERROR, WHATSAPP_ERROR } from '@/utils/phone';

async function pick(label: RegExp, option: string) {
  await userEvent.click(screen.getByRole('combobox', { name: label }));
  await userEvent.click(within(screen.getByRole('listbox')).getByText(new RegExp(option)));
  await userEvent.keyboard('{Escape}');
}

/** Renders the form and fills the phone fields; subjects and levels too unless `complete` is false. */
async function fill({ phone, whatsapp = '', complete = true }: { phone: string; whatsapp?: string; complete?: boolean }) {
  render(<TeacherProfileForm userId="u1" defaultFullName="منى" />);
  const phoneInput = await screen.findByLabelText(/^رقم الهاتف/);
  fireEvent.change(phoneInput, { target: { value: phone } });
  if (whatsapp) fireEvent.change(screen.getByLabelText(/رقم الواتساب/), { target: { value: whatsapp } });
  if (complete) {
    await pick(/الخدمات التي تقدمها/, 'تأسيس قراءة');
    await pick(/المراحل التعليمية/, 'ابتدائي');
  }
  fireEvent.submit(phoneInput.closest('form')!);
}

beforeEach(() => {
  updateEducatorProfile.mockReset().mockResolvedValue(undefined);
  router.push.mockReset();
});

describe('TeacherProfileForm phone and WhatsApp (NAB-151)', () => {
  it('shows Gulf placeholders on left-to-right fields', async () => {
    render(<TeacherProfileForm userId="u1" defaultFullName="منى" />);
    for (const input of [await screen.findByLabelText(/^رقم الهاتف/), screen.getByLabelText(/رقم الواتساب/)]) {
      expect(input).toHaveAttribute('placeholder', '+966 5x xxx xxxx');
      expect(input).toHaveAttribute('dir', 'ltr');
    }
  });

  it.each(['0501234567', '+20223456789', 'garbage'])('rejects phone %j with the Arabic message', async (phone) => {
    await fill({ phone, complete: false });

    expect(await screen.findByRole('alert')).toHaveTextContent(PHONE_ERROR);
    expect(updateEducatorProfile).not.toHaveBeenCalled();
  });

  it.each(['36123456', '+971451234567'])('rejects WhatsApp %j with its own message', async (whatsapp) => {
    await fill({ phone: '01012345678', whatsapp, complete: false });

    expect(await screen.findByRole('alert')).toHaveTextContent(WHATSAPP_ERROR);
    expect(updateEducatorProfile).not.toHaveBeenCalled();
  });

  it('keeps an Egyptian phone valid and saves both numbers as E.164', async () => {
    await fill({ phone: '010 1234 5678', whatsapp: '+971 55 123 4567' });

    await vi.waitFor(() => expect(updateEducatorProfile).toHaveBeenCalled());
    expect(updateEducatorProfile.mock.calls[0][1]).toMatchObject({
      phone: '+201012345678',
      whatsapp_number: '+971551234567',
    });
  }, 15_000); // MUI multi-selects are slow under a full parallel run

  it('saves a Gulf phone and no WhatsApp as null', async () => {
    await fill({ phone: '00966501234567' });

    await vi.waitFor(() => expect(updateEducatorProfile).toHaveBeenCalled());
    expect(updateEducatorProfile.mock.calls[0][1]).toMatchObject({ phone: '+966501234567', whatsapp_number: null });
  }, 15_000);
});
