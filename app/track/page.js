'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { POSTS, TOOLS } from '../../lib/data';

export default function TrackPage() {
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
      <h1>আমার অগ্রগতি</h1>
      <p>পড়া হয়েছে: <strong>{read.length} / {POSTS.length}</strong> পোস্ট · পয়েন্ট: <strong>{points}</strong></p>
      <p className="muted">পড়া শেষ হলে টিক দিন — প্রতিটি পোস্টে ৫ পয়েন্ট। অগ্রগতি শুধু এই ব্রাউজারে থাকে।</p>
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
              <Link href={`/posts/${p.slug}`}>{p.titleBn}</Link>
            </label>
          </p>
          <p className="muted">{p.category} · {p.date}</p>
        </article>
      ))}
      <h2>টুল দেখা হয়েছে</h2>
      <p className="muted">{TOOLS.length}টি যাচাই করা টুল ডিরেক্টরিতে আছে — <Link href="/tools">টুল দেখুন</Link>।</p>
    </>
  );
}
