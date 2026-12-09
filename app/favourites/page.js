'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '../../lib/data';

export default function FavouritesPage() {
  const [favs, setFavs] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem('dbp-favs') || '[]'));
    } catch { /* empty */ }
    setLoaded(true);
  }, []);

  function remove(slug) {
    const next = favs.filter((s) => s !== slug);
    setFavs(next);
    localStorage.setItem('dbp-favs', JSON.stringify(next));
  }

  const list = TOOLS.filter((t) => favs.includes(t.slug));

  return (
    <>
      <h1>পছন্দের টুল</h1>
      <p className="muted">আপনার পছন্দের টুলগুলো — শুধু এই ব্রাউজারে সংরক্ষিত থাকে।</p>

      {loaded && list.length === 0 && (
        <p className="card">এখনো কোনো পছন্দের টুল নেই — <Link href="/tools">টুল ডিরেক্টরিতে</Link> গিয়ে কোনো টুলের পাশের হার্ট (☆) টিপুন।</p>
      )}

      {list.map((t) => (
        <article key={t.slug} className="card">
          <span className="chip">{t.category}</span>
          <span className="chip">{t.maker}</span>
          <h3>{t.nameBn} ({t.name})</h3>
          <p>{t.descBn}</p>
          <p className="price">{t.priceBn}</p>
          <p>
            <a href={t.url} target="_blank" rel="noreferrer">অফিসিয়াল লিংক</a>
            {' · '}
            <Link href={`/posts/${t.postSlug}`}>এই টুলের পোস্ট পড়ুন</Link>
            {' · '}
            <button type="button" className="btn secondary" onClick={() => remove(t.slug)}>পছন্দ থেকে সরান</button>
          </p>
        </article>
      ))}
      <p><Link href="/tools">সব টুল দেখুন</Link></p>
    </>
  );
}
