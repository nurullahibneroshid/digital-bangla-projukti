'use client';
import Link from 'next/link';
import { POSTS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick, catName } from '../../lib/i18n';
import { isHidden, applyOverride } from '../../lib/settings';

export default function PostsPage() {
  const { lang, t } = useLang();
  const visible = POSTS
    .filter((p) => !isHidden('posts', p.slug))
    .map((p) => applyOverride('posts', p));
  return (
    <>
      <h1>{t.postsTitle}</h1>
      <p className="muted">{t.postsSub}</p>
      {visible.map((p) => (
        <article key={p.slug} className="card">
          <span className="chip">{catName(p.category, lang)}</span>
          <span className="chip">{p.source}</span>
          <span className="muted">{p.date}</span>
          <h3><Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
          <p>{pick(lang, p.angleBn, p.angleEn)}</p>
          <p className="price">{pick(lang, p.priceBn, p.priceEn)}</p>
        </article>
      ))}
    </>
  );
}
