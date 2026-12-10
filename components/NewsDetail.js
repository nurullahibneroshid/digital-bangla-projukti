'use client';
import Link from 'next/link';
import { useLang } from './LanguageProvider';
import { pick, newsCatName } from '../lib/i18n';
import { RecordRecent } from './RecentlyViewed';
import { POSTS } from '../lib/data';

// News detail: the MAIN text is the selected language only. The other two
// language versions (Bangla / English / Banglish) are shown below, smaller,
// under t.otherLangTitle — the trilingual content is kept, just not all
// three as main text. "Why it matters" is shown as its own box, and
// related posts come from the same source first, then the latest verified
// posts.
export default function NewsDetail({ item: n }) {
  const { lang, t } = useLang();
  const title = pick(lang, n.titleBn, n.titleEn);
  const body = pick(lang, n.bodyBn, n.bodyEn);
  const why = pick(lang, n.whyBn, n.whyEn);

  const others = lang === 'en'
    ? [
        { label: 'বাংলা', cls: '', title: n.titleBn, body: n.bodyBn },
        { label: 'Banglish', cls: 'bl', title: n.titleBl, body: n.bodyBl },
      ]
    : [
        { label: 'English', cls: 'en', title: n.titleEn, body: n.bodyEn },
        { label: 'Banglish', cls: 'bl', title: n.titleBl, body: n.bodyBl },
      ];

  const sameSource = POSTS.filter((p) => p.verified !== false && p.source === n.source);
  const rest = POSTS.filter((p) => p.verified !== false && p.source !== n.source);
  const related = [...sameSource, ...rest].slice(0, 3);

  return (
    <article>
      <RecordRecent item={{ title, href: `/news/${n.slug}` }} />
      <p>
        <Link href="/news">{t.newsBack}</Link>
      </p>
      <span className="chip">{newsCatName(n.category, lang)}</span>
      <span className="chip">{n.source}</span>
      <span className="muted">{n.date}</span>
      {n.breaking && (
        <span className="badge breaking">{t.newsBreaking}</span>
      )}
      {n.trending && (
        <span className="badge trending">{t.newsTrending}</span>
      )}
      {n.verified === false && (
        <span className="badge unverified">{t.unverifiedBadge}</span>
      )}
      <h1>{title}</h1>
      <div className="card">
        <p><strong>{t.newsWhy}:</strong> {why}</p>
      </div>
      <p>{body}</p>

      <h2>{t.otherLangTitle}</h2>
      {others.map((o) => (
        <div key={o.label} className={`lang-block ${o.cls}`.trim()}>
          <div className="lang-label">{o.label}</div>
          <h3>{o.title}</h3>
          <p>{o.body}</p>
        </div>
      ))}

      <div className="card">
        <p>
          <a href={n.url} target="_blank" rel="noreferrer">{t.newsSource} — {n.source}</a>
        </p>
        {n.verified === false ? (
          <p>
            <strong>{t.unverifiedBadge}</strong> — {t.unverifiedNote}
            {n.verifyNote ? ` ${n.verifyNote}` : ''}
          </p>
        ) : (
          <p className="muted">{t.newsVerifiedNote}</p>
        )}
      </div>

      {related.length > 0 && (
        <section>
          <h2>{t.newsRelated}</h2>
          {related.map((p) => (
            <article key={p.slug} className="card">
              <span className="chip">{p.source}</span>
              <span className="muted">{p.date}</span>
              <h3><Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
              <p>{pick(lang, p.angleBn, p.angleEn)}</p>
            </article>
          ))}
        </section>
      )}
    </article>
  );
}
