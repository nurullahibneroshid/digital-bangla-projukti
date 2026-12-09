'use client';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';


export default function BoardPage() {
  const { t } = useLang();
  return (
    <>
      <h1>{t.boardTitle}</h1>
      <p>{t.boardP1}</p>
      <div className="card">
        <h2>{t.boardNotYet}</h2>
        <p>{t.boardNotYetText}</p>
        <p><Link href="/quiz">{t.playQuizBtn}</Link></p>
      </div>
      <p><Link href="/quiz" className="btn">{t.playQuizBtn}</Link></p>
    </>
  );
}
