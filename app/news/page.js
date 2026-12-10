'use client';
import { useMemo, useState } from 'react';
import Link from 'next/link';
import { NEWS, NEWS_CATEGORIES } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt, newsCatName, readMinutes } from '../../lib/i18n';
import { isHidden, applyOverride } from '../../lib/settings';

// /news: blog-style tech news, section-wise by category. NO daily cap —
// the list can grow without limit, so it paginates with load-more
// (6 items at a time). Breaking stories pin to the top; the day's biggest
// story gets a Trending hero card. Unverified items are website-only
// (never on Facebook) and always carry a visible "Unverified" badge.
const PAGE_SIZE = 6;

function sortNews(list) {
  return [...list].sort((a, b) => {
    if ((b.breaking ? 1 : 0) !== (a.breaking ? 1 : 0)) return (b.breaking ? 1 : 0) - (a.breaking ? 1 : 0);
    return String(b.date).localeCompare(String(a.date));
  });
}

export default function NewsPage() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState('All');
  const [q, setQ] = useState('');
  const [shown, setShown] = useState(PAGE_SIZE);

  const visible = NEWS
    .filter((n) => !isHidden('news', n.slug))
    .map((n) => applyOverride('news', n));
  const trending = sortNews(visible).find((n) => n.trending);
  const cats = useMemo(() => {
    const used = new Set(visible.map((n) => n.category));
    return NEWS_CATEGORIES.filter((c) => used.has(c));
  }, [visible]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return sortNews(visible).filter((n) => {
      if (tab !== 'All' && n.category !== tab) return false;
      if (!needle) return true;
      const hay = [n.titleBn, n.titleEn, n.titleBl, n.bodyBn, n.bodyEn, n.bodyBl, n.whyBn, n.whyEn, n.source, n.category]
        .join(' ')
        .toLowerCase();
      return hay.includes(needle);
    });
  }, [visible, tab, q]);

  const list = filtered.slice(0, shown);
  const counts = useMemo(() => {
    const c = { All: visible.length };
    visible.forEach((n) => { c[n.category] = (c[n.category] || 0) + 1; });
    return c;
  }, [visible]);

  return (
    <>
      <h1>{t.newsTitle}</h1>
      <p className="muted">{t.newsSub}</p>

      {trending && tab === 'All' && !q.trim() && (
        <article className="card">
          <span className="badge trending">{t.newsTrending}</span>
          <span className="chip">{newsCatName(trending.category, lang)}</span>
          <span className="chip">{trending.source}</span>
          <span className="muted">{trending.date}</span>
          <h2><Link href={`/news/${trending.slug}`}>{pick(lang, trending.titleBn, trending.titleEn)}</Link></h2>
          <p>{pick(lang, trending.whyBn, trending.whyEn)}</p>
        </article>
      )}

      <p>
        <input
          type="search"
          value={q}
          onChange={(e) => { setQ(e.target.value); setShown(PAGE_SIZE); }}
          placeholder={t.newsSearchPh}
          aria-label={t.newsSearchPh}
        />
      </p>
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'All'}
          className={tab === 'All' ? 'active' : ''}
          onClick={() => { setTab('All'); setShown(PAGE_SIZE); }}
        >
          {t.newsCatAll} ({counts.All})
        </button>
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            role="tab"
            aria-selected={tab === c}
            className={tab === c ? 'active' : ''}
            onClick={() => { setTab(c); setShown(PAGE_SIZE); }}
          >
            {newsCatName(c, lang)} ({counts[c] || 0})
          </button>
        ))}
      </div>

      <p className="muted">
        {q.trim()
          ? fmt(t.newsFound, { n: filtered.length })
          : fmt(t.newsShowing, { n: Math.min(shown, filtered.length), m: filtered.length })}
      </p>

      {filtered.length === 0 && (
        <p className="card">{t.newsNoResult}</p>
      )}
      {list.map((n) => (
        <article key={n.slug} className="card">
          <span className="chip">{newsCatName(n.category, lang)}</span>
          <span className="chip">{n.source}</span>
          <span className="muted">{n.date}</span>
          <span className="muted"> · {fmt(t.newsReadTime, { n: readMinutes(pick(lang, n.bodyBn, n.bodyEn)) })}</span>
          {n.breaking && (
            <span className="badge breaking">{t.newsBreaking}</span>
          )}
          {n.trending && (
            <span className="badge trending">{t.newsTrending}</span>
          )}
          {n.verified === false && (
            <span className="badge unverified">{t.unverifiedBadge}</span>
          )}
          <h3><Link href={`/news/${n.slug}`}>{pick(lang, n.titleBn, n.titleEn)}</Link></h3>
          <p>{pick(lang, n.whyBn, n.whyEn)}</p>
          {n.verified === false && (
            <p className="muted">
              {t.unverifiedNote}
              {n.verifyNote ? ` ${n.verifyNote}` : ''}
            </p>
          )}
        </article>
      ))}
      {filtered.length > shown && (
        <p>
          <button type="button" className="btn" onClick={() => setShown((s) => s + PAGE_SIZE)}>
            {t.newsLoadMore}
          </button>
        </p>
      )}
    </>
  );
}
