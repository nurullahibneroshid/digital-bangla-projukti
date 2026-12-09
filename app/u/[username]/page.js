'use client';
import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../../components/LanguageProvider';
import { pick } from '../../../lib/i18n';
import { loadAccounts, quizTitleFor, getPoints, currentVisitor } from '../../../lib/settings';

export default function ProfilePage({ params }) {
  const { username } = use(params);
  const { lang, t } = useLang();
  const [account, setAccount] = useState(null);
  const [loaded, setLoaded] = useState(false);
  const [sharedPoints, setSharedPoints] = useState(null);
  const [readCount, setReadCount] = useState(null);

  useEffect(() => {
    const name = decodeURIComponent(username || '');
    const found = loadAccounts().find(
      (a) => a.name && a.name.toLowerCase() === name.toLowerCase() && !a.disabled,
    );
    setAccount(found || null);
    setLoaded(true);
    // URL hash stats shared by the visitor (e.g. #points=120).
    try {
      const hash = new URLSearchParams(window.location.hash.slice(1));
      const p = hash.get('points');
      if (p !== null && !Number.isNaN(Number(p))) setSharedPoints(Number(p));
    } catch { /* ignore */ }
    // Read count is only known for this browser's own profile.
    const me = currentVisitor();
    if (found && me && me.id === found.id) {
      try {
        let read = JSON.parse(localStorage.getItem('dbp-track') || '[]');
        if (!read.length) read = JSON.parse(localStorage.getItem('dbp-read-posts') || '[]');
        setReadCount(read.length);
      } catch { /* empty */ }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username]);

  if (!loaded) return <p>{t.profileTitle}</p>;
  if (!account) {
    return (
      <>
        <h1>{t.profileTitle}</h1>
        <p>{t.profileNotFound}</p>
        <p><Link href="/leaderboard">{t.leaderboardTitle}</Link></p>
      </>
    );
  }

  const title = quizTitleFor(account.points || 0);
  const isMe = (() => { const me = currentVisitor(); return me && me.id === account.id; })();
  const shownPoints = isMe ? getPoints() : (account.points || 0);

  return (
    <>
      <h1>{account.name}</h1>
      <div className="card">
        <p>{t.profilePoints}: <strong>{shownPoints}</strong></p>
        {sharedPoints !== null && (
          <p className="muted">{t.accountShare}: {sharedPoints} {t.pointsSuffix}</p>
        )}
        <p>{t.profileQuizBest}: <strong>{account.quizBest || 0}</strong></p>
        <p>{t.profileTitleLabel}: <strong>{pick(lang, title.bn, title.en)}</strong></p>
        {readCount !== null && <p>{t.profileRead}: <strong>{readCount}</strong></p>}
        <p className="muted">{account.created}</p>
      </div>
      <p><Link href="/leaderboard">{t.leaderboardTitle}</Link></p>
    </>
  );
}
