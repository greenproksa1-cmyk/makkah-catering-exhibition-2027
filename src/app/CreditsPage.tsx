import type { Locale } from '@/lib/i18n';
import type { Dictionary } from '@/lib/types';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';

const COPY = {
  ar: {
    title: 'حقوق الصور',
    lead: 'نشكر المصورين والجهات التي أتاحت صورها للاستخدام.',
    heading: 'صور مكة المكرمة (ويكيميديا كومنز)',
    items: [
      'الكعبة المشرّفة والمسجد الحرام: معتز إقبارية، رخصة CC BY-SA 3.0.',
      'الطائفون حول الكعبة: عدلي واحد.',
      'المنطقة المركزية في مكة المكرمة: وكالة الأنباء السعودية (واس).',
      'برج الساعة في مكة المكرمة: مساهمو ويكيميديا كومنز.',
    ],
    license: 'نص الرخصة',
    note: 'صور الطعام والضيافة مرخّصة للاستخدام من Unsplash.',
  },
  en: {
    title: 'Image credits',
    lead: 'We thank the photographers and organisations who made their images available.',
    heading: 'Makkah photography (Wikimedia Commons)',
    items: [
      'Kaaba and Masjid al-Haram: Moataz Egbaria, CC BY-SA 3.0.',
      'Pilgrims around the Kaaba: Adli Wahid.',
      'Makkah central area: Saudi Press Agency (SPA).',
      'Makkah Clock Tower: Wikimedia Commons contributors.',
    ],
    license: 'Licence text',
    note: 'Food and hospitality photography is used under the Unsplash licence.',
  },
} as const;

export function CreditsPage({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const c = COPY[locale];
  return (
    <>
      <Header locale={locale} dict={dict} />
      <main id="main" className="bg-surface pt-[calc(var(--header-h)+3rem)] pb-20">
        <div className="shell max-w-3xl">
          <h1 className="font-display text-display-lg text-navy-950">{c.title}</h1>
          <p className="mt-4 text-body-lg leading-[1.9] text-navy-700">{c.lead}</p>
          <h2 className="mt-10 font-display text-xl text-navy-900">{c.heading}</h2>
          <ul className="mt-4 list-disc space-y-2 ps-6 text-body leading-[1.9] text-navy-800">
            {c.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="mt-4 text-body-sm">
            <a
              href="https://creativecommons.org/licenses/by-sa/3.0/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-700 underline underline-offset-4"
            >
              CC BY-SA 3.0: {c.license}
            </a>
          </p>
          <p className="mt-8 text-body-sm text-navy-600">{c.note}</p>
        </div>
      </main>
      <Footer locale={locale} dict={dict} />
    </>
  );
}
