'use client';
import { useState } from 'react';
import { FACTS } from '../lib/extra';
import { useLang } from './LanguageProvider';
import { pick } from '../lib/i18n';

// Spin wheel — points only, no real prizes. The wheel is for fun and
// learning points on this device; nothing is sold or promised.
export function SpinWheel() {
  const { lang, t } = useLang();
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
      <h3>{t.spinTitle}</h3>
      <p className="muted">{t.spinSub}</p>
      <button className="btn" type="button" onClick={spin} disabled={spinning}>
        {spinning ? t.spinning : t.spinBtn}
      </button>
      {result && <p><strong>{pick(lang, result.labelBn, result.labelEn)}</strong></p>}
    </div>
  );
}

// Newsletter signup — saved in this browser only for now; the server-side
// list comes once the Neon project is wired up. No email is sent anywhere.
export function NewsletterSignup() {
  const { t } = useLang();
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
  if (done) return <p className="card">{t.thanksNewsletter}</p>;
  return (
    <form className="card" onSubmit={submit}>
      <h3>{t.newsletterTitle}</h3>
      <label htmlFor="nl-email">{t.emailLabel}</label>
      <input id="nl-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="apnar@email.com" required />
      <button className="btn" type="submit">{t.joinBtn}</button>
    </form>
  );
}

// Feedback form — saved in this browser only for now.
export function FeedbackForm() {
  const { t } = useLang();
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
  if (done) return <p className="card">{t.thanksFeedback}</p>;
  return (
    <form className="card" onSubmit={submit}>
      <h3>{t.feedbackTitle}</h3>
      <p className="muted">{t.feedbackSub}</p>
      <label htmlFor="fb-text">{t.feedbackLabel}</label>
      <textarea id="fb-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
      <button className="btn" type="submit">{t.sendBtn}</button>
    </form>
  );
}

export function FactCards() {
  const { lang } = useLang();
  return (
    <div>
      {FACTS.map((f, i) => (
        <article key={i} className="card">
          <p><strong>{pick(lang, f.bn, f.en)}</strong></p>
          <p className="muted">{lang === 'en' ? f.bn : f.en}</p>
        </article>
      ))}
    </div>
  );
}
