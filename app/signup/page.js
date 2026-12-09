'use client';
import { useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';
import { fmt } from '../../lib/i18n';
import { signupVisitor } from '../../lib/settings';

export default function SignupPage() {
  const { t } = useLang();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');
  const [account, setAccount] = useState(null);

  async function submit(e) {
    e.preventDefault();
    setError('');
    const res = await signupVisitor(name, email, pw);
    if (!res.ok) {
      setError(res.error === 'exists' ? t.authExists : t.authInvalid);
      return;
    }
    setAccount(res.account);
  }

  if (account) {
    return (
      <>
        <h1>{t.signup}</h1>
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
      <h1>{t.signup}</h1>
      <p className="muted">{t.authLocalNote}</p>
      <form className="card" onSubmit={submit}>
        <label htmlFor="su-name">{t.authName}</label>
        <input id="su-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.authNamePh} required />
        <label htmlFor="su-email">{t.authEmail}</label>
        <input id="su-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t.authEmailPh} required />
        <label htmlFor="su-pw">{t.authPassword}</label>
        <input id="su-pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} required />
        <button className="btn" type="submit">{t.signup}</button>
        {error && <p>{error}</p>}
      </form>
      <p><Link href="/signin">{t.authHaveAccount}</Link></p>
    </>
  );
}
