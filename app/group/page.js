'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';

export default function GroupPage() {
  const { lang, t } = useLang();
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
      <h1>{t.groupTitle}</h1>
      <p className="muted">{t.groupSub}</p>
      <form className="card" onSubmit={create}>
        <label htmlFor="members">{t.membersLabel}</label>
        <input id="members" value={members} onChange={(e) => setMembers(e.target.value)} placeholder={t.membersPh} />
        <label htmlFor="tool">{t.toolLabel}</label>
        <select id="tool" value={tool} onChange={(e) => setTool(e.target.value)}>
          {TOOLS.map((tool) => <option key={tool.slug} value={tool.slug}>{lang === 'en' ? tool.name : `${tool.nameBn} (${tool.name})`}</option>)}
        </select>
        <button className="btn" type="submit">{t.createGroup}</button>
      </form>
      <h2>{fmt(t.yourGroups, { n: shown.length })}</h2>
      {shown.length === 0 && <p>{t.noGroups}</p>}
      {shown.map((g, i) => (
        <article key={i} className="card">
          <p><strong>{g.names.join(', ')}</strong> — {g.tool} — {g.date}</p>
          <p><Link href="/tools">{t.viewToolsBtn}</Link></p>
        </article>
      ))}
    </>
  );
}
