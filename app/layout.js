import './globals.css';
import { Hind_Siliguri, Plus_Jakarta_Sans } from 'next/font/google';
import { SITE } from '../lib/data';
import { LanguageProvider, DarkModeScript } from '../components/LanguageProvider';
import { ThemeApplier, ThemeScript } from '../components/ThemeApplier';
import { SiteHeader, SiteFooter } from '../components/SiteHeader';
import ViewBeacon from '../components/ViewBeacon';
import PwaRegister from '../components/PwaRegister';

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-jakarta',
  display: 'swap',
});
const hind = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-hind',
  display: 'swap',
});

export const metadata = {
  title: `${SITE.name} — ${SITE.nameBn}`,
  description: SITE.taglineBn,
  keywords: ['Digital Bangla Projukti', 'ডিজিটাল বাংলা প্রযুক্তি', 'Bangla technology', 'প্রযুক্তি', 'tool guide Bangla', 'prompt Bangla'],
  alternates: { canonical: SITE.url },
  openGraph: {
    title: `${SITE.name} — ${SITE.nameBn}`,
    description: SITE.taglineBn,
    url: SITE.url,
    siteName: SITE.name,
    locale: 'bn_BD',
    type: 'website',
    images: [{ url: `${SITE.url}/cover.jpg`, width: 1200, height: 630, alt: SITE.nameBn }],
  },
  manifest: '/manifest.json',
};

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <head>
        <DarkModeScript />
        <ThemeScript />
      </head>
      <body className={`${jakarta.variable} ${hind.variable}`}>
        <ThemeApplier />
        <LanguageProvider>
          <PwaRegister />
          <ViewBeacon />
          <SiteHeader />
          <main className="container">{children}</main>
          <SiteFooter />
        </LanguageProvider>
      </body>
    </html>
  );
}
