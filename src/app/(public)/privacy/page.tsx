import type { Metadata } from 'next';
import LegalPage from '@/components/legal/LegalPage';
import { privacyPolicy } from '@/components/legal/privacyContent';

export const metadata: Metadata = { title: privacyPolicy.title };

export default function PrivacyPage() {
  return <LegalPage document={privacyPolicy} />;
}
