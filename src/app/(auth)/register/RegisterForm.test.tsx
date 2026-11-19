import { beforeEach, describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';

const signUp = vi.fn();
const router = { push: vi.fn(), refresh: vi.fn() };
let params = new URLSearchParams();

vi.mock('@/utils/supabase/client', () => ({ createClient: () => ({ auth: { signUp } }) }));
vi.mock('next/navigation', () => ({
  useRouter: () => router,
  useSearchParams: () => params,
}));

import RegisterForm from './RegisterForm';
import { NETWORK_ERROR } from '@/utils/authErrors';

async function fill(email: string, password: string) {
  await userEvent.type(screen.getByLabelText(/الاسم الأول/), 'منى');
  await userEvent.type(screen.getByLabelText(/الاسم الأخير/), 'أحمد');
  await userEvent.type(screen.getByLabelText(/البريد الإلكتروني/), email);
  await userEvent.type(screen.getByLabelText(/كلمة المرور/), password);
  await userEvent.click(screen.getByRole('button', { name: 'إنشاء حساب' }));
}

beforeEach(() => {
  params = new URLSearchParams();
  signUp.mockReset();
  router.push.mockReset();
  router.refresh.mockReset();
});

describe('RegisterForm', () => {
  it('shows Arabic messages under the fields and sends nothing', async () => {
    render(<RegisterForm />);

    await userEvent.click(screen.getByRole('button', { name: 'إنشاء حساب' }));

    expect(screen.getByText('اكتب الاسم الأول')).toBeInTheDocument();
    expect(screen.getByText('اكتب البريد الإلكتروني')).toBeInTheDocument();
    expect(screen.getByText('اكتب كلمة المرور')).toBeInTheDocument();
    expect(signUp).not.toHaveBeenCalled();
  });

  it('explains an email typed with the Arabic keyboard', async () => {
    render(<RegisterForm />);

    await fill('سشينشكينك', 'secret1');

    expect(screen.getByText(/البريد الإلكتروني مكتوب بحروف عربية/)).toBeInTheDocument();
    expect(signUp).not.toHaveBeenCalled();
  });

  it('keeps email and password left-to-right', () => {
    render(<RegisterForm />);

    expect(screen.getByLabelText(/البريد الإلكتروني/)).toHaveAttribute('dir', 'ltr');
    expect(screen.getByLabelText(/كلمة المرور/)).toHaveAttribute('dir', 'ltr');
  });

  it('shows Supabase errors in Arabic', async () => {
    signUp.mockResolvedValue({ data: {}, error: { code: 'user_already_exists', message: 'User already registered' } });
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    expect(await screen.findByText(/هذا البريد مسجّل بالفعل/)).toBeInTheDocument();
    expect(router.push).not.toHaveBeenCalled();
  });

  it('recovers when sign-up throws instead of returning an error (NAB-136)', async () => {
    signUp.mockRejectedValue(new TypeError('Failed to fetch'));
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    expect(await screen.findByText(NETWORK_ERROR)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'إنشاء حساب' })).toBeEnabled();
    expect(screen.getByLabelText(/البريد الإلكتروني/)).toBeEnabled();
    expect(router.push).not.toHaveBeenCalled();
  });

  it('asks to confirm the email when sign-up returns no session', async () => {
    signUp.mockResolvedValue({ data: { user: { id: 'u1' }, session: null }, error: null });
    render(<RegisterForm />);

    await fill(' mona@example.com ', 'secret1');

    expect(await screen.findByText(/أرسلنا رسالة تأكيد إلى mona@example.com/)).toBeInTheDocument();
    // The link signs them in directly (NAB-122), so there is no "then log in" step any more.
    expect(screen.getByText(/افتح الرسالة واضغط على الرابط لتفعيل حسابك والدخول مباشرة/)).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'سجّل الدخول' })).not.toBeInTheDocument();
    expect(signUp).toHaveBeenCalledWith(expect.objectContaining({ email: 'mona@example.com', password: 'secret1' }));
    expect(router.push).not.toHaveBeenCalled();
  });

  it('sends the confirmation link to /auth/confirm on this site', async () => {
    signUp.mockResolvedValue({ data: { user: { id: 'u1' }, session: null }, error: null });
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    await vi.waitFor(() => expect(signUp).toHaveBeenCalled());
    expect(signUp.mock.calls[0][0].options.emailRedirectTo).toBe(`${window.location.origin}/auth/confirm`);
  });

  it('goes to the dashboard when sign-up logs the user in', async () => {
    signUp.mockResolvedValue({ data: { user: { id: 'u1' }, session: { access_token: 't' } }, error: null });
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    await vi.waitFor(() => expect(router.push).toHaveBeenCalledWith('/dashboard'));
  });

  it('follows a safe internal redirectTo after sign-up', async () => {
    params = new URLSearchParams('redirectTo=/parent/requests');
    signUp.mockResolvedValue({ data: { user: { id: 'u1' }, session: { access_token: 't' } }, error: null });
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    await vi.waitFor(() => expect(router.push).toHaveBeenCalledWith('/parent/requests'));
  });

  it('never leaves the site for an unsafe redirectTo (NAB-126)', async () => {
    params = new URLSearchParams();
    params.set('redirectTo', '//evil.com');
    signUp.mockResolvedValue({ data: { user: { id: 'u1' }, session: { access_token: 't' } }, error: null });
    render(<RegisterForm />);

    await fill('mona@example.com', 'secret1');

    await vi.waitFor(() => expect(router.push).toHaveBeenCalledWith('/dashboard'));
  });

  it('says that signing up accepts the terms and the privacy policy, with links to both (NAB-159)', () => {
    render(<RegisterForm />);

    expect(screen.getByText(/بإنشاء حسابك فإنك توافق على/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'الشروط والأحكام' })).toHaveAttribute('href', '/terms');
    expect(screen.getByRole('link', { name: 'سياسة الخصوصية' })).toHaveAttribute('href', '/privacy');
    expect(screen.queryByRole('checkbox')).not.toBeInTheDocument();
  });
});
