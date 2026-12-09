'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '../../lib/data';

const KEY = 'dbp-submissions';
const CHECKS = [
  'টুলটি আসলেই আছে — যাচাই করা যায় এমন',
  'অফিসিয়াল লিংকটি কাজ করে',
  'দাম ঠিক আছে',
  'তথ্যটি নতুন (ফ্রেশ)',
  'বাংলাদেশ থেকে ব্যবহার করা যায়',
];

export default function SubmitPage() {
  const [nameEn, setNameEn] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1]);
  const [url, setUrl] = useState('');
  const [priceBn, setPriceBn] = useState('');
  const [descBn, setDescBn] = useState('');
  const [saved, setSaved] = useState(null);
  const [count, setCount] = useState(0);

  useEffect(() => {
    try { setCount(JSON.parse(localStorage.getItem(KEY) || '[]').length); } catch { /* empty */ }
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!nameEn.trim() || !nameBn.trim() || !url.trim() || !descBn.trim()) return;
    const item = {
      nameEn: nameEn.trim(),
      nameBn: nameBn.trim(),
      category,
      url: url.trim(),
      priceBn: priceBn.trim(),
      descBn: descBn.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    try {
      const list = JSON.parse(localStorage.getItem(KEY) || '[]');
      list.push(item);
      localStorage.setItem(KEY, JSON.stringify(list));
      setCount(list.length);
    } catch { /* ignore */ }
    setSaved(item);
    setNameEn('');
    setNameBn('');
    setCategory(CATEGORIES[1]);
    setUrl('');
    setPriceBn('');
    setDescBn('');
  }

  return (
    <>
      <h1>টুল / পোস্ট জমা দিন</h1>
      <p className="muted">নতুন কোনো টুল বা পোস্টের খবর জানাতে চান? নিচের ফরমটি পূরণ করুন। কিছুই স্বয়ংক্রিয়ভাবে প্রকাশিত হয় না — মালিক আগে যাচাই করে নেবেন।</p>

      <form className="card" onSubmit={submit}>
        <label htmlFor="sb-name-en">নাম (English)</label>
        <input id="sb-name-en" value={nameEn} onChange={(e) => setNameEn(e.target.value)} placeholder="Tool name in English" required />
        <label htmlFor="sb-name-bn">নাম (বাংলা)</label>
        <input id="sb-name-bn" value={nameBn} onChange={(e) => setNameBn(e.target.value)} placeholder="বাংলায় নাম" required />
        <label htmlFor="sb-cat">বিভাগ</label>
        <select id="sb-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.filter((c) => c !== 'Sob').map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label htmlFor="sb-url">অফিসিয়াল লিংক</label>
        <input id="sb-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" required />
        <label htmlFor="sb-price">দাম (বাংলায়)</label>
        <input id="sb-price" value={priceBn} onChange={(e) => setPriceBn(e.target.value)} placeholder="যেমন: ফ্রি / পেইড, মাসে ৫ ডলার" />
        <label htmlFor="sb-desc">বিবরণ (বাংলায়)</label>
        <textarea id="sb-desc" rows={4} value={descBn} onChange={(e) => setDescBn(e.target.value)} placeholder="টুলটি কী করে, কার কাজে লাগবে…" required />
        <button className="btn" type="submit">জমা দিন</button>
      </form>

      {saved && (
        <div className="card">
          <h2>জমা হয়েছে — যাচাইয়ের ৫টি নিয়ম</h2>
          <p>“{saved.nameBn} ({saved.nameEn})” আপনার ব্রাউজারে সংরক্ষিত হয়েছে। প্রকাশের আগে মালিক এই ৫টি যাচাই করবেন:</p>
          <ol>
            {CHECKS.map((c) => <li key={c}>{c}</li>)}
          </ol>
          <p className="muted">এটি শুধু আপনার ব্রাউজারে সংরক্ষিত — মালিক যাচাই না করা পর্যন্ত সাইটে কিছু প্রকাশিত হবে না।</p>
        </div>
      )}

      {count > 0 && <p className="muted">এই ব্রাউজারে সংরক্ষিত জমা: {count}টি।</p>}
      <p><Link href="/tools">টুল ডিরেক্টরি দেখুন</Link> · <Link href="/">হোমে ফিরুন</Link></p>
    </>
  );
}
