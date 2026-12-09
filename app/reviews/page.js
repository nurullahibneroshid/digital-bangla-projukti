'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';

const KEY = 'dbp-reviews';

export default function ReviewsPage() {
  const { lang, t } = useLang();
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
      <h1>{t.reviewsTitle}</h1>
      <p className="muted">{t.reviewsSub}</p>

      {loaded && reviews.length === 0 && (
        <p className="card">{t.noReviews}</p>
      )}

      <form className="card" onSubmit={submit}>
        <h2>{t.writeReview}</h2>
        <label htmlFor="rv-name">{t.yourName}</label>
        <input id="rv-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePh} required />
        <label htmlFor="rv-rating">{t.ratingLabel}</label>
        <select id="rv-rating" value={rating} onChange={(e) => setRating(Number(e.target.value))} aria-label={t.ratingLabel}>
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{'★'.repeat(n)}{'☆'.repeat(5 - n)} ({n}/{lang === 'en' ? '5' : '৫'})</option>
          ))}
        </select>
        <label htmlFor="rv-words">{t.yourWords}</label>
        <textarea id="rv-words" rows={4} value={words} onChange={(e) => setWords(e.target.value)} placeholder={t.yourWordsPh} required />
        <button className="btn" type="submit">{t.submitReview}</button>
        {saved && <p>{t.thanksReview}</p>}
      </form>

      {reviews.length > 0 && (
        <>
          <h2>{fmt(t.savedReviews, { n: reviews.length })}</h2>
          <p className="muted">{t.savedReviewsSub}</p>
          {reviews.map((r, i) => (
            <article key={i} className="card">
              <p><strong>{r.name}</strong> · {'★'.repeat(r.rating)}{'☆'.repeat(5 - r.rating)} · <span className="muted">{r.date}</span></p>
              <p>{r.words}</p>
            </article>
          ))}
        </>
      )}
      <p><Link href="/tools">{t.viewToolsBtn}</Link> · <Link href="/">{t.backHome}</Link></p>
    </>
  );
}
