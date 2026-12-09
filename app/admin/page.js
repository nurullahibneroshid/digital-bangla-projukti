'use client';
import { useEffect, useState } from 'react';
import { ADMIN_PASSWORD, ADMIN_STORAGE_KEY } from '../../lib/admin';
import { useLang } from '../../components/LanguageProvider';
import { fmt, catName } from '../../lib/i18n';

// Admin panel v1 — local-first. Additions are saved in this browser and
// exported as JSON to paste into lib/data.js. The database-backed admin
// comes once the Neon project is wired up (see lib/db.js).
export default function AdminPage() {
  const { lang, t } = useLang();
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
    else setMsg(t.wrongPw);
  }

  function add(e) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) { setMsg(t.nameUrlRequired); return; }
    const item = {
      kind, name: name.trim(), nameBn: nameBn.trim(), category,
      priceBn: priceBn.trim(), url: url.trim(), descBn: descBn.trim(),
      added: new Date().toISOString().slice(0, 10),
    };
    save([item, ...items]);
    setMsg(t.addedMsg);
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
        <h1>{t.adminTitle}</h1>
        <p className="muted">{t.adminSub}</p>
        <form onSubmit={login}>
          <label htmlFor="pw">{t.passwordLabel}</label>
          <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} />
          <button className="btn" type="submit">{t.enterBtn}</button>
        </form>
        {msg && <p>{msg}</p>}
      </>
    );
  }

  return (
    <>
      <h1>{t.adminAddTitle}</h1>
      <p className="muted">{t.adminVerifyText}</p>
      <form onSubmit={add}>
        <label htmlFor="kind">{t.typeLabel}</label>
        <select id="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
          <option value="tool">{t.toolOpt}</option>
          <option value="post">{t.postOpt}</option>
        </select>
        <label htmlFor="name">{t.nameEnLabel}</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
        <label htmlFor="nameBn">{t.nameBnLabel}</label>
        <input id="nameBn" value={nameBn} onChange={(e) => setNameBn(e.target.value)} />
        <label htmlFor="category">{t.categoryLabel}</label>
        <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
          {['Chobi', 'Video', 'Lekha', 'Coding', 'Shikha', 'Prompt', 'Khobor', 'Nirapotta'].map((c) => (
            <option key={c} value={c}>{catName(c, lang)}</option>
          ))}
        </select>
        <label htmlFor="priceBn">{t.priceBnLabel}</label>
        <input id="priceBn" value={priceBn} onChange={(e) => setPriceBn(e.target.value)} placeholder={t.pricePh} />
        <label htmlFor="url">{t.officialLink}</label>
        <input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
        <label htmlFor="descBn">{t.descBnLabel}</label>
        <textarea id="descBn" rows={3} value={descBn} onChange={(e) => setDescBn(e.target.value)} />
        <button className="btn" type="submit">{t.addBtn}</button>
      </form>
      {msg && <p>{msg}</p>}

      <h2>{fmt(t.addedTitle, { n: items.length })}</h2>
      {items.map((it, i) => (
        <div key={i} className="card">
          <strong>{it.nameBn || it.name}</strong> ({it.name}) — {it.category} — {it.priceBn}
          <p>{it.descBn}</p>
          <p><a href={it.url} target="_blank" rel="noreferrer">{it.url}</a></p>
        </div>
      ))}
      {items.length > 0 && (
        <p><button className="btn secondary" type="button" onClick={exportJson}>{t.downloadJson}</button></p>
      )}

      <h2>{t.localTitle}</h2>
      <p className="muted">{t.localSub}</p>
      {localCounts && (
        <div className="stats-grid">
          <div className="stat"><b>{localCounts.feedback}</b><span>{t.feedbackCount}</span></div>
          <div className="stat"><b>{localCounts.newsletter}</b><span>{t.newsletterCount}</span></div>
          <div className="stat"><b>{localCounts.reviews}</b><span>{t.reviewsCount}</span></div>
          <div className="stat"><b>{localCounts.submissions}</b><span>{t.submissionsCount}</span></div>
          <div className="stat"><b>{localCounts.chat}</b><span>{t.chatCount}</span></div>
        </div>
      )}

      <h2>{t.allSections}</h2>
      <p>
        <a href="/">{t.home}</a>{' · '}
        <a href="/tools">{t.tools}</a>{' · '}
        <a href="/posts">{t.posts}</a>{' · '}
        <a href="/prompts">{t.prompts}</a>{' · '}
        <a href="/video-guides">{t.videoGuides}</a>{' · '}
        <a href="/quiz">{t.quiz}</a>{' · '}
        <a href="/reviews">{t.reviews}</a>{' · '}
        <a href="/submit">{t.submit}</a>{' · '}
        <a href="/points">{t.points}</a>{' · '}
        <a href="/track">{t.track}</a>
      </p>
      <p className="muted">{t.changePwNote}</p>
    </>
  );
}
