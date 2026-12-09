'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';
import { signinVisitor } from '../../lib/settings';

export default function SigninPage() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [account, setAccount] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError('');
    const res = await signinVisitor(email, pw);
    if (!res.ok) {
      setError(
        res.error === 'wrong' ? t.authWrong
          : res.error === 'disabled' ? t.authDisabled
            : t.authNotFound,
      );
      return;
    }
    setAccount(res.account);
  }

  if (account) {
    return (
      <>
        <h1>{t.signin}</h1>
        <div className="card">
          <h2>{fmt(t.authWelcome, { n: account.name })}</h2>
          <p><Link href="/account" className="btn">{t.account}</Link></p>
          <p><Link href="/quiz" className="btn secondary">{t.playQuizBtn}</Link></p>
        </div>
      </>
    );
  }

  return (
    <>
      <h1>{t.signin}</h1>
      <p className="muted">{t.authLocalNote}</p>
      <form className="card" onSubmit={submit}>
        <label htmlFor="si-email">{t.authEmail}</label>
        <input id="si-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.authEmailPh} required />
        <label htmlFor="si-pw">{t.authPassword}</label>
        <input id="si-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        <button className="btn" type="submit">{t.signin}</button>
        {error && <p>{error}</p>}
      </form>
      <p><Link href="/signup">{t.authNoAccount}</Link></p>
    </>
  );
}
