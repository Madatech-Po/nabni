import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import PrivacyPage from '@/app/(public)/privacy/page';
import TermsPage from '@/app/(public)/terms/page';
import { BRAND_NAME, LEGAL_DRAFT, LEGAL_DRAFT_NOTICE } from './legalConfig';

// The two real pages, with their real text (NAB-159).
describe('privacy and terms pages', () => {
  it('the privacy page covers what we collect, who sees it, storage, rights and children', () => {
    render(<PrivacyPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'سياسة الخصوصية' })).toBeInTheDocument();
    const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of ['البيانات التي نجمعها', 'من يرى بياناتك', 'أين تُخزَّن بياناتك', 'مدة الاحتفاظ بالبيانات', 'حقوقك', 'بيانات الأطفال', 'أمن البيانات', 'تواصل معنا']) {
      expect(sections.some((s) => s.includes(title))).toBe(true);
    }
    expect(screen.getAllByText(new RegExp(BRAND_NAME)).length).toBeGreaterThan(0);
    expect(screen.getByText(/Supabase/)).toBeInTheDocument();
  });

  it('the terms page covers verification, the intermediary role, moderation and liability', () => {
    render(<TermsPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'الشروط والأحكام' })).toBeInTheDocument();
    const sections = screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent ?? '');
    for (const title of ['من يحق له استخدام المنصة', 'الحسابات', 'التحقق من المعلمين', 'مسؤوليات أولياء الأمور', 'مسؤوليات المعلمين', 'المنصة وسيط فقط', 'المحتوى الممنوع', 'المراجعة وإيقاف الحسابات', 'حدود المسؤولية', 'تواصل معنا']) {
      expect(sections.some((s) => s.includes(title))).toBe(true);
    }
    expect(screen.getByText(/لا تتم أي مدفوعات عبر المنصة/)).toBeInTheDocument();
  });

  it.each([
    ['privacy', PrivacyPage],
    ['terms', TermsPage],
  ])('the %s page shows the draft banner exactly when LEGAL_DRAFT is on', (_name, Page) => {
    render(<Page />);

    if (LEGAL_DRAFT) {
      expect(screen.getByRole('alert')).toHaveTextContent(LEGAL_DRAFT_NOTICE);
    } else {
      expect(screen.queryByText(LEGAL_DRAFT_NOTICE)).not.toBeInTheDocument();
    }
  });
});
