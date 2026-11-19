import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import LegalPage from './LegalPage';
import { LEGAL_DRAFT_NOTICE, LEGAL_LAST_UPDATED, type LegalDocument } from './legalConfig';

const document: LegalDocument = {
  title: 'عنوان الصفحة',
  intro: ['مقدمة الصفحة'],
  sections: [
    { title: 'قسم بقائمة', items: ['البند الأول', 'البند الثاني'], paragraphs: ['ملاحظة بعد القائمة'] },
    { title: 'قسم بفقرة', paragraphs: ['فقرة القسم'] },
  ],
};

describe('LegalPage (NAB-159)', () => {
  it('renders the title as h1, the last-updated date and every section', () => {
    render(<LegalPage document={document} draft={false} />);

    expect(screen.getByRole('heading', { level: 1, name: 'عنوان الصفحة' })).toBeInTheDocument();
    expect(screen.getByText(`آخر تحديث: ${LEGAL_LAST_UPDATED}`)).toBeInTheDocument();
    expect(screen.getByText('مقدمة الصفحة')).toBeInTheDocument();
    expect(screen.getAllByRole('heading', { level: 2 }).map((h) => h.textContent)).toEqual([
      '1. قسم بقائمة',
      '2. قسم بفقرة',
    ]);
    expect(screen.getAllByRole('listitem').map((li) => li.textContent)).toEqual(['البند الأول', 'البند الثاني']);
    expect(screen.getByText('ملاحظة بعد القائمة')).toBeInTheDocument();
    expect(screen.getByText('فقرة القسم')).toBeInTheDocument();
  });

  it('shows the draft banner while the text is a draft', () => {
    render(<LegalPage document={document} draft />);

    expect(screen.getByRole('alert')).toHaveTextContent(LEGAL_DRAFT_NOTICE);
  });

  it('hides the draft banner once the text is final', () => {
    render(<LegalPage document={document} draft={false} />);

    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    expect(screen.queryByText(LEGAL_DRAFT_NOTICE)).not.toBeInTheDocument();
  });

  it('links to the contact page', () => {
    render(<LegalPage document={document} draft={false} />);

    expect(screen.getByRole('link', { name: 'الانتقال إلى صفحة تواصل معنا' })).toHaveAttribute('href', '/contact');
  });
});
