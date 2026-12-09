'use client';
import { Suspense, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { TOOLS, CATEGORIES } from '../../lib/data';
import { recordRecent } from '../../lib/recent';
import { isHidden, recordSearch } from '../../lib/settings';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt, catName } from '../../lib/i18n';

// Mood search — "what do I want to do?" maps to a category, like the
// Tahnur site's mood search. Voice search uses the browser's speech
// recognition when available and does nothing when it is not.
const MOODS = [
  { labelBn: 'ছবি বানাতে চাই', labelEn: 'I want to make photos', cat: 'Chobi' },
  { labelBn: 'ভিডিও বানাতে চাই', labelEn: 'I want to make videos', cat: 'Video' },
  { labelBn: 'লিখতে / অডিও লিখতে চাই', labelEn: 'I want to write / transcribe', cat: 'Lekha' },
  { labelBn: 'কোডিং শিখতে চাই', labelEn: 'I want to learn coding', cat: 'Coding' },
  { labelBn: 'ফ্রিতে শিখতে চাই', labelEn: 'I want to learn for free', cat: 'Shikha' },
  { labelBn: 'নিরাপদ থাকতে চাই', labelEn: 'I want to stay safe', cat: 'Nirapotta' },
];

export default function ToolsPage() {
  const { t } = useLang();
  return (
    <Suspense fallback={<p>{t.loadingTools}</p>}>
      <ToolsPageInner />
    </Suspense>
  );
}

function ToolsPageInner() {
  const { lang, t } = useLang();
  const searchParams = useSearchParams();
  const [q, setQ] = useState('');
  const [cat, setCat] = useState('Sob');
  const [price, setPrice] = useState('Sob');
  const [mood, setMood] = useState(null);
  const [favOnly, setFavOnly] = useState(false);
  const [favs, setFavs] = useState([]);
  const [listening, setListening] = useState(false);
  const [voiceNote, setVoiceNote] = useState('');
  const [photoName, setPhotoName] = useState('');
  const [photoMatches, setPhotoMatches] = useState(null);

  function submitSearch(e) {
    e.preventDefault();
    if (q.trim()) recordSearch(q.trim());
  }

  // Photo search: match tools by keywords from the image file name
  // against tool name / category / description (Bangla + English).
  function photoSearch(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    setPhotoName(file.name);
    const words = file.name
      .replace(/\.[^.]+$/, '')
      .toLowerCase()
      .split(/[^a-z0-9\u0980-\u09ff]+/)
      .filter((w) => w.length > 1);
    const matched = TOOLS.filter((tool) => {
      if (isHidden('tools', tool.slug)) return false;
      const hay = `${tool.name} ${tool.nameBn} ${tool.category} ${tool.descBn} ${tool.descEn} ${tool.maker}`.toLowerCase();
      return words.some((w) => hay.includes(w));
    });
    setPhotoMatches(matched);
  }

  // Deep links: /tools?q=… , /tools?cat=Chobi , /tools?fav=1 (drawer + favourites page).
  useEffect(() => {
    const pq = searchParams.get('q');
    const pcat = searchParams.get('cat');
    if (pq) setQ(pq);
    if (pcat && CATEGORIES.includes(pcat)) setCat(pcat);
    if (searchParams.get('fav') === '1') setFavOnly(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    try { setFavs(JSON.parse(localStorage.getItem('dbp-favs') || '[]')); } catch { /* empty */ }
  }, []);

  function toggleFav(slug) {
    const next = favs.includes(slug) ? favs.filter((s) => s !== slug) : [...favs, slug];
    setFavs(next);
    localStorage.setItem('dbp-favs', JSON.stringify(next));
  }

  function toolName(tool) {
    return pick(lang, `${tool.nameBn} (${tool.name})`, tool.name);
  }

  function voiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { setVoiceNote(t.voiceNotSupported); return; }
    const rec = new SR();
    rec.lang = lang === 'en' ? 'en-US' : 'bn-BD';
    setListening(true);
    setVoiceNote(t.voiceListening);
    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setQ(text);
      setVoiceNote(fmt(t.voiceHeard, { q: text }));
      setListening(false);
    };
    rec.onerror = () => { setVoiceNote(t.voiceFailed); setListening(false); };
    rec.onend = () => setListening(false);
    rec.start();
  }

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return TOOLS.filter((tool) => {
      if (isHidden('tools', tool.slug)) return false;
      if (favOnly && !favs.includes(tool.slug)) return false;
      if (cat !== 'Sob' && tool.category !== cat) return false;
      if (price === 'Free' && !tool.priceBn.includes('ফ্রি')) return false;
      if (price === 'Paid' && tool.priceBn.includes('ফ্রি')) return false;
      if (!needle) return true;
      return `${tool.name} ${tool.nameBn} ${tool.descBn} ${tool.descEn} ${tool.maker}`.toLowerCase().includes(needle);
    });
  }, [q, cat, price, favOnly, favs]);

  const suggestions = useMemo(() => {
    if (!list.length) return [];
    const seen = new Set(list.map((tool) => tool.slug));
    return TOOLS.filter((tool) => !isHidden('tools', tool.slug) && !seen.has(tool.slug)).slice(0, 3);
  }, [list]);

  return (
    <>
      <h1>{t.toolsTitle}</h1>
      <p className="muted">{t.toolsSub}</p>

      <h2>{t.moodTitle}</h2>
      <p>
        {MOODS.map((m) => (
          <button
            key={m.cat}
            type="button"
            className="btn secondary"
            style={{ margin: '0 6px 6px 0' }}
            onClick={() => { setCat(m.cat); setMood(m.cat); }}
          >
            {pick(lang, m.labelBn, m.labelEn)}
          </button>
        ))}
        {mood && <button type="button" className="btn" onClick={() => { setCat('Sob'); setMood(null); }}>{t.showAllTools}</button>}
      </p>

      <form className="search-row" onSubmit={submitSearch}>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder={t.toolsSearchPh}
          aria-label={t.toolsSearchPh}
        />
        <select value={cat} onChange={(e) => setCat(e.target.value)} aria-label={t.categoryLabel}>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c === 'Sob' ? t.catAll : catName(c, lang)}</option>
          ))}
        </select>
        <select value={price} onChange={(e) => setPrice(e.target.value)} aria-label={t.priceLabel}>
          <option value="Sob">{t.priceAll}</option>
          <option value="Free">{t.free}</option>
          <option value="Paid">{t.paid}</option>
        </select>
        <button className="btn secondary" type="button" onClick={voiceSearch} disabled={listening}>
          {listening ? t.listening : t.voiceSearch}
        </button>
        <button className={favOnly ? 'btn' : 'btn secondary'} type="button" onClick={() => setFavOnly((v) => !v)} aria-pressed={favOnly}>
          ♥ {favOnly ? t.showAllTools : t.favOnly}
        </button>
      </form>
      {voiceNote && <p className="muted">{voiceNote}</p>}

      <div className="card">
        <h2>{t.photoSearchTitle}</h2>
        <p className="muted">{t.photoSearchSub}</p>
        <input type="file" accept="image/*" onChange={photoSearch} aria-label={t.photoSearchTitle} />
        {photoMatches !== null && (
          <>
            {photoMatches.length === 0 ? (
              <p>{t.photoSearchNone}</p>
            ) : (
              <>
                <p className="muted">{photoName} — {photoMatches.length} {t.photoSearchMatched}</p>
                {photoMatches.map((tool) => (
                  <article key={tool.slug} className="card">
                    <h3>{toolName(tool)}</h3>
                    <p>{pick(lang, tool.descBn, tool.descEn)}</p>
                    <p><Link href={`/posts/${tool.postSlug}`}>{t.readPostLink}</Link></p>
                  </article>
                ))}
              </>
            )}
          </>
        )}
      </div>
      <p className="muted">{fmt(t.toolsFound, { n: list.length })}{favs.length > 0 ? ` ${fmt(t.favsCount, { n: favs.length })}` : ''}</p>

      <div className="tools-grid-list">
        {list.map((tool) => (
          <article key={tool.slug} className="card">
            <span className="chip">{catName(tool.category, lang)}</span>
            <span className="chip">{tool.maker}</span>
            <span className={tool.priceBn.includes('ফ্রি') && !tool.priceBn.includes('পেইড') ? 'chip free' : 'chip paid'}>
              {tool.priceBn.includes('ফ্রি') && !tool.priceBn.includes('পেইড') ? t.free : t.paid}
            </span>
            <h3>{toolName(tool)}</h3>
            <p>{pick(lang, tool.descBn, tool.descEn)}</p>
            <p className="price">{pick(lang, tool.priceBn, tool.priceEn)}</p>
            <p>
              <a href={tool.url} target="_blank" rel="noreferrer" onClick={() => recordRecent({ title: toolName(tool), href: '/tools' })}>{t.officialLink}</a>
              {' · '}
              <Link href={`/posts/${tool.postSlug}`}>{t.readPostLink}</Link>
              {' · '}
              <button type="button" className="btn secondary" onClick={() => toggleFav(tool.slug)}>
                {favs.includes(tool.slug) ? t.favAdded : t.favAdd}
              </button>
            </p>
          </article>
        ))}
      </div>
      {list.length === 0 && <p>{t.noTools}</p>}

      {suggestions.length > 0 && (
        <>
          <h2>{t.moreTitle}</h2>
          {suggestions.map((tool) => (
            <article key={tool.slug} className="card">
              <h3>{toolName(tool)}</h3>
              <p>{pick(lang, tool.descBn, tool.descEn)}</p>
              <p><Link href={`/posts/${tool.postSlug}`}>{t.readPostLink}</Link></p>
            </article>
          ))}
        </>
      )}
    </>
  );
}
