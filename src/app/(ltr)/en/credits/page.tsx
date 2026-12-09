import type { Metadata } from 'next';
import { getDictionary } from '@/lib/dictionary';
import { CreditsPage } from '../../../CreditsPage';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'Image credits',
  alternates: { canonical: '/en/credits' },
  robots: { index: false, follow: true },
};

export default function EnCreditsRoute() {
  return <CreditsPage locale="en" dict={getDictionary('en')} />;
}
