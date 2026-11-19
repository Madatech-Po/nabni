import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { termsOfUse } from '@/components/legal/termsContent';

export const metadata: Metadata = { title: termsOfUse.title };

export default function TermsPage() {
  return <LegalPage document={termsOfUse} />;
}
