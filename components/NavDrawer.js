// Digital Bangla Projukti — hamburger navigation drawer.
// Every section of the site in one place, grouped and ordered most-used
// first, so any page is one tap away from anywhere on the site.
// UX standard (mirrors the Tahnur Nuraiz drawer): 48px tap targets,
// clear icon + label on every item, Escape closes, body scroll locks
// while open, no async data inside (renders instantly).
'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';
import { SITE } from '../lib/data';

export const NAV_GROUPS = (t, pathname) => [
  {
    heading: t.navSectionLearn,
    items: [
      { icon: '🏠', label: t.home, href: '/', active: pathname === '/' },
      { icon: '🔧', label: t.tools, href: '/tools', active: pathname === '/tools' },
      { icon: '🎁', label: t.freeResources, href: '/free-resources', active: pathname === '/free-resources' },
      { icon: '📰', label: t.posts, href: '/posts', active: pathname === '/posts' },
      { icon: '📡', label: t.news, href: '/news', active: pathname === '/news' },
      { icon: '💡', label: t.prompts, href: '/prompts', active: pathname === '/prompts' },
      { icon: '🎬', label: t.videoGuides, href: '/video-guides', active: pathname === '/video-guides' },
      { icon: '📝', label: t.submit, href: '/submit', active: pathname === '/submit' },
      { icon: '🔍', label: t.search, href: '/search', active: pathname === '/search' },
    ],
  },
  {
    heading: t.navSectionPlay,
    items: [
      { icon: '🤔', label: t.quiz, href: '/quiz', active: pathname === '/quiz' },
      { icon: '🎲', label: t.boardGame, href: '/board', active: pathname === '/board' },
      { icon: '📦', label: t.bundles, href: '/bundles', active: pathname === '/bundles' },
      { icon: '🗓️', label: t.plans, href: '/plans', active: pathname === '/plans' },
      { icon: '⭐', label: t.points, href: '/points', active: pathname === '/points' },
      { icon: '📈', label: t.track, href: '/track', active: pathname === '/track' },
    ],
  },
  {
    heading: t.navSectionCommunity,
    items: [
      { icon: '👥', label: t.group, href: '/group', active: pathname === '/group' },
      { icon: '🎉', label: t.events, href: '/events', active: pathname === '/events' },
      { icon: '💬', label: t.chatTitle, href: '/#chat', active: false },
      { icon: '🌟', label: t.reviews, href: '/reviews', active: pathname === '/reviews' },
      { icon: '♥', label: t.favourites, href: '/favourites', active: pathname === '/favourites' },
      { icon: '👤', label: t.account, href: '/account', active: pathname === '/account' },
    ],
  },
  {
    heading: t.navSectionAbout,
    items: [
      { icon: '📚', label: t.story, href: '/story', active: pathname === '/story' },
      { icon: 'ℹ️', label: t.about, href: '/about', active: pathname === '/about' },
      { icon: '👍', label: t.facebookPage, href: SITE.facebook, external: true },
    ],
  },
  {
    heading: t.navSectionLegal,
    items: [
      { icon: '🔒', label: t.privacy, href: '/privacy', active: pathname === '/privacy' },
      { icon: '📜', label: t.terms, href: '/terms', active: pathname === '/terms' },
    ],
  },
];

export default function NavDrawer({ open, onClose, t, lang, dark, onToggleDark, onSetLang, pathname }) {
  const closeRef = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  if (!open) return null;

  const groups = NAV_GROUPS(t, pathname);

  return (
    <div className="nav-drawer-overlay" onClick={onClose}>
      <div className="nav-drawer" role="dialog" aria-modal="true" aria-label={t.navOpen} onClick={(e) => e.stopPropagation()}>
        <div className="nav-drawer-head">
          <span className="nav-drawer-brand">{SITE.nameBn}</span>
          <button ref={closeRef} type="button" className="nav-drawer-close" onClick={onClose} aria-label={t.navClose}>✕</button>
        </div>
        <nav className="nav-drawer-body" aria-label={t.navOpen}>
          {groups.map((group) => (
            <div className="nav-drawer-group" key={group.heading}>
              <h3>{group.heading}</h3>
              {group.items.map((item) => {
                const inner = (
                  <>
                    <span className="nav-ico" aria-hidden="true">{item.icon}</span>
                    <span className="nav-label">{item.label}</span>
                    <span className="nav-chev" aria-hidden="true">›</span>
                  </>
                );
                if (item.external) {
                  return (
                    <a key={item.label} className="nav-drawer-item" href={item.href} target="_blank" rel="noopener noreferrer" onClick={onClose}>{inner}</a>
                  );
                }
                return (
                  <Link key={item.label} className={`nav-drawer-item${item.active ? ' active' : ''}`} href={item.href} onClick={onClose}>{inner}</Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="nav-drawer-foot">
          <div className="lang-toggle" role="group" aria-label={t.navLanguage}>
            <button type="button" className={lang === 'en' ? 'lang-btn active' : 'lang-btn'} onClick={() => onSetLang('en')} aria-pressed={lang === 'en'}>EN</button>
            <button type="button" className={lang === 'bn' ? 'lang-btn active' : 'lang-btn'} onClick={() => onSetLang('bn')} aria-pressed={lang === 'bn'}>বাংলা</button>
          </div>
          <button type="button" className="chip" onClick={onToggleDark} aria-label={dark ? t.lightMode : t.darkMode} aria-pressed={dark}>
            {dark ? '☀️ ' : '🌙 '}{dark ? t.lightMode : t.darkMode}
          </button>
        </div>
      </div>
    </div>
  );
}
