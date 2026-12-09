'use client';
import { VIDEO_GUIDES } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';

export default function VideoGuidesPage() {
  const { lang, t } = useLang();
  return (
    <>
      <h1>{t.guidesPageTitle}</h1>
      <p className="muted">{t.guidesPageSub}</p>
      {VIDEO_GUIDES.map((g) => (
        <article key={g.slug} className="card">
          <h3>{pick(lang, g.titleBn, g.titleEn)}</h3>
          <ol>
            {pick(lang, g.stepsBn, g.stepsEn).map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ol>
          <p className="price">{pick(lang, g.priceBn, g.priceEn || g.priceBn)}</p>
          <p>
            <a href={g.url} target="_blank" rel="noreferrer">{t.officialLink}</a>
          </p>
        </article>
      ))}
    </>
  );
}
