'use client';
import Link from 'next/link';
import { BUNDLES, PLANS } from '../../lib/extra';
import { TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';

export default function BundlesPage() {
  const { lang, t } = useLang();
  return (
    <>
      <h1>{t.bundlesTitle}</h1>
      <p className="muted">{t.bundlesSub}</p>
      {BUNDLES.map((b) => (
        <article key={b.slug} className="card">
          <h2>{pick(lang, b.titleBn, b.titleEn)}</h2>
          <p>{pick(lang, b.useBn, b.useEn)}</p>
          <ul>
            {b.toolSlugs.map((s) => {
              const tool = TOOLS.find((x) => x.slug === s);
              if (!tool) return null;
              return <li key={s}><Link href={`/posts/${tool.postSlug}`}>{lang === 'en' ? tool.name : `${tool.nameBn} (${tool.name})`}</Link> — {pick(lang, tool.priceBn, tool.priceEn)}</li>;
            })}
          </ul>
        </article>
      ))}
      <h2>{t.plansTeaserTitle}</h2>
      <p className="muted">{t.plansTeaserSub}</p>
      {PLANS.map((p) => (
        <article key={p.slug} className="card">
          <h3>{pick(lang, p.titleBn, p.titleEn)}</h3>
          <p><Link href="/plans" className="btn secondary">{t.viewPlanBtn}</Link></p>
        </article>
      ))}
    </>
  );
}
