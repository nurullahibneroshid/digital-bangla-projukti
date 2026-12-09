'use client';
import { PLANS } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';

export default function PlansPage() {
  const { lang, t } = useLang();
  return (
    <>
      <h1>{t.plansTitle}</h1>
      <p className="muted">{t.plansSub}</p>
      {PLANS.map((p) => (
        <article key={p.slug} className="card">
          <h2>{pick(lang, p.titleBn, p.titleEn)}</h2>
          <ol>
            {pick(lang, p.daysBn, p.daysEn).map((d, i) => (
              <li key={i}>{d}</li>
            ))}
          </ol>
        </article>
      ))}
    </>
  );
}
