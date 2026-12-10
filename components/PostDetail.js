'use client';
import Link from 'next/link';
import { useLang } from './LanguageProvider';
import { pick, catName } from '../lib/i18n';
import { RecordRecent } from './RecentlyViewed';

// Post detail: the MAIN text is the selected language only. The other two
// language versions (Bangla / English / Banglish) are shown below, smaller,
// under t.otherLangTitle — the trilingual content is kept, just not all
// three as main text.
export default function PostDetail({ post: p }) {
  const { lang, t } = useLang();
  const title = pick(lang, p.titleBn, p.titleEn);
  const body = pick(lang, p.bodyBn, p.bodyEn);
  const price = pick(lang, p.priceBn, p.priceEn);
  const angle = pick(lang, p.angleBn, p.angleEn);

  const others = lang === 'en'
    ? [
        { label: 'বাংলা', cls: '', title: p.titleBn, body: p.bodyBn },
        { label: 'Banglish', cls: 'bl', title: p.titleBl, body: p.bodyBl },
      ]
    : [
        { label: 'English', cls: 'en', title: p.titleEn, body: p.bodyEn },
        { label: 'Banglish', cls: 'bl', title: p.titleBl, body: p.bodyBl },
      ];

  return (
    <article>
      <RecordRecent item={{ title, href: `/posts/${p.slug}` }} />
      <p>
        <Link href="/posts">{t.allPosts}</Link>
      </p>
      <span className="chip">{catName(p.category, lang)}</span>
      <span className="chip">{p.source}</span>
      <span className="muted">{p.date}</span>
      {p.verified === false && (
        <span className="badge unverified">{t.unverifiedBadge}</span>
      )}
      <h1>{title}</h1>
      <p>{angle}</p>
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
        <p><strong>{t.priceLabel}</strong> {price}</p>
        <p>
          <a href={p.url} target="_blank" rel="noreferrer">{t.officialLink} — {p.source}</a>
        </p>
        {p.verified === false ? (
          <p>
            <strong>{t.unverifiedBadge}</strong> — {t.unverifiedNote}
            {p.verifyNote ? ` ${p.verifyNote}` : ''}
          </p>
        ) : (
          <p className="muted">{t.verifiedNote}</p>
        )}
      </div>
    </article>
  );
}
