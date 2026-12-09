'use client';
import { useEffect, useState } from 'react';
import { POINT_RULES } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';
import {
  getPoints, setPoints, loadShop, saveShop,
  syncVisitorPoints, useSiteSettings,
} from '../../lib/settings';

export default function PointsPage() {
  const { lang, t } = useLang();
  const settings = useSiteSettings();
  const [points, setPointsState] = useState(0);
  const [shop, setShop] = useState({ hints: 0, skips: 0 });
  const [msg, setMsg] = useState('');

  useEffect(() => {
    const read = () => {
      setPointsState(getPoints());
      setShop(loadShop());
    };
    read();
    window.addEventListener('dbp-points-changed', read);
    return () => window.removeEventListener('dbp-points-changed', read);
  }, []);

  function buy(kind) {
    const cost = kind === 'hint' ? settings.hintCost : settings.skipCost;
    const cur = getPoints();
    if (cur < cost) { setMsg(t.shopNotEnough); return; }
    setPoints(cur - cost);
    syncVisitorPoints();
    const next = { ...loadShop() };
    if (kind === 'hint') next.hints = (next.hints || 0) + 1;
    else next.skips = (next.skips || 0) + 1;
    saveShop(next);
    setShop(next);
    setMsg(t.shopBought);
  }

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
        <div className="card">
          <h3>{t.shopHint}</h3>
          <p className="muted">{t.shopHintSub}</p>
          <p><strong>{settings.hintCost} {t.pointsSuffix}</strong> · {t.shopOwned}: <strong>{shop.hints || 0}</strong></p>
          <p><button className="btn" type="button" onClick={() => buy('hint')}>{t.shopBuy}</button></p>
        </div>
        <div className="card">
          <h3>{t.shopSkip}</h3>
          <p className="muted">{t.shopSkipSub}</p>
          <p><strong>{settings.skipCost} {t.pointsSuffix}</strong> · {t.shopOwned}: <strong>{shop.skips || 0}</strong></p>
          <p><button className="btn" type="button" onClick={() => buy('skip')}>{t.shopBuy}</button></p>
        </div>
        {msg && <p>{msg}</p>}
      </div>
    </>
  );
}
