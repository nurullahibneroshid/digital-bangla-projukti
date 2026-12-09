// Digital Bangla Projukti — Free Resources directory (/free-resources).
// Legal only: official free tiers, established open-source projects,
// public-domain libraries and official free courses. No pirate links,
// no cracks, nothing whose legality needs debate. Data lives in
// lib/free-resources.json so it can be extended later.
// Bangla-first trilingual entries: descBn, then descEn, then descBl.
'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import frData from '../../lib/free-resources.json';
import { recordRecent } from '../../lib/recent';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt } from '../../lib/i18n';

const { categories: FR_CATEGORIES, resources: FREE_RESOURCES } = frData;

function catLabel(cat, lang) {
  if (cat === 'Sob') return lang === 'en' ? 'All' : 'সব বিভাগ';
  const c = FR_CATEGORIES.find((x) => x.key === cat);
  if (!c) return cat;
  return pick(lang, c.nameBn, c.nameEn);
}

export default function FreeResourcesPage() {
  const { t } = useLang();
  return (
    <Suspense fallback={<p>{t.loadingFreeResources}</p>}>
      <FreeResourcesInner />
    </Suspense>
  );
}

function FreeResourcesInner() {
  const { lang, t } = useLang();
  const searchParams = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Sob');
  const [cost, setCost] = useState('Sob');
  const [openSlug, setOpenSlug] = useState(null);
  const [copied, setCopied] = useState(false);

  // Deep links: /free-resources?q=… , /free-resources?cat=ai
  useEffect(() => {
    const pq = searchParams.get('q');
    const pcat = searchParams.get('cat');
    if (pq) setQ(pq);
    if (pcat && (pcat === 'Sob' || FR_CATEGORIES.some((c) => c.key === pcat))) setCat(pcat);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function copyPageLink() {
    const link = typeof window !== 'undefined' ? window.location.href : '';
    const done = () => { setCopied(true); setTimeout(() => setCopied(false), 2000); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link).then(done).catch(done);
    } else {
      done();
    }
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return FREE_RESOURCES.filter((r) => {
      if (cat !== 'Sob' && r.category !== cat) return false;
      if (cost !== 'Sob' && r.cost !== cost) return false;
      if (!needle) return true;
      return `${r.name} ${r.nameBn} ${r.descBn} ${r.descEn} ${r.descBl} ${r.maker} ${r.category}`.toLowerCase().includes(needle);
    });
  }, [q, cat, cost]);

  const countByCat = useMemo(() => {
    const m = { Sob: FREE_RESOURCES.length };
    FREE_RESOURCES.forEach((r) => { m[r.category] = (m[r.category] || 0) + 1; });
    return m;
  }, []);

  return (
    <>
      <h1>{t.freeResourcesTitle}</h1>
      <p className="muted">{t.freeResourcesSub}</p>
      <p className="muted">{t.freeResourcesVerified} · {FREE_RESOURCES.length} {lang === 'en' ? 'resources' : 'টি রিসোর্স'} · {FR_CATEGORIES.length} {lang === 'en' ? 'categories' : 'টি বিভাগ'}</p>

      <div className="card">
        <h2>{t.freeResourcesLegalTitle}</h2>
        <p>{t.freeResourcesLegalNote}</p>
        <p>
          <button type="button" className="btn" onClick={copyPageLink}>
            {copied ? t.freeResourcesCopied : t.freeResourcesShare}
          </button>
        </p>
      </div>

      <form className="search-row" onSubmit={(e) => e.preventDefault()}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.freeResourcesSearchPh}
          aria-label={t.freeResourcesSearchPh}
        />
        <select value={cost} onChange={(e) => setCost(e.target.value)} aria-label={t.priceLabel}>
          <option value="Sob">{t.priceAll}</option>
          <option value="Free">{t.free}</option>
          <option value="Free tier">{lang === 'en' ? 'Free tier' : 'ফ্রি প্ল্যান'}</option>
        </select>
      </form>

      <p>
        {['Sob', ...FR_CATEGORIES.map((c) => c.key)].map((c) => (
          <button
            key={c}
            type="button"
            className={cat === c ? 'btn' : 'btn secondary'}
            style={{ margin: '0 6px 6px 0' }}
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
          >
            {catLabel(c, lang)} ({countByCat[c] || 0})
          </button>
        ))}
      </p>

      {cat !== 'Sob' && (
        <p className="muted">
          {pick(lang, FR_CATEGORIES.find((c) => c.key === cat)?.descBn, FR_CATEGORIES.find((c) => c.key === cat)?.descEn)}
        </p>
      )}

      <p className="muted">{fmt(t.freeResourcesFound, { n: list.length })}</p>

      <div className="tools-grid-list">
        {list.map((r) => {
          const open = openSlug === r.slug;
          return (
            <article key={r.slug} className="card">
              <span className="chip">{catLabel(r.category, lang)}</span>
              <span className="chip">{r.maker}</span>
              <span className={r.cost === 'Free' ? 'chip free' : 'chip paid'}>
                {r.cost === 'Free' ? t.free : (lang === 'en' ? 'Free tier' : 'ফ্রি প্ল্যান')}
              </span>
              <h3>{pick(lang, `${r.nameBn} (${r.name})`, r.name)}</h3>
              <p>{pick(lang, r.descBn, r.descEn)}</p>
              {open && (
                <>
                  <p className="muted">{lang === 'en' ? r.descBn : r.descEn}</p>
                  <p className="muted">{r.descBl}</p>
                  <p className="muted">{r.platforms.join(' · ')}</p>
                </>
              )}
              <p>
                <a href={r.url} target="_blank" rel="noreferrer" onClick={() => recordRecent({ title: pick(lang, `${r.nameBn} (${r.name})`, r.name), href: '/free-resources' })}>{t.officialLink}</a>
                {' · '}
                <button type="button" className="btn secondary" onClick={() => setOpenSlug(open ? null : r.slug)}>
                  {open ? t.freeResourcesHideDetail : t.freeResourcesDetail}
                </button>
              </p>
            </article>
          );
        })}
      </div>
      {list.length === 0 && <p>{t.freeResourcesNoResult}</p>}
    </>
  );
}
