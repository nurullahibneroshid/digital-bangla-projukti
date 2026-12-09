'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';
import { currentVisitor, signoutVisitor, getPoints } from '../../lib/settings';


export default function AccountPage() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [savedName, setSavedName] = useState('');
  const [points, setPoints] = useState(0);
  const [favCount, setFavCount] = useState(0);
  const [quizBest, setQuizBest] = useState(null);
  const [readCount, setReadCount] = useState(0);
  const [saved, setSaved] = useState(false);
  const [visitor, setVisitor] = useState(null);
  const [notify, setNotify] = useState('off');
  const [shared, setShared] = useState(false);
  const [signedOut, setSignedOut] = useState(false);

  function refresh() {
    try {
      setVisitor(currentVisitor());
      const profile = localStorage.getItem('dbp-profile') || '';
      setSavedName(profile);
      setName(profile);
      setPoints(getPoints());
      setFavCount(JSON.parse(localStorage.getItem('dbp-favs') || '[]').length);
      const best = localStorage.getItem('dbp-quiz-best');
      setQuizBest(best === null || best === '' ? null : Number(best));
      let read = JSON.parse(localStorage.getItem('dbp-track') || '[]');
      if (!read.length) read = JSON.parse(localStorage.getItem('dbp-read-posts') || '[]');
      setReadCount(read.length);
      setNotify(localStorage.getItem('dbp-notify') || 'off');
    } catch { /* empty */ }
  }

  useEffect(() => {
    refresh();
    const onPts = () => setPoints(getPoints());
    window.addEventListener('dbp-points-changed', onPts);
    return () => window.removeEventListener('dbp-points-changed', onPts);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim()) return;
    localStorage.setItem('dbp-profile', name.trim());
    setSavedName(name.trim());
    setSaved(true);
  }

  function signOut() {
    signoutVisitor();
    setVisitor(null);
    setSignedOut(true);
    setPoints(getPoints());
  }

  async function enableNotify() {
    if (!('Notification' in window)) { setNotify('denied'); return; }
    try {
      const perm = await Notification.requestPermission();
      const val = perm === 'granted' ? 'on' : perm === 'denied' ? 'denied' : 'off';
      localStorage.setItem('dbp-notify', val);
      setNotify(val);
    } catch {
      setNotify('denied');
    }
  }

  function disableNotify() {
    localStorage.setItem('dbp-notify', 'off');
    setNotify('off');
  }

  function shareProgress() {
    const displayName = (visitor && visitor.name) || savedName || '';
    if (!displayName) return;
    const url = `${window.location.origin}/u/${encodeURIComponent(displayName)}#points=${points}`;
    const done = () => setShared(true);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(done);
    } else done();
  }

  const notifyLabel = notify === 'on' ? t.accountNotifyOn : notify === 'denied' ? t.accountNotifyDenied : t.accountNotifyOff;

  return (
    <>
      <h1>{t.accountTitle}</h1>
      <p className="muted">{t.accountSub}</p>

      {visitor ? (
        <div className="card">
          <p>{t.accountSignedInAs}: <strong>{visitor.name}</strong> ({visitor.email})</p>
          <p><button className="btn secondary" type="button" onClick={signOut}>{t.signout}</button></p>
        </div>
      ) : (
        <div className="card">
          <p>{t.accountGuest}</p>
          {signedOut && <p>{t.authSignedOut}</p>}
          <p>
            <Link href="/signin" className="btn">{t.signin}</Link>
            {' '}
            <Link href="/signup" className="btn secondary">{t.signup}</Link>
          </p>
        </div>
      )}

      <form className="card" onSubmit={submit}>
        <label htmlFor="ac-name">{t.yourName}</label>
        <input id="ac-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePh} required />
        <button className="btn" type="submit">{t.saveName}</button>
        {saved && <p>{t.thanksName}</p>}
      </form>

      <div className="card">
        <h2>{t.summaryTitle}</h2>
        <p>{t.nameRow} <strong>{(visitor && visitor.name) || savedName || t.notGiven}</strong></p>
        <p>{t.pointsRow} <strong>{points}</strong> · <Link href="/points">{t.pointsBtn}</Link></p>
        <p>{t.favToolsRow} <strong>{favCount}</strong> · <Link href="/favourites">{t.favourites}</Link></p>
        <p>{t.quizBestRow} <strong>{quizBest === null ? t.notPlayed : quizBest}</strong> · <Link href="/quiz">{t.quiz}</Link></p>
        <p>{t.readPostsRow} <strong>{readCount}</strong> · <Link href="/track">{t.track}</Link></p>
        <p className="muted">{t.browserOnlyNote}</p>
      </div>

      <div className="card">
        <h2>{t.accountNotify}</h2>
        <p>{notifyLabel}</p>
        {notify === 'on' ? (
          <p><button className="btn secondary" type="button" onClick={disableNotify}>{t.accountNotifyOff}</button></p>
        ) : (
          <p><button className="btn" type="button" onClick={enableNotify}>{t.accountNotifyOn}</button></p>
        )}
      </div>

      <div className="card">
        <h2>{t.accountShare}</h2>
        <p>
          <button
            className="btn"
            type="button"
            onClick={shareProgress}
            disabled={!(visitor && visitor.name) && !savedName}
          >
            {t.accountShare}
          </button>
        </p>
        {shared && <p>{t.accountShareCopied}</p>}
      </div>

      <p>{t.ownerLine} <Link href="/nurullahlogin">{t.goAdmin}</Link></p>
    </>
  );
}
