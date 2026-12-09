'use client';
import { useEffect, useState } from 'react';
import { POINT_RULES } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';

export default function PointsPage() {
  const { lang, t } = useLang();
  const [points, setPoints] = useState(0);
  useEffect(() => {
    const read = () => setPoints(Number(localStorage.getItem('dbp-points') || 0));
    read();
    window.addEventListener('dbp-points-changed', read);
    return () => window.removeEventListener('dbp-points-changed', read);
  }, []);
  return (
    <>
      <h1>{t.pointsTitle}</h1>
      <p>{t.pointsYour} <strong>{points}</strong></p>
      <h2>{t.pointsRules}</h2>
      <ul>
        {POINT_RULES.map((r, i) => (
          <li key={i}>{pick(lang, r.actionBn, r.actionEn)} — {r.points} {t.pointsSuffix}</li>
        ))}
      </ul>
      <div className="card">
        <h2>{t.shopTitle}</h2>
        <p>{t.shopText}</p>
      </div>
    </>
  );
}
