import Link from 'next/link';
import { BUNDLES, PLANS } from '../../lib/extra';
import { TOOLS } from '../../lib/data';

export default function BundlesPage() {
  return (
    <>
      <h1>টুলের সেট — এক কাজের জন্য একসঙ্গে</h1>
      <p className="muted">এগুলো বিক্রির পণ্য নয় — যাচাই করা টুলগুলো এক কাজের জন্য একসঙ্গে সাজানো। দাম প্রতিটি টুলের নিজের পাতায় যাচাই করে নিন।</p>
      {BUNDLES.map((b) => (
        <article key={b.slug} className="card">
          <h2>{b.titleBn}</h2>
          <p className="muted">{b.titleEn}</p>
          <p>{b.useBn}</p>
          <p className="muted">{b.useEn}</p>
          <ul>
            {b.toolSlugs.map((s) => {
              const t = TOOLS.find((x) => x.slug === s);
              if (!t) return null;
              return <li key={s}><Link href={`/posts/${t.postSlug}`}>{t.nameBn} ({t.name})</Link> — {t.priceBn}</li>;
            })}
          </ul>
        </article>
      ))}
      <h2>শেখার পরিকল্পনা</h2>
      <p className="muted">৭ দিনের পরিকল্পনা — বিস্তারিত দেখতে পরিকল্পনার পাতায় যান।</p>
      {PLANS.map((p) => (
        <article key={p.slug} className="card">
          <h3>{p.titleBn}</h3>
          <p className="muted">{p.titleEn}</p>
          <p><Link href="/plans" className="btn secondary">পরিকল্পনা দেখুন</Link></p>
        </article>
      ))}
    </>
  );
}
