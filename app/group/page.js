'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '../../lib/data';

export default function GroupPage() {
  const [members, setMembers] = useState('');
  const [lists, setLists] = useState([]);
  const [tool, setTool] = useState(TOOLS[0].slug);
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    try { setSaved(JSON.parse(localStorage.getItem('dbp-groups') || '[]')); } catch { /* empty */ }
  }, []);

  function create(e) {
    e.preventDefault();
    const names = members.split(',').map((s) => s.trim()).filter(Boolean);
    if (names.length < 2) return;
    const t = TOOLS.find((x) => x.slug === tool);
    const list = { names, tool: t ? t.nameBn : tool, date: new Date().toISOString().slice(0, 10) };
    const next = [list, ...saved];
    setSaved(next);
    localStorage.setItem('dbp-groups', JSON.stringify(next));
    setLists(next);
    setMembers('');
  }
  const shown = lists.length ? lists : saved;
  return (
    <>
      <h1>দল বেঁধে শেখা</h1>
      <p className="muted">বন্ধুদের সঙ্গে একই টুল শিখুন — একসঙ্গে তালিকা বানান। এটি শুধু আপনার ব্রাউজারে থাকে, কোনো টাকা লাগে না।</p>
      <form className="card" onSubmit={create}>
        <label htmlFor="members">সদস্যদের নাম (কমা দিয়ে আলাদা করুন, কমপক্ষে ২ জন)</label>
        <input id="members" value={members} onChange={(e) => setMembers(e.target.value)} placeholder="যেমন: রহিম, করিম" />
        <label htmlFor="tool">কোন টুল শিখবেন?</label>
        <select id="tool" value={tool} onChange={(e) => setTool(e.target.value)}>
          {TOOLS.map((t) => <option key={t.slug} value={t.slug}>{t.nameBn} ({t.name})</option>)}
        </select>
        <button className="btn" type="submit">দল বানান</button>
      </form>
      <h2>আপনার দল ({shown.length}টি)</h2>
      {shown.length === 0 && <p>এখনো কোনো দল বানানো হয়নি।</p>}
      {shown.map((g, i) => (
        <article key={i} className="card">
          <p><strong>{g.names.join(', ')}</strong> — {g.tool} — {g.date}</p>
          <p><Link href="/tools">টুল দেখুন</Link></p>
        </article>
      ))}
    </>
  );
}
