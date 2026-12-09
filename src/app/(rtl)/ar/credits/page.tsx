import type { Metadata } from 'next';
import { getDictionary } from '@/lib/dictionary';
import { CreditsPage } from '../../../CreditsPage';

export const dynamic = 'force-static';

export const metadata: Metadata = {
  title: 'حقوق الصور',
  alternates: { canonical: '/ar/credits' },
  robots: { index: false, follow: true },
};

export default function ArCreditsRoute() {
  return <CreditsPage locale="ar" dict={getDictionary('ar')} />;
}
