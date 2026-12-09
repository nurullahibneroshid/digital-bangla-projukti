// Digital Bangla Projukti — shared site header + footer, used on every page.
// The header has the hamburger menu, brand, header search, language
// toggle (EN / বাংলা) and dark-mode toggle. The footer links every
// section, including the admin panel. Language and theme come from the
// LanguageProvider in layout.js, so the switcher works on every page.
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { SITE } from '../lib/data';
import { useLang } from './LanguageProvider';
import NavDrawer from './NavDrawer';

const NAV = [
  { href: '/', key: 'home' },
  { href: '/tools', key: 'tools' },
  { href: '/posts', key: 'posts' },
  { href: '/prompts', key: 'prompts' },
  { href: '/video-guides', key: 'videoGuides' },
  { href: '/quiz', key: 'quiz' },
  { href: '/bundles', key: 'bundles' },
  { href: '/plans', key: 'plans' },
  { href: '/points', key: 'points' },
  { href: '/group', key: 'group' },
  { href: '/events', key: 'events' },
  { href: '/track', key: 'track' },
  { href: '/reviews', key: 'reviews' },
  { href: '/submit', key: 'submit' },
  { href: '/favourites', key: 'favourites' },
  { href: '/account', key: 'account' },
  { href: '/story', key: 'story' },
  { href: '/about', key: 'about' },
];

export function SiteHeader() {
  const { lang, t, setLang, dark, toggleDark } = useLang();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [q, setQ] = useState('');
  const pathname = usePathname();
  const router = useRouter();

  function submitSearch(e) {
    e.preventDefault();
    if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`);
  }

  return (
    <header className="site-header">
      <div className="header-row">
        <button type="button" className="hamburger" onClick={() => setDrawerOpen(true)} aria-label={t.navOpen} aria-expanded={drawerOpen}>
          ☰
        </button>
        <Link href="/" className="brand">
          <span className="brand-mark">ডি</span>
          <span>
            <span className="brand-name">{SITE.nameBn}</span>
            <span className="brand-sub">{SITE.name}</span>
          </span>
        </Link>
        <form className="header-search" onSubmit={submitSearch} role="search">
          <input type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder={t.searchPlaceholder} aria-label={t.searchLabel} />
          <button className="btn" type="submit">🔍</button>
        </form>
        <div className="header-actions">
          <button type="button" className="chip header-chip" onClick={() => setLang(lang === 'en' ? 'bn' : 'en')} aria-label={t.navLanguage}>
            {lang === 'en' ? 'বাংলা' : 'EN'}
          </button>
          <button type="button" className="chip header-chip" onClick={toggleDark} aria-label={dark ? t.lightMode : t.darkMode} aria-pressed={dark}>
            {dark ? '☀️' : '🌙'}
          </button>
        </div>
      </div>
      <p className="header-tagline">{t.taglineShort}</p>
      <nav className="site-nav" aria-label="Main">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={pathname === n.href ? 'active' : ''}>{t[n.key]}</Link>
        ))}
      </nav>
      <NavDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        t={t}
        lang={lang}
        dark={dark}
        onToggleDark={toggleDark}
        onSetLang={setLang}
        pathname={pathname}
      />
    </header>
  );
}

export function SiteFooter() {
  const { t } = useLang();
  return (
    <footer className="site-footer">
      <p><strong>{SITE.nameBn}</strong> — {t.tagline}</p>
      <p>
        <a href={SITE.facebook} target="_blank" rel="noreferrer">{t.facebookPage}</a>
        {' · '}
        <Link href="/about">{t.about}</Link>
        {' · '}
        <Link href="/story">{t.story}</Link>
        {' · '}
        <Link href="/reviews">{t.reviews}</Link>
        {' · '}
        <Link href="/submit">{t.submit}</Link>
        {' · '}
        <Link href="/privacy">{t.privacy}</Link>
        {' · '}
        <Link href="/terms">{t.terms}</Link>
        {' · '}
        <Link href="/admin">{t.admin}</Link>
      </p>
      <p className="muted">সব পোস্ট যাচাই করে দেওয়া হয় — ভুল তথ্য পেলে জানাবেন।</p>
    </footer>
  );
}
