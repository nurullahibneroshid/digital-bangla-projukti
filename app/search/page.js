'use client';
import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { POSTS, TOOLS, CATEGORIES, PROMPTS } from '../../lib/data';

function SearchResults() {
  const params = useSearchParams();
  const q = (params.get('q') || '').trim();
  const [input, setInput] = useState(q);

  const needle = q.toLowerCase();
  const posts = useMemo(() => {
    if (!needle) return [];
    return POSTS.filter((p) =>
      `${p.titleBn} ${p.titleEn} ${p.titleBl} ${p.category} ${p.source}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const tools = useMemo(() => {
    if (!needle) return [];
    return TOOLS.filter((t) =>
      `${t.name} ${t.nameBn} ${t.descBn} ${t.category}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const prompts = useMemo(() => {
    if (!needle) return [];
    return PROMPTS.filter((p) =>
      `${p.titleBn} ${p.titleEn} ${p.tool} ${p.promptBn} ${p.promptEn}`.toLowerCase().includes(needle)
    );
  }, [needle]);

  const total = posts.length + tools.length + prompts.length;

  return (
    <>
      <h1>খুঁজুন</h1>
      <p className="muted">পোস্ট, টুল ও প্রম্পট — সব একসঙ্গে খুঁজুন।</p>

      <form className="search-row" action="/search" method="get">
        <input
          name="q"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="খুঁজুন — যেমন: ছবি, ভিডিও, কোডিং…"
          aria-label="খুঁজুন"
        />
        <button className="btn" type="submit">খুঁজুন</button>
      </form>

      {!q && (
        <>
          <h2>জনপ্রিয় বিভাগ</h2>
          <p>
            {CATEGORIES.filter((c) => c !== 'Sob').map((c) => (
              <Link key={c} href={`/search?q=${encodeURIComponent(c)}`} className="btn secondary" style={{ margin: '0 6px 6px 0', display: 'inline-block' }}>
                {c}
              </Link>
            ))}
          </p>
          <p className="muted">অথবা <Link href="/tools">সব টুল দেখুন</Link> · <Link href="/posts">সব পোস্ট দেখুন</Link></p>
        </>
      )}

      {q && (
        <>
          <p className="muted">“{q}” — {total}টি ফলাফল পাওয়া গেছে।</p>
          {total === 0 && <p className="card">কিছু পাওয়া যায়নি — অন্য শব্দ দিয়ে খুঁজে দেখুন, অথবা বিভাগ দিয়ে দেখুন।</p>}

          {posts.length > 0 && (
            <>
              <h2>পোস্ট ({posts.length}টি)</h2>
              {posts.map((p) => (
                <article key={p.slug} className="card">
                  <span className="chip">{p.category}</span>
                  <h3><Link href={`/posts/${p.slug}`}>{p.titleBn}</Link></h3>
                  <p className="muted">{p.titleEn}</p>
                </article>
              ))}
            </>
          )}

          {tools.length > 0 && (
            <>
              <h2>টুল ({tools.length}টি)</h2>
              {tools.map((t) => (
                <article key={t.slug} className="card">
                  <span className="chip">{t.category}</span>
                  <h3><Link href="/tools">{t.nameBn} ({t.name})</Link></h3>
                  <p>{t.descBn}</p>
                  <p className="price">{t.priceBn}</p>
                </article>
              ))}
            </>
          )}

          {prompts.length > 0 && (
            <>
              <h2>প্রম্পট ({prompts.length}টি)</h2>
              {prompts.map((p) => (
                <article key={p.slug} className="card">
                  <h3><Link href="/prompts">{p.titleBn}</Link></h3>
                  <p className="muted">{p.tool} · {p.titleEn}</p>
                  <p>{p.promptBn}</p>
                </article>
              ))}
            </>
          )}
        </>
      )}
    </>
  );
}

export default function SearchPage() {
  return (
    <Suspense fallback={<><h1>খুঁজুন</h1><p className="muted">খুঁজছি…</p></>}>
      <SearchResults />
    </Suspense>
  );
}
