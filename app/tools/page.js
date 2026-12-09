'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TOOLS, CATEGORIES } from '../../lib/data';
import { recordRecent } from '../../lib/recent';

// Mood search — "what do I want to do?" maps to a category, like the
// Tahnur site's mood search. Voice search uses the browser's speech
// recognition when available and does nothing when it is not.
const MOODS = [
  { labelBn: 'ছবি বানাতে চাই', labelEn: 'I want to make photos', cat: 'Chobi' },
  { labelBn: 'ভিডিও বানাতে চাই', labelEn: 'I want to make videos', cat: 'Video' },
  { labelBn: 'লিখতে / অডিও লিখতে চাই', labelEn: 'I want to write / transcribe', cat: 'Lekha' },
  { labelBn: 'কোডিং শিখতে চাই', labelEn: 'I want to learn coding', cat: 'Coding' },
  { labelBn: 'ফ্রিতে শিখতে চাই', labelEn: 'I want to learn for free', cat: 'Shikha' },
  { labelBn: 'নিরাপদ থাকতে চাই', labelEn: 'I want to stay safe', cat: 'Nirapotta' },
];

export default function ToolsPage() {
  return (
    <Suspense fallback={<p>টুল আনা হচ্ছে…</p>}>
      <ToolsPageInner />
    </Suspense>
  );
}

function ToolsPageInner() {
  const searchParams = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Sob');
  const [price, setPrice] = useState('Sob');
  const [mood, setMood] = useState(null);
  const [favOnly, setFavOnly] = useState(false);
  const [favs, setFavs] = useState([]);
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');

  // Deep links: /tools?q=… , /tools?cat=Chobi , /tools?fav=1 (drawer + favourites page).
  useEffect(() => {
    const pq = searchParams.get('q');
    const pcat = searchParams.get('cat');
    if (pq) setQ(pq);
    if (pcat && CATEGORIES.includes(pcat)) setCat(pcat);
    if (searchParams.get('fav') === '1') setFavOnly(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem('dbp-favs') || '[]')); } catch { /* empty */ }
  }, []);

  function toggleFav(slug) {
    const next = favs.includes(slug) ? favs.filter((s) => s !== slug) : [...favs, slug];
    setFavs(next);
    localStorage.setItem('dbp-favs', JSON.stringify(next));
  }

  function voiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setVoiceNote('এই ব্রাউজারে ভয়েস সার্চ চলে না — লিখে খুঁজুন।'); return; }
    const rec = new SR();
    rec.lang = 'bn-BD';
    setListening(true);
    setVoiceNote('শুনছি… বলুন, কী খুঁজছেন?');
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQ(text);
      setVoiceNote(`শুনেছি: “${text}”`);
      setListening(false);
    };
    rec.onerror = () => { setVoiceNote('ভয়েস শোনা যায়নি — লিখে খুঁজুন।'); setListening(false); };
    rec.onend = () => setListening(false);
    rec.start();
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TOOLS.filter((t) => {
      if (favOnly && !favs.includes(t.slug)) return false;
      if (cat !== 'Sob' && t.category !== cat) return false;
      if (price === 'Free' && !t.priceBn.includes('ফ্রি')) return false;
      if (price === 'Paid' && t.priceBn.includes('ফ্রি')) return false;
      if (!needle) return true;
      return `${t.name} ${t.nameBn} ${t.descBn} ${t.maker}`.toLowerCase().includes(needle);
    });
  }, [q, cat, price, favOnly, favs]);

  const suggestions = useMemo(() => {
    if (!list.length) return [];
    const seen = new Set(list.map((t) => t.slug));
    return TOOLS.filter((t) => !seen.has(t.slug)).slice(0, 3);
  }, [list]);

  return (
    <>
      <h1>টুল ডিরেক্টরি</h1>
      <p className="muted">শুধু যাচাই করা টুল — দাম ও অফিসিয়াল লিংকসহ। নতুন টুল যাচাই করে তবেই যোগ করা হয়।</p>

      <h2>আপনার মন কী চায়?</h2>
      <p>
        {MOODS.map((m) => (
          <button
            key={m.cat}
            type="button"
            className="btn secondary"
            style={{ margin: '0 6px 6px 0' }}
            onClick={() => { setCat(m.cat); setMood(m.cat); }}
          >
            {m.labelBn}
          </button>
        ))}
        {mood && <button type="button" className="btn" onClick={() => { setCat('Sob'); setMood(null); }}>সব দেখুন</button>}
      </p>

      <div className="search-row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="টুল খুঁজুন — যেমন: ছবি, ভিডিও, কোডিং…"
          aria-label="টুল খুঁজুন"
        />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label="বিভাগ">
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c === 'Sob' ? 'সব বিভাগ' : c}</option>
          ))}
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)} aria-label="দাম">
          <option value="Sob">সব দাম</option>
          <option value="Free">ফ্রি</option>
          <option value="Paid">পেইড</option>
        </select>
        <button className="btn secondary" type="button" onClick={voiceSearch} disabled={listening}>
          {listening ? 'শুনছি…' : '🎤 ভয়েসে খুঁজুন'}
        </button>
        <button className={favOnly ? 'btn' : 'btn secondary'} type="button" onClick={() => setFavOnly((v) => !v)} aria-pressed={favOnly}>
          ♥ {favOnly ? 'সব টুল দেখুন' : 'শুধু পছন্দের'}
        </button>
      </div>
      {voiceNote && <p className="muted">{voiceNote}</p>}
      <p className="muted">{list.length}টি টুল পাওয়া গেছে। {favs.length > 0 && `পছন্দের: ${favs.length}টি।`}</p>

      {list.map((t) => (
        <article key={t.slug} className="card">
          <span className="chip">{t.category}</span>
          <span className="chip">{t.maker}</span>
          <span className={t.priceBn.includes('ফ্রি') && !t.priceBn.includes('পেইড') ? 'chip free' : 'chip paid'}>
            {t.priceBn.includes('ফ্রি') && !t.priceBn.includes('পেইড') ? 'ফ্রি' : 'পেইড'}
          </span>
          <h3>{t.nameBn} ({t.name})</h3>
          <p>{t.descBn}</p>
          <p>{t.descEn}</p>
          <p className="price">{t.priceBn}</p>
          <p>
            <a href={t.url} target="_blank" rel="noreferrer" onClick={() => recordRecent({ title: `${t.nameBn} (${t.name})`, href: '/tools' })}>অফিসিয়াল লিংক</a>
            {' · '}
            <Link href={`/posts/${t.postSlug}`}>এই টুলের পোস্ট পড়ুন</Link>
            {' · '}
            <button type="button" className="btn secondary" onClick={() => toggleFav(t.slug)}>
              {favs.includes(t.slug) ? '★ পছন্দে আছে' : '☆ পছন্দে রাখুন'}
            </button>
          </p>
        </article>
      ))}
      {list.length === 0 && <p>কোনো টুল পাওয়া যায়নি — অন্য শব্দ দিয়ে খুঁজে দেখুন।</p>}

      {suggestions.length > 0 && (
        <>
          <h2>আরও দেখুন</h2>
          {suggestions.map((t) => (
            <article key={t.slug} className="card">
              <h3>{t.nameBn} ({t.name})</h3>
              <p>{t.descBn}</p>
              <p><Link href={`/posts/${t.postSlug}`}>পোস্ট পড়ুন</Link></p>
            </article>
          ))}
        </>
      )}
    </>
  );
}
