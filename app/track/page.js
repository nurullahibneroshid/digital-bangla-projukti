'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { POSTS, TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt, catName } from '../../lib/i18n';

export default function TrackPage() {
  const { lang, t } = useLang();
  const [read, setRead] = useState([]);
  const [points, setPoints] = useState(0);
  useEffect(() => {
    try {
      setRead(JSON.parse(localStorage.getItem('dbp-read-posts') || '[]'));
      setPoints(Number(localStorage.getItem('dbp-points') || 0));
    } catch { /* empty */ }
  }, []);
  function toggle(slug) {
    const next = read.includes(slug) ? read.filter((s) => s !== slug) : [...read, slug];
    setRead(next);
    localStorage.setItem('dbp-read-posts', JSON.stringify(next));
    if (!read.includes(slug)) {
      const p = Number(localStorage.getItem('dbp-points') || 0) + 5;
      localStorage.setItem('dbp-points', String(p));
      setPoints(p);
    }
  }
  return (
    <>
      <h1>{t.trackTitle}</h1>
      <p>{fmt(t.readSummary, { n: read.length, m: POSTS.length, p: points })}</p>
      <p className="muted">{t.trackSub}</p>
      {POSTS.map((p) => (
        <article key={p.slug} className="card">
          <p>
            <label>
              <input
                type="checkbox"
                checked={read.includes(p.slug)}
                onChange={() => toggle(p.slug)}
                style={{ width: 'auto', marginRight: 8 }}
              />
              <Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link>
            </label>
          </p>
          <p className="muted">{catName(p.category, lang)} · {p.date}</p>
        </article>
      ))}
      <h2>{t.toolsSeenTitle}</h2>
      <p className="muted">{TOOLS.length}{lang === 'en' ? ' ' : ''}{t.toolsSeenText} <Link href="/tools">{t.viewToolsBtn}</Link></p>
    </>
  );
}
