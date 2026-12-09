'use client';
import { useEffect, useState } from 'react';
import { ADMIN_PASSWORD, ADMIN_STORAGE_KEY } from '../../lib/admin';

// Admin panel v1 — local-first. Additions are saved in this browser and
// exported as JSON to paste into lib/data.js. The database-backed admin
// comes once the Neon project is wired up (see lib/db.js).
export default function AdminPage() {
  const [pw, setPw] = useState('');
  const [ok, setOk] = useState(false);
  const [items, setItems] = useState([]);
  const [localCounts, setLocalCounts] = useState(null);
  const [kind, setKind] = useState('tool');
  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [category, setCategory] = useState('Chobi');
  const [priceBn, setPriceBn] = useState('');
  const [url, setUrl] = useState('');
  const [descBn, setDescBn] = useState('');
  const [msg, setMsg] = useState('');

  useEffect(() => {
    try {
      const raw = localStorage.getItem(ADMIN_STORAGE_KEY);
      if (raw) setItems(JSON.parse(raw));
      const count = (k) => { try { return JSON.parse(localStorage.getItem(k) || '[]').length; } catch { return 0; } };
      setLocalCounts({
        feedback: count('dbp-feedback'),
        newsletter: count('dbp-newsletter'),
        reviews: count('dbp-reviews'),
        submissions: count('dbp-submissions'),
        chat: count('dbp-chat'),
      });
    } catch { /* empty on first use */ }
  }, []);

  function save(list) {
    setItems(list);
    localStorage.setItem(ADMIN_STORAGE_KEY, JSON.stringify(list));
  }

  function login(e) {
    e.preventDefault();
    if (pw === ADMIN_PASSWORD) setOk(true);
    else setMsg('ভুল পাসওয়ার্ড।');
  }

  function add(e) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) { setMsg('নাম আর অফিসিয়াল লিংক দিতেই হবে।'); return; }
    const item = {
      kind, name: name.trim(), nameBn: nameBn.trim(), category,
      priceBn: priceBn.trim(), url: url.trim(), descBn: descBn.trim(),
      added: new Date().toISOString().slice(0, 10),
    };
    save([item, ...items]);
    setMsg('যোগ করা হয়েছে — মনে রাখবেন: এটি প্রথমে যাচাই করে নিন, তারপর lib/data.js-এ বসান।');
    setName(''); setNameBn(''); setPriceBn(''); setUrl(''); setDescBn('');
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(items, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'digital-bangla-projukti-admin-additions.json';
    a.click();
  }

  if (!ok) {
    return (
      <>
        <h1>অ্যাডমিন</h1>
        <p className="muted">শুধু পেজের মালিকের জন্য। পাসওয়ার্ড lib/admin.js-এ বদলানো যায়।</p>
        <form onSubmit={login}>
          <label htmlFor="pw">পাসওয়ার্ড</label>
          <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className="btn" type="submit">ঢুকুন</button>
        </form>
        {msg && <p>{msg}</p>}
      </>
    );
  }

  return (
    <>
      <h1>অ্যাডমিন — নতুন টুল / পোস্ট যোগ করুন</h1>
      <p className="muted">
        প্রথমে ৫টি যাচাই করুন: টুলটি আসলেই আছে কি না, অফিসিয়াল লিংক ঠিক কি না, দাম ঠিক কি না,
        খবরটি নতুন কি না, বাংলাদেশ থেকে ব্যবহার করা যায় কি না। যাচাইয়ে ফেল করলে যোগ করবেন না।
      </p>
      <form onSubmit={add}>
        <label htmlFor="kind">ধরন</label>
        <select id="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="tool">টুল</option>
          <option value="post">পোস্ট</option>
        </select>
        <label htmlFor="name">নাম (English)</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="nameBn">নাম (বাংলা)</label>
        <input id="nameBn" value={nameBn} onChange={(e) => setNameBn(e.target.value)} />
        <label htmlFor="category">বিভাগ</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {['Chobi', 'Video', 'Lekha', 'Coding', 'Shikha', 'Prompt', 'Khobor', 'Nirapotta'].map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
        <label htmlFor="priceBn">দাম (বাংলায়)</label>
        <input id="priceBn" value={priceBn} onChange={(e) => setPriceBn(e.target.value)} placeholder="যেমন: ফ্রি, বা পেইড $০.০৫/সেকেন্ড" />
        <label htmlFor="url">অফিসিয়াল লিংক</label>
        <input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
        <label htmlFor="descBn">বর্ণনা (বাংলায়)</label>
        <textarea id="descBn" rows={3} value={descBn} onChange={(e) => setDescBn(e.target.value)} />
        <button className="btn" type="submit">যোগ করুন</button>
      </form>
      {msg && <p>{msg}</p>}

      <h2>এই ব্রাউজারে যোগ করা হয়েছে ({items.length}টি)</h2>
      {items.map((it, i) => (
        <div key={i} className="card">
          <strong>{it.nameBn || it.name}</strong> ({it.name}) — {it.category} — {it.priceBn}
          <p>{it.descBn}</p>
          <p><a href={it.url} target="_blank" rel="noreferrer">{it.url}</a></p>
        </div>
      ))}
      {items.length > 0 && (
        <p><button className="btn secondary" type="button" onClick={exportJson}>JSON ডাউনলোড করুন</button></p>
      )}

      <h2>এই ব্রাউজারে জমা আছে</h2>
      <p className="muted">মতামত, নিউজলেটার, রিভিউ, জমা দেওয়া টুল আর চ্যাট — এই ব্রাউজারেই জমা থাকে, সার্ভারে নয়।</p>
      {localCounts && (
        <div className="stats-grid">
          <div className="stat"><b>{localCounts.feedback}</b><span>মতামত</span></div>
          <div className="stat"><b>{localCounts.newsletter}</b><span>নিউজলেটার</span></div>
          <div className="stat"><b>{localCounts.reviews}</b><span>রিভিউ</span></div>
          <div className="stat"><b>{localCounts.submissions}</b><span>জমা দেওয়া</span></div>
          <div className="stat"><b>{localCounts.chat}</b><span>চ্যাট বার্তা</span></div>
        </div>
      )}

      <h2>সব সেকশন</h2>
      <p>
        <a href="/">হোম</a>{' · '}
        <a href="/tools">টুল</a>{' · '}
        <a href="/posts">পোস্ট</a>{' · '}
        <a href="/prompts">প্রম্পট</a>{' · '}
        <a href="/video-guides">ভিডিও গাইড</a>{' · '}
        <a href="/quiz">কুইজ</a>{' · '}
        <a href="/reviews">রিভিউ</a>{' · '}
        <a href="/submit">জমা দিন</a>{' · '}
        <a href="/points">পয়েন্ট</a>{' · '}
        <a href="/track">অগ্রগতি</a>
      </p>
      <p className="muted">পাসওয়ার্ড বদলাতে চাইলে lib/admin.js দেখুন (বা Vercel-এ NEXT_PUBLIC_ADMIN_PASSWORD বসান)।</p>
    </>
  );
}
