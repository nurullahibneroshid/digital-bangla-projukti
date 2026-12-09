'use client';
import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';

export default function GroupPage() {
  const { t } = useLang();
  return (
    <Suspense fallback={<p>{t.groupTitle}</p>}>
      <GroupPageInner />
    </Suspense>
  );
}

function GroupPageInner() {
  const { lang, t } = useLang();
  const searchParams = useSearchParams();
  const [members, setMembers] = useState('');
  const [lists, setLists] = useState([]);
  const [tool, setTool] = useState(TOOLS[0].slug);
  const [saved, setSaved] = useState([]);
  const [joinCode, setJoinCode] = useState('');
  const [joined, setJoined] = useState(null);
  const [joinMsg, setJoinMsg] = useState('');
  const [copied, setCopied] = useState('');

  useEffect(() => {
    try {
      const groups = JSON.parse(localStorage.getItem('dbp-groups') || '[]');
      setSaved(groups);
      const code = searchParams.get('code');
      if (code) {
        const found = groups.find((g) => g.code === code);
        if (found) { setJoined(found); setJoinMsg('joined'); }
        else setJoinMsg('nocode');
      }
    } catch { /* empty */ }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function makeCode() {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let s = '';
    for (let i = 0; i < 4; i++) s += chars[Math.floor(Math.random() * chars.length)];
    return `DBP-${s}`;
  }

  function create(e) {
    e.preventDefault();
    const names = members.split(',').map((s) => s.trim()).filter(Boolean);
    if (names.length < 2) return;
    const t = TOOLS.find((x) => x.slug === tool);
    const list = {
      names, tool: t ? t.nameBn : tool, date: new Date().toISOString().slice(0, 10),
      code: makeCode(),
    };
    const next = [list, ...saved];
    setSaved(next);
    localStorage.setItem('dbp-groups', JSON.stringify(next));
    setLists(next);
    setMembers('');
  }

  function copyLink(code) {
    const url = `${window.location.origin}/group?code=${code}`;
    const done = () => setCopied(code);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else done();
  }

  function join(e) {
    e.preventDefault();
    const code = joinCode.trim().toUpperCase();
    if (!code) return;
    const found = saved.find((g) => g.code === code);
    if (found) { setJoined(found); setJoinMsg('joined'); }
    else { setJoined(null); setJoinMsg('nocode'); }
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

      <form className="card" onSubmit={join}>
        <label htmlFor="joincode">{t.groupJoin}</label>
        <input id="joincode" value={joinCode} onChange={(e) => setJoinCode(e.target.value)} placeholder={t.groupCodePh} />
        <button className="btn" type="submit">{t.groupJoin}</button>
        {joinMsg === 'joined' && joined && (
          <p><strong>{t.groupJoined}</strong> — {joined.names.join(', ')} — {joined.tool} — {joined.date}</p>
        )}
        {joinMsg === 'nocode' && <p>{t.groupNoCode}</p>}
      </form>

      <h2>{fmt(t.yourGroups, { n: shown.length })}</h2>
      {shown.length === 0 && <p>{t.noGroups}</p>}
      {shown.map((g, i) => (
        <article key={i} className="card">
          <p><strong>{g.names.join(', ')}</strong> — {g.tool} — {g.date}</p>
          {g.code && (
            <p>{t.groupCode}: <strong>{g.code}</strong>
              {' '}
              <button type="button" className="btn secondary" onClick={() => copyLink(g.code)}>
                {copied === g.code ? t.accountShareCopied : t.groupShare}
              </button>
            </p>
          )}
          <p><Link href="/tools">{t.viewToolsBtn}</Link></p>
        </article>
      ))}
    </>
  );
}
