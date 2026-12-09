'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';
import { pick, catName } from '../../lib/i18n';

export default function FavouritesPage() {
  const { lang, t } = useLang();
  const [favs, setFavs] = useState([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      setFavs(JSON.parse(localStorage.getItem('dbp-favs') || '[]'));
    } catch { /* empty */ }
    setLoaded(true);
  }, []);

  function remove(slug) {
    const next = favs.filter((s) => s !== slug);
    setFavs(next);
    localStorage.setItem('dbp-favs', JSON.stringify(next));
  }

  const list = TOOLS.filter((tool) => favs.includes(tool.slug));

  return (
    <>
      <h1>{t.favTitle}</h1>
      <p className="muted">{t.favSub}</p>

      {loaded && list.length === 0 && (
        <p className="card">{t.noFavPre} <Link href="/tools">{t.toolsDirTitle}</Link> {t.noFavMid}</p>
      )}

      {list.map((tool) => (
        <article key={tool.slug} className="card">
          <span className="chip">{catName(tool.category, lang)}</span>
          <span className="chip">{tool.maker}</span>
          <h3>{lang === 'en' ? tool.name : `${tool.nameBn} (${tool.name})`}</h3>
          <p>{pick(lang, tool.descBn, tool.descEn)}</p>
          <p className="price">{pick(lang, tool.priceBn, tool.priceEn)}</p>
          <p>
            <a href={tool.url} target="_blank" rel="noreferrer">{t.officialLink}</a>
            {' · '}
            <Link href={`/posts/${tool.postSlug}`}>{t.readPostLink}</Link>
            {' · '}
            <button type="button" className="btn secondary" onClick={() => remove(tool.slug)}>{t.removeFav}</button>
          </p>
        </article>
      ))}
      <p><Link href="/tools">{t.allToolsBtn}</Link></p>
    </>
  );
}
