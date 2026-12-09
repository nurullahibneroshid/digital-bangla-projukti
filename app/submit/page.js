'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { CATEGORIES } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { fmt, catName } from '../../lib/i18n';

const KEY = 'dbp-submissions';

export default function SubmitPage() {
  const { lang, t } = useLang();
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

  const CHECKS = [t.check1, t.check2, t.check3, t.check4, t.check5];

  return (
    <>
      <h1>{t.submitTitle}</h1>
      <p className="muted">{t.submitSub}</p>

      <form className="card" onSubmit={submit}>
        <label htmlFor="sb-name-en">{t.nameEnLabel}</label>
        <input id="sb-name-en" value={nameEn} onChange={(e) => setNameEn(e.target.value)} placeholder="Tool name in English" required />
        <label htmlFor="sb-name-bn">{t.nameBnLabel}</label>
        <input id="sb-name-bn" value={nameBn} onChange={(e) => setNameBn(e.target.value)} placeholder="বাংলায় নাম" required />
        <label htmlFor="sb-cat">{t.categoryLabel}</label>
        <select id="sb-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.filter((c) => c !== 'Sob').map((c) => (
            <option key={c} value={c}>{catName(c, lang)}</option>
          ))}
        </select>
        <label htmlFor="sb-url">{t.officialLink}</label>
        <input id="sb-url" type="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" required />
        <label htmlFor="sb-price">{t.priceBnLabel}</label>
        <input id="sb-price" value={priceBn} onChange={(e) => setPriceBn(e.target.value)} placeholder={t.pricePh} />
        <label htmlFor="sb-desc">{t.descBnLabel}</label>
        <textarea id="sb-desc" rows={4} value={descBn} onChange={(e) => setDescBn(e.target.value)} placeholder={t.descPh} required />
        <button className="btn" type="submit">{t.submit}</button>
      </form>

      {saved && (
        <div className="card">
          <h2>{t.submittedTitle}</h2>
          <p>“{saved.nameBn} ({saved.nameEn})” {t.submittedText}</p>
          <ol>
            {CHECKS.map((c) => <li key={c}>{c}</li>)}
          </ol>
          <p className="muted">{t.submittedOnly}</p>
        </div>
      )}

      {count > 0 && <p className="muted">{fmt(t.savedCount, { n: count })}</p>}
      <p><Link href="/tools">{t.viewToolsDir}</Link> · <Link href="/">{t.backHome}</Link></p>
    </>
  );
}
