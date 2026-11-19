import { describe, expect, it } from 'vitest';
import { render, screen } from '@testing-library/react';
import AboutPage from './about/page';
import FaqPage from './faq/page';

describe('marketing pages (NAB-146)', () => {
  it('about introduces يَنبوع to Gulf families', () => {
    render(<AboutPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'عن يَنبوع' })).toBeInTheDocument();
    expect(document.body).toHaveTextContent('الخليج');
    expect(document.body).not.toHaveTextContent('مصر');
  });

  it('FAQ answers the main questions', () => {
    render(<FaqPage />);
    expect(screen.getByRole('heading', { level: 1, name: 'الأسئلة الشائعة' })).toBeInTheDocument();
    expect(screen.getByText('كيف أبدأ كولي أمر؟')).toBeInTheDocument();
    expect(screen.getByText('هل المختصون موثّقون؟')).toBeInTheDocument();
    expect(document.body).not.toHaveTextContent('جاري التطوير');
  });
});
