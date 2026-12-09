'use client';
import { PROMPTS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick } from '../../lib/i18n';

export default function PromptsPage() {
  const { lang, t } = useLang();
  return (
    <>
      <h1>{t.promptsTitle}</h1>
      <p className="muted">{t.promptsSub}</p>
      {PROMPTS.map((pr) => (
        <article key={pr.slug} className="card">
          <span className="chip">{pr.tool}</span>
          <h3>{pick(lang, pr.titleBn, pr.titleEn)}</h3>
          <pre className="prompt">{pick(lang, pr.promptBn, pr.promptEn)}</pre>
          <p>{pick(lang, pr.howBn, pr.howEn)}</p>
        </article>
      ))}
    </>
  );
}
