import './globals.css';
import { Hind_Siliguri, Plus_Jakarta_Sans } from 'next/font/google';
import Link from 'next/link';
import { SITE } from '../lib/data';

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
  },
};

const NAV = [
  { href: '/', label: 'হোম', labelEn: 'Home' },
  { href: '/tools', label: 'টুল', labelEn: 'Tools' },
  { href: '/posts', label: 'পোস্ট', labelEn: 'Posts' },
  { href: '/prompts', label: 'প্রম্পট', labelEn: 'Prompts' },
  { href: '/video-guides', label: 'ভিডিও গাইড', labelEn: 'Video guides' },
  { href: '/quiz', label: 'কুইজ', labelEn: 'Quiz' },
  { href: '/board', label: 'বোর্ড গেম', labelEn: 'Board game' },
  { href: '/bundles', label: 'সেট', labelEn: 'Bundles' },
  { href: '/plans', label: 'পরিকল্পনা', labelEn: 'Plans' },
  { href: '/points', label: 'পয়েন্ট', labelEn: 'Points' },
  { href: '/group', label: 'দল', labelEn: 'Group' },
  { href: '/events', label: 'ওয়ার্কশপ', labelEn: 'Events' },
  { href: '/track', label: 'অগ্রগতি', labelEn: 'Progress' },
  { href: '/story', label: 'গল্প', labelEn: 'Story' },
  { href: '/about', label: 'আমাদের কথা', labelEn: 'About' },
];

export default function RootLayout({ children }) {
  return (
    <html lang="bn">
      <body className={`${jakarta.variable} ${hind.variable}`}>
        <header className="site-header">
          <Link href="/" className="brand">
            <span className="brand-mark">ডি</span>
            <span>
              <span className="brand-name">{SITE.nameBn}</span>
              <span className="brand-sub">{SITE.name}</span>
            </span>
          </Link>
          <nav className="site-nav">
            {NAV.map((n) => (
              <Link key={n.href} href={n.href}>{n.label}</Link>
            ))}
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <p><strong>{SITE.nameBn}</strong> — {SITE.taglineBn}</p>
          <p>
            <a href={SITE.facebook} target="_blank" rel="noreferrer">Facebook Page</a>
            {' · '}
            <Link href="/about">আমাদের কথা</Link>
            {' · '}
            <Link href="/story">গল্প</Link>
            {' · '}
            <Link href="/privacy">গোপনীয়তা</Link>
            {' · '}
            <Link href="/terms">শর্ত</Link>
            {' · '}
            <Link href="/admin">অ্যাডমিন</Link>
          </p>
          <p className="muted">সব পোস্ট যাচাই করে দেওয়া হয় — ভুল তথ্য পেলে জানাবেন।</p>
        </footer>
      </body>
    </html>
  );
}
