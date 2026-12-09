'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

const KEY = 'dbp-reviews';

export default function ReviewsPage() {
  const [reviews, setReviews] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [words, setWords] = useState('');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      setReviews(JSON.parse(localStorage.getItem(KEY) || '[]'));
    } catch { /* empty */ }
    setLoaded(true);
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !words.trim()) return;
    const next = [
      { name: name.trim(), rating, words: words.trim(), date: new Date().toISOString().slice(0, 10) },
      ...reviews,
    ];
    setReviews(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setName('');
    setRating(5);
    setWords('');
    setSaved(true);
  }

  return (
    <>
      <h1>রিভিউ</h1>
      <p className="muted">এই সাইটের টুল ও পোস্ট সম্পর্কে আপনার মতামত। রিভিউ শুধু এই ব্রাউজারে সংরক্ষিত হয় — সাইটজুড়ে প্রকাশিত হয় না।</p>

      {loaded && reviews.length === 0 && (
        <p className="card">এখনো কোনো রিভিউ নেই — আপনিই প্রথম লিখুন!</p>
      )}

      <form className="card" onSubmit={submit}>
        <h2>আপনার রিভিউ লিখুন</h2>
        <label htmlFor="rv-name">আপনার নাম</label>
        <input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" required />
        <label htmlFor="rv-rating">রেটিং</label>
        <select id="rv-rating" value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label="রেটিং">
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{'★'.repeat(n)}{'☆'.repeat(5 - n)} ({n}/৫)</option>
          ))}
        </select>
        <label htmlFor="rv-words">আপনার কথা</label>
        <textarea id="rv-words" rows={4} value={words} onChange={(e) => setWords(e.target.value)} placeholder="কোন টুলটি কাজে লেগেছে, কী ভালো লেগেছে…" required />
        <button className="btn" type="submit">রিভিউ জমা দিন</button>
        {saved && <p>ধন্যবাদ! আপনার রিভিউটি এই ব্রাউজারে সংরক্ষিত হয়েছে।</p>}
      </form>

      {reviews.length > 0 && (
        <>
          <h2>সংরক্ষিত রিভিউ ({reviews.length}টি)</h2>
          <p className="muted">এই রিভিউগুলো শুধু আপনার ব্রাউজারে আছে — অন্য কেউ এগুলো দেখতে পাবে না।</p>
          {reviews.map((r, i) => (
            <article key={i} className="card">
              <p><strong>{r.name}</strong> · {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)} · <span className="muted">{r.date}</span></p>
              <p>{r.words}</p>
            </article>
          ))}
        </>
      )}
      <p><Link href="/tools">টুল দেখুন</Link> · <Link href="/">হোমে ফিরুন</Link></p>
    </>
  );
}
