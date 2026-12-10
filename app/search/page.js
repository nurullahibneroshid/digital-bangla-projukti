'use client';
import { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { POSTS, NEWS, TOOLS, CATEGORIES, PROMPTS } from '../../lib/data';
import frData from '../../lib/free-resources.json';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt, catName, newsCatName } from '../../lib/i18n';

function SearchResults() {
  const { lang, t } = useLang();
  const params = useSearchParams();
  const q = (params.get('q') || '').trim();
  const [input, setInput] = useState(q);

  const needle = q.toLowerCase();
  const posts = useMemo(() => {
    if (!needle) return [];
    return POSTS.filter((p) =>
      `${p.titleBn} ${p.titleEn} ${p.titleBl} ${p.angleBn} ${p.angleEn} ${p.bodyBn} ${p.bodyEn} ${p.category} ${p.source}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const news = useMemo(() => {
    if (!needle) return [];
    return NEWS.filter((n) =>
      `${n.titleBn} ${n.titleEn} ${n.titleBl} ${n.whyBn} ${n.whyEn} ${n.bodyBn} ${n.bodyEn} ${n.category} ${n.source}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const tools = useMemo(() => {
    if (!needle) return [];
    return TOOLS.filter((tool) =>
      `${tool.name} ${tool.nameBn} ${tool.descBn} ${tool.descEn} ${tool.priceBn} ${tool.priceEn} ${tool.category}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const prompts = useMemo(() => {
    if (!needle) return [];
    return PROMPTS.filter((p) =>
      `${p.titleBn} ${p.titleEn} ${p.tool} ${p.promptBn} ${p.promptEn} ${p.howBn} ${p.howEn}`.toLowerCase().includes(needle)
    );
  }, [needle]);
  const freeResources = useMemo(() => {
    if (!needle) return [];
    return frData.resources.filter((r) =>
      `${r.name} ${r.nameBn} ${r.descBn} ${r.descEn} ${r.descBl} ${r.maker} ${r.category}`.toLowerCase().includes(needle)
    );
  }, [needle]);

  const total = posts.length + news.length + tools.length + prompts.length + freeResources.length;

  return (
    <>
      <h1>{t.searchTitle}</h1>
      <p className="muted">{t.searchSub}</p>

      <form className="search-row" action="/search" method="get">
        <input
          name="q"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.searchPh}
          aria-label={t.searchLabel}
        />
        <button className="btn" type="submit">{t.searchLabel}</button>
      </form>

      {!q && (
        <>
          <h2>{t.popularCats}</h2>
          <p>
            {CATEGORIES.filter((c) => c !== 'Sob').map((c) => (
              <Link key={c} href={`/search?q=${encodeURIComponent(c)}`} className="btn secondary" style={{ margin: '0 6px 6px 0', display: 'inline-block' }}>
                {catName(c, lang)}
              </Link>
            ))}
          </p>
          <p className="muted">{t.orText} <Link href="/tools">{t.allToolsBtn}</Link> · <Link href="/posts">{t.allPostsBtn}</Link></p>
        </>
      )}

      {q && (
        <>
          <p className="muted">{fmt(t.resultsFor, { q, n: total })}</p>
          {total === 0 && <p className="card">{t.noResults}</p>}

          {posts.length > 0 && (
            <>
              <h2>{fmt(t.postsResults, { n: posts.length })}</h2>
              {posts.map((p) => (
                <article key={p.slug} className="card">
                  <span className="chip">{catName(p.category, lang)}</span>
                  {p.verified === false && (
                    <span className="badge unverified">{t.unverifiedBadge}</span>
                  )}
                  <h3><Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
                  <p>{pick(lang, p.angleBn, p.angleEn)}</p>
                </article>
              ))}
            </>
          )}

          {news.length > 0 && (
            <>
              <h2>{fmt(t.newsResults, { n: news.length })}</h2>
              {news.map((n) => (
                <article key={n.slug} className="card">
                  <span className="chip">{newsCatName(n.category, lang)}</span>
                  <span className="chip">{n.source}</span>
                  <span className="muted">{n.date}</span>
                  {n.breaking && (
                    <span className="badge breaking">{t.newsBreaking}</span>
                  )}
                  {n.verified === false && (
                    <span className="badge unverified">{t.unverifiedBadge}</span>
                  )}
                  <h3><Link href={`/news/${n.slug}`}>{pick(lang, n.titleBn, n.titleEn)}</Link></h3>
                  <p>{pick(lang, n.whyBn, n.whyEn)}</p>
                </article>
              ))}
            </>
          )}

          {tools.length > 0 && (
            <>
              <h2>{fmt(t.toolsResults, { n: tools.length })}</h2>
              {tools.map((tool) => (
                <article key={tool.slug} className="card">
                  <span className="chip">{catName(tool.category, lang)}</span>
                  <h3><Link href="/tools">{pick(lang, `${tool.nameBn} (${tool.name})`, tool.name)}</Link></h3>
                  <p>{pick(lang, tool.descBn, tool.descEn)}</p>
                  <p className="price">{pick(lang, tool.priceBn, tool.priceEn)}</p>
                </article>
              ))}
            </>
          )}

          {prompts.length > 0 && (
            <>
              <h2>{fmt(t.promptsResults, { n: prompts.length })}</h2>
              {prompts.map((p) => (
                <article key={p.slug} className="card">
                  <h3><Link href="/prompts">{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
                  <p className="muted">{p.tool}</p>
                  <p>{pick(lang, p.promptBn, p.promptEn)}</p>
                </article>
              ))}
            </>
          )}

          {freeResources.length > 0 && (
            <>
              <h2>{fmt(t.freeResourcesResults, { n: freeResources.length })}</h2>
              {freeResources.map((r) => (
                <article key={r.slug} className="card">
                  <h3><Link href="/free-resources">{pick(lang, `${r.nameBn} (${r.name})`, r.name)}</Link></h3>
                  <p>{pick(lang, r.descBn, r.descEn)}</p>
                  <p><a href={r.url} target="_blank" rel="noreferrer">{t.officialLink}</a></p>
                </article>
              ))}
            </>
          )}
        </>
      )}
    </>
  );
}

export default function SearchPage() {
  const { t } = useLang();
  return (
    <Suspense fallback={<><h1>{t.searchTitle}</h1><p className="muted">{t.searching}</p></>}>
      <SearchResults />
    </Suspense>
  );
}
