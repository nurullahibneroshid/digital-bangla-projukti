'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function AccountPage() {
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');
  const [points, setPoints] = useState(0);
  const [favCount, setFavCount] = useState(0);
  const [quizBest, setQuizBest] = useState(null);
  const [readCount, setReadCount] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const profile = localStorage.getItem('dbp-profile') || '';
      setSavedName(profile);
      setName(profile);
      setPoints(Number(localStorage.getItem('dbp-points') || 0));
      setFavCount(JSON.parse(localStorage.getItem('dbp-favs') || '[]').length);
      const best = localStorage.getItem('dbp-quiz-best');
      setQuizBest(best === null || best === '' ? null : Number(best));
      // Posts read/ticked: 'dbp-track' per spec; fall back to the track
      // page's 'dbp-read-posts' key if 'dbp-track' is empty.
      let read = JSON.parse(localStorage.getItem('dbp-track') || '[]');
      if (!read.length) read = JSON.parse(localStorage.getItem('dbp-read-posts') || '[]');
      setReadCount(read.length);
    } catch { /* empty */ }
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    localStorage.setItem('dbp-profile', name.trim());
    setSavedName(name.trim());
    setSaved(true);
  }

  return (
    <>
      <h1>আমার অ্যাকাউন্ট</h1>
      <p className="muted">এই অ্যাকাউন্ট শুধু এই ব্রাউজারে সংরক্ষিত হয় — কোনো সার্ভার লগইন নেই, অন্য ডিভাইসে বা ব্রাউজারে এটি দেখা যাবে না।</p>

      <form className="card" onSubmit={submit}>
        <label htmlFor="ac-name">আপনার নাম</label>
        <input id="ac-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" required />
        <button className="btn" type="submit">নাম সংরক্ষণ করুন</button>
        {saved && <p>ধন্যবাদ! নামটি এই ব্রাউজারে সংরক্ষিত হয়েছে।</p>}
      </form>

      <div className="card">
        <h2>আমার সারসংক্ষেপ</h2>
        <p>নাম: <strong>{savedName || '— (এখনো দেওয়া হয়নি)'}</strong></p>
        <p>পয়েন্ট: <strong>{points}</strong> · <Link href="/points">পয়েন্ট দেখুন</Link></p>
        <p>পছন্দের টুল: <strong>{favCount}টি</strong> · <Link href="/favourites">পছন্দের টুল দেখুন</Link></p>
        <p>কুইজে সেরা স্কোর: <strong>{quizBest === null ? '— (এখনো খেলা হয়নি)' : quizBest}</strong> · <Link href="/quiz">কুইজ খেলুন</Link></p>
        <p>পড়া / টিক দেওয়া পোস্ট: <strong>{readCount}টি</strong> · <Link href="/track">অগ্রগতি দেখুন</Link></p>
        <p className="muted">এই তথ্যগুলো শুধু এই ব্রাউজারে থাকে। ব্রাউজারের ডেটা মুছে ফেললে এগুলোও মুছে যাবে।</p>
      </div>

      <p>সাইটের মালিক হলে: <Link href="/admin">অ্যাডমিন পেজে যান</Link></p>
    </>
  );
}
