'use client';
import { useEffect, useState } from 'react';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';

export default function EventsPage() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [done, setDone] = useState(false);
  const [regs, setRegs] = useState([]);
  useEffect(() => {
    try { setRegs(JSON.parse(localStorage.getItem('dbp-events') || '[]')); } catch { /* empty */ }
  }, []);
  function register(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const next = [{ name: name.trim(), date: new Date().toISOString().slice(0, 10) }, ...regs];
    setRegs(next);
    localStorage.setItem('dbp-events', JSON.stringify(next));
    setDone(true);
  }
  return (
    <>
      <h1>{t.eventsTitle}</h1>
      <div className="card">
        <h2>{t.upcoming}</h2>
        <p>{t.noEvent}</p>
      </div>
      <form className="card" onSubmit={register}>
        <h2>{t.interestTitle}</h2>
        <p className="muted">{t.interestSub}</p>
        <label htmlFor="ev-name">{t.yourName}</label>
        <input id="ev-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePh} />
        <button className="btn" type="submit">{t.interestBtn}</button>
      </form>
      {done && <p>{t.thanksInterest}</p>}
      {regs.length > 0 && <p className="muted">{fmt(t.interestedCount, { n: regs.length })}</p>}
    </>
  );
}
