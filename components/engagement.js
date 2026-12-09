'use client';
import { useState } from 'react';
import { FACTS } from '../lib/extra';

// Spin wheel — points only, no real prizes. The wheel is for fun and
// learning points on this device; nothing is sold or promised.
export function SpinWheel() {
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState(null);
  const prizes = [
    { labelBn: '১০ পয়েন্ট', labelEn: '10 points', points: 10 },
    { labelBn: '৫ পয়েন্ট', labelEn: '5 points', points: 5 },
    { labelBn: '২০ পয়েন্ট', labelEn: '20 points', points: 20 },
    { labelBn: 'আবার ঘোরান', labelEn: 'Spin again', points: 0 },
    { labelBn: '১৫ পয়েন্ট', labelEn: '15 points', points: 15 },
    { labelBn: '৫ পয়েন্ট', labelEn: '5 points', points: 5 },
  ];
  function spin() {
    if (spinning) return;
    setSpinning(true);
    setTimeout(() => {
      const p = prizes[Math.floor(Math.random() * prizes.length)];
      setResult(p);
      setSpinning(false);
      try {
        const cur = Number(localStorage.getItem('dbp-points') || 0);
        localStorage.setItem('dbp-points', String(cur + p.points));
        window.dispatchEvent(new Event('dbp-points-changed'));
      } catch { /* points are optional */ }
    }, 900);
  }
  return (
    <div className="card">
      <h3>ভাগ্যের চাকা — পয়েন্ট জিতুন</h3>
      <p className="muted">শুধু শেখার পয়েন্ট — কোনো আসল পুরস্কার বা টাকা নয়। পয়েন্ট এই ব্রাউজারে থাকে।</p>
      <button className="btn" type="button" onClick={spin} disabled={spinning}>
        {spinning ? 'ঘুরছে…' : 'চাকা ঘোরান'}
      </button>
      {result && <p><strong>{result.labelBn}</strong> ({result.labelEn})</p>}
    </div>
  );
}

// Newsletter signup — saved in this browser only for now; the server-side
// list comes once the Neon project is wired up. No email is sent anywhere.
export function NewsletterSignup() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (!email.includes('@')) return;
    try {
      const list = JSON.parse(localStorage.getItem('dbp-newsletter') || '[]');
      list.push({ email, date: new Date().toISOString().slice(0, 10) });
      localStorage.setItem('dbp-newsletter', JSON.stringify(list));
    } catch { /* ignore */ }
    setDone(true);
  }
  if (done) return <p className="card">ধন্যবাদ! আপনার ইমেইলটি এই ব্রাউজারে সংরক্ষিত হয়েছে — নতুন পোস্ট এলে জানানো হবে।</p>;
  return (
    <form className="card" onSubmit={submit}>
      <h3>নিউজলেটার — নতুন পোস্টের খবর পান</h3>
      <label htmlFor="nl-email">ইমেইল</label>
      <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="apnar@email.com" required />
      <button className="btn" type="submit">যোগ দিন</button>
    </form>
  );
}

// Feedback form — saved in this browser only for now.
export function FeedbackForm() {
  const [text, setText] = useState('');
  const [done, setDone] = useState(false);
  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    try {
      const list = JSON.parse(localStorage.getItem('dbp-feedback') || '[]');
      list.push({ text: text.trim(), date: new Date().toISOString().slice(0, 10) });
      localStorage.setItem('dbp-feedback', JSON.stringify(list));
    } catch { /* ignore */ }
    setDone(true);
  }
  if (done) return <p className="card">ধন্যবাদ! আপনার মতামত সংরক্ষিত হয়েছে।</p>;
  return (
    <form className="card" onSubmit={submit}>
      <h3>মতামত দিন</h3>
      <p className="muted">কোন টুলের গাইড চান? কোনো ভুল তথ্য পেলে জানান।</p>
      <label htmlFor="fb-text">আপনার মতামত</label>
      <textarea id="fb-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn" type="submit">পাঠান</button>
    </form>
  );
}

export function FactCards() {
  return (
    <div>
      {FACTS.map((f, i) => (
        <article key={i} className="card">
          <p><strong>{f.bn}</strong></p>
          <p className="muted">{f.en}</p>
        </article>
      ))}
    </div>
  );
}
