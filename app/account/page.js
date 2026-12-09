'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';


export default function AccountPage() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');
  const [points, setPoints] = useState(0);
  const [favCount, setFavCount] = useState(0);
  const [quizBest, setQuizBest] = useState(null);
  const [readCount, setReadCount] = useState(0);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    try {
      const profile = localStorage.getItem('dbp-profile') || '';
      setSavedName(profile);
      setName(profile);
      setPoints(Number(localStorage.getItem('dbp-points') || 0));
      setFavCount(JSON.parse(localStorage.getItem('dbp-favs') || '[]').length);
      const best = localStorage.getItem('dbp-quiz-best');
      setQuizBest(best === null || best === '' ? null : Number(best));
      // Posts read/ticked: 'dbp-track' per spec; fall back to the track
      // page's 'dbp-read-posts' key if 'dbp-track' is empty.
      let read = JSON.parse(localStorage.getItem('dbp-track') || '[]');
      if (!read.length) read = JSON.parse(localStorage.getItem('dbp-read-posts') || '[]');
      setReadCount(read.length);
    } catch { /* empty */ }
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    localStorage.setItem('dbp-profile', name.trim());
    setSavedName(name.trim());
    setSaved(true);
  }

  return (
    <>
      <h1>{t.accountTitle}</h1>
      <p className="muted">{t.accountSub}</p>

      <form className="card" onSubmit={submit}>
        <label htmlFor="ac-name">{t.yourName}</label>
        <input id="ac-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePh} required />
        <button className="btn" type="submit">{t.saveName}</button>
        {saved && <p>{t.thanksName}</p>}
      </form>

      <div className="card">
        <h2>{t.summaryTitle}</h2>
        <p>{t.nameRow} <strong>{savedName || t.notGiven}</strong></p>
        <p>{t.pointsRow} <strong>{points}</strong> · <Link href="/points">{t.pointsBtn}</Link></p>
        <p>{t.favToolsRow} <strong>{favCount}</strong> · <Link href="/favourites">{t.favourites}</Link></p>
        <p>{t.quizBestRow} <strong>{quizBest === null ? t.notPlayed : quizBest}</strong> · <Link href="/quiz">{t.quiz}</Link></p>
        <p>{t.readPostsRow} <strong>{readCount}</strong> · <Link href="/track">{t.track}</Link></p>
        <p className="muted">{t.browserOnlyNote}</p>
      </div>

      <p>{t.ownerLine} <Link href="/admin">{t.goAdmin}</Link></p>
    </>
  );
}
