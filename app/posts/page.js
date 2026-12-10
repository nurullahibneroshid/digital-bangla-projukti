'use client';
import { useState } from 'react';
import Link from 'next/link';
import { POSTS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick, catName } from '../../lib/i18n';
import { isHidden, applyOverride } from '../../lib/settings';

// /posts: two tabs — Verified (default) and Unverified.
// Unverified posts are website-only (never on Facebook) and always carry
// a visible "Unverified" badge plus a note that the claim could not be
// verified. A post is unverified only when verified === false; anything
// else counts as verified, so old data without the field stays verified.
export default function PostsPage() {
  const { lang, t } = useLang();
  const [tab, setTab] = useState('verified');
  const visible = POSTS
    .filter((p) => !isHidden('posts', p.slug))
    .map((p) => applyOverride('posts', p));
  const verifiedPosts = visible.filter((p) => p.verified !== false);
  const unverifiedPosts = visible.filter((p) => p.verified === false);
  const list = tab === 'verified' ? verifiedPosts : unverifiedPosts;
  return (
    <>
      <h1>{t.postsTitle}</h1>
      <p className="muted">{t.postsSub}</p>
      <div className="tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'verified'}
          className={tab === 'verified' ? 'active' : ''}
          onClick={() => setTab('verified')}
        >
          {t.tabVerified} ({verifiedPosts.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'unverified'}
          className={tab === 'unverified' ? 'active' : ''}
          onClick={() => setTab('unverified')}
        >
          {t.tabUnverified} ({unverifiedPosts.length})
        </button>
      </div>
      {list.length === 0 && tab === 'unverified' && (
        <p className="card">{t.noUnverified}</p>
      )}
      {list.map((p) => (
        <article key={p.slug} className="card">
          <span className="chip">{catName(p.category, lang)}</span>
          <span className="chip">{p.source}</span>
          <span className="muted">{p.date}</span>
          {p.verified === false && (
            <span className="badge unverified">{t.unverifiedBadge}</span>
          )}
          <h3><Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
          <p>{pick(lang, p.angleBn, p.angleEn)}</p>
          <p className="price">{pick(lang, p.priceBn, p.priceEn)}</p>
          {p.verified === false && (
            <p className="muted">
              {t.unverifiedNote}
              {p.verifyNote ? ` ${p.verifyNote}` : ''}
            </p>
          )}
        </article>
      ))}
    </>
  );
}
