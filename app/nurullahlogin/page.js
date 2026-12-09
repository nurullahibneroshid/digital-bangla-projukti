'use client';
import { useEffect, useState } from 'react';
import { ADMIN_PASSWORD, ADMIN_STORAGE_KEY } from '../../lib/admin';
import { TOOLS, POSTS, PROMPTS, VIDEO_GUIDES, SITE } from '../../lib/data';
import { QUIZ } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { fmt, catName, pick, DARK_KEY } from '../../lib/i18n';
import { DEFAULT_THEME, THEME_KEY, THEME_PRESETS, loadTheme, saveTheme, themeToCss, cssToTheme, shadeColor } from '../../lib/theme';
import {
  DEFAULT_SETTINGS, SECTION_LIST, loadSettings, saveSettings,
  loadHidden, toggleHidden, isHidden, loadOverrides, saveOverride, clearOverride, applyOverride,
  loadModeration, setMod,
  verifyAdminPassword, setAdminPassword, hasCustomPassword, clearCustomPassword,
  startAdminSession, adminSessionValid, endAdminSession,
  recordAdminFail, resetAdminFails, lockRemainingSec, MAX_FAILS,
  loadViews, loadSearches, loadScores, loadShop,
  loadAccounts, updateVisitor, deleteVisitor,
  SETTINGS_KEY, HIDDEN_KEY, OVERRIDES_KEY, MOD_KEY, SHOP_KEY, SCORES_KEY,
  STREAK_KEY, VIEWS_KEY, SEARCHES_KEY,
} from '../../lib/settings';

// Admin control panel — cPanel-style, browser-local.
// Everything is saved in this browser's localStorage only (the Neon DB was
// never seeded, so there is no server save yet). The password is never
// shown in page text; a changed password is stored as a hash.

const SECTIONS = [
  { id: 'dashboard', group: 'dashboard', icon: '📊' },
  { id: 'content', group: 'content', icon: '📝' },
  { id: 'add', group: 'content', icon: '➕' },
  { id: 'site', group: 'site', icon: '🌐' },
  { id: 'theme', group: 'site', icon: '🎨' },
  { id: 'code', group: 'system', icon: '💻' },
  { id: 'engagement', group: 'engagement', icon: '💬' },
  { id: 'facebook', group: 'engagement', icon: '📣' },
  { id: 'game', group: 'game', icon: '🎮' },
  { id: 'users', group: 'users', icon: '👥' },
  { id: 'system', group: 'system', icon: '⚙️' },
  { id: 'security', group: 'security', icon: '🔒' },
];

const SECTION_LABELS = {
  dashboard: 'adminDashboard', content: 'adminContent', add: 'adminAddTitle',
  site: 'adminSite', engagement: 'adminEngagement', facebook: 'adminFacebook',
  theme: 'adminTheme',
  code: 'adminCode',
  game: 'adminGame', users: 'adminUsers', system: 'adminSystem', security: 'adminSecurity',
};

const SECTION_NAME_KEYS = {
  hero: 'sectionHero', stats: 'sectionStats', todaysPick: 'editorsPick',
  recent: 'recentTitle', latestPosts: 'latestPosts', toolsDir: 'toolsDirTitle',
  prompts: 'promptsLibTitle', guides: 'guidesTitle', quiz: 'quizTitle',
  bundles: 'bundlesPlansTitle', group: 'groupHomeTitle', facts: 'factsTitle',
  chat: 'chatTitle', spin: 'spinTitle', newsletter: 'newsletterTitle', feedback: 'feedbackTitle',
};

function Toggle({ checked, onChange, label }) {
  return (
    <label className="switch" aria-label={label}>
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span className="slider" />
    </label>
  );
}

function ColorRow({ label, value, onChange }) {
  return (
    <div className="color-row">
      <label>{label}</label>
      <input type="color" value={value} onChange={(e) => onChange(e.target.value)} aria-label={label} />
      <code>{value}</code>
    </div>
  );
}

function Seg({ value, options, onChange }) {
  return (
    <p className="seg-btns">
      {options.map(([v, label]) => (
        <button key={v} type="button" className={`btn small${value === v ? '' : ' secondary'}`} onClick={() => onChange(v)} aria-pressed={value === v}>{label}</button>
      ))}
    </p>
  );
}

function readList(key) {
  try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
}
function writeList(key, list) {
  try { localStorage.setItem(key, JSON.stringify(list)); } catch { /* ignore */ }
}
function displayName(item, lang) {
  return pick(lang, item.titleBn || item.nameBn || item.titleEn || item.name, item.titleEn || item.name || item.titleBn);
}

export default function AdminPage() {
  const { lang, t } = useLang();
  const [pw, setPw] = useState('');
  const [ok, setOk] = useState(false);
  const [msg, setMsg] = useState('');
  const [section, setSection] = useState('dashboard');
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Data loaded after login
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [hidden, setHidden] = useState({ tools: [], posts: [], prompts: [], guides: [] });
  const [items, setItems] = useState([]);
  const [counts, setCounts] = useState(null);
  const [lists, setLists] = useState({ feedback: [], newsletter: [], reviews: [], submissions: [], chat: [] });
  const [mod, setModState] = useState({ reviews: {}, submissions: {}, feedback: {}, chat: {}, newsletter: {} });
  const [accounts, setAccounts] = useState([]);
  const [views, setViews] = useState({});
  const [searches, setSearches] = useState([]);
  const [scores, setScores] = useState([]);
  const [customPw, setCustomPw] = useState(false);
  const [lockSec, setLockSec] = useState(0);

  // Theme / template editor
  const [theme, setThemeState] = useState(DEFAULT_THEME);
  const [themeCode, setThemeCode] = useState('');
  const [themeMsg, setThemeMsg] = useState('');
  const [themeCopied, setThemeCopied] = useState(false);

  // Site Code section — whole-site code view / copy / edit.
  // The code index is generated at build time (scripts/build-code-index.mjs)
  // into public/code-index.json + public/code/<folder>.json; the manifest is
  // fetched only when this section opens, and a folder's contents only when
  // that folder is opened. Edits are browser-local overrides only — the
  // live site runs from GitHub/Vercel, so they must be exported + pushed.
  const CODE_OVERRIDES_KEY = 'dbp-code-overrides-v1';
  const [codeIndex, setCodeIndex] = useState(null);
  const [codeIndexError, setCodeIndexError] = useState(false);
  const [codeFolderData, setCodeFolderData] = useState({});
  const [codeFolder, setCodeFolder] = useState(null);
  const [codeFile, setCodeFile] = useState(null);
  const [codeSearch, setCodeSearch] = useState('');
  const [codeEditText, setCodeEditText] = useState('');
  const [codeEditing, setCodeEditing] = useState(false);
  const [codeCopied, setCodeCopied] = useState(false);
  const [codeOverrides, setCodeOverrides] = useState({});
  const [codeMsg, setCodeMsg] = useState('');

  // Add form
  const [kind, setKind] = useState('tool');
  const [name, setName] = useState('');
  const [nameBn, setNameBn] = useState('');
  const [category, setCategory] = useState('Chobi');
  const [priceBn, setPriceBn] = useState('');
  const [url, setUrl] = useState('');
  const [descBn, setDescBn] = useState('');

  // Content tab
  const [contentKind, setContentKind] = useState('tools');
  const [editing, setEditing] = useState(null);
  const [editFields, setEditFields] = useState({});

  // Engagement tab
  const [engKind, setEngKind] = useState('newsletter');
  const [viewUser, setViewUser] = useState(null);

  // Facebook generator
  const [fbSlug, setFbSlug] = useState(POSTS[0].slug);
  const [fbCopied, setFbCopied] = useState(false);

  // Password change
  const [curPw, setCurPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [newPw2, setNewPw2] = useState('');
  const [secMsg, setSecMsg] = useState('');

  useEffect(() => {
    if (adminSessionValid()) setOk(true);
    const l = lockRemainingSec();
    if (l > 0) setLockSec(l);
  }, []);
  useEffect(() => {
    if (lockSec <= 0) return;
    const id = setTimeout(() => setLockSec((s) => s - 1), 1000);
    return () => clearTimeout(id);
  }, [lockSec]);

  function loadAll() {
    setSettings(loadSettings());
    const th = loadTheme();
    setThemeState(th);
    setThemeCode(themeToCss(th));
    setHidden(loadHidden());
    try { setItems(JSON.parse(localStorage.getItem(ADMIN_STORAGE_KEY) || '[]')); } catch { setItems([]); }
    setLists({
      feedback: readList('dbp-feedback'), newsletter: readList('dbp-newsletter'),
      reviews: readList('dbp-reviews'), submissions: readList('dbp-submissions'), chat: readList('dbp-chat'),
    });
    setModState(loadModeration());
    setAccounts(loadAccounts());
    setViews(loadViews());
    setSearches(loadSearches());
    setScores(loadScores());
    setCustomPw(hasCustomPassword());
    try { setCodeOverrides(JSON.parse(localStorage.getItem(CODE_OVERRIDES_KEY) || '{}')); } catch { setCodeOverrides({}); }
    const count = (k) => readList(k).length;
    setCounts({
      feedback: count('dbp-feedback'), newsletter: count('dbp-newsletter'),
      reviews: count('dbp-reviews'), submissions: count('dbp-submissions'), chat: count('dbp-chat'),
    });
  }
  useEffect(() => { if (ok) loadAll(); }, [ok]);
  // Deep link: /nurullahlogin?section=theme (and any other section) opens that
  // section directly, on any screen size. Read from the URL after login
  // (window.location, not useSearchParams, so no Suspense boundary is needed).
  useEffect(() => {
    if (!ok) return;
    try {
      const s = new URLSearchParams(window.location.search).get('section');
      if (s && SECTIONS.some((x) => x.id === s)) setSection(s);
    } catch { /* ignore */ }
  }, [ok]);

  // Site Code: fetch the build-time manifest only when the section opens.
  useEffect(() => {
    if (section !== 'code' || codeIndex || codeIndexError) return;
    fetch('/code-index.json')
      .then((r) => { if (!r.ok) throw new Error('no index'); return r.json(); })
      .then((j) => setCodeIndex(j))
      .catch(() => setCodeIndexError(true));
  }, [section, codeIndex, codeIndexError]);

  // ---- Site Code helpers ----
  function codeFolderOf(p) { return p.includes('/') ? p.split('/')[0] : 'root'; }
  async function loadCodeFolder(folder) {
    setCodeFolder(folder);
    if (codeFolderData[folder]) return;
    try {
      const r = await fetch(`/code/${folder}.json`);
      if (!r.ok) throw new Error('no folder');
      const j = await r.json();
      setCodeFolderData((d) => ({ ...d, [folder]: j }));
    } catch { setCodeMsg(t.codeLoadError); }
  }
  function codeFileContent(p) {
    if (codeOverrides[p] !== undefined) return codeOverrides[p];
    const data = codeFolderData[codeFolderOf(p)];
    const f = data && data.files.find((x) => x.path === p);
    return f ? f.content : null;
  }
  async function selectCodeFile(meta) {
    await loadCodeFolder(codeFolderOf(meta.path));
    setCodeFile(meta); setCodeEditing(false); setCodeCopied(false); setCodeMsg('');
  }
  function startCodeEdit() {
    if (!codeFile) return;
    setCodeEditText(codeFileContent(codeFile.path) || '');
    setCodeEditing(true);
  }
  function saveCodeEdit() {
    if (!codeFile) return;
    const next = { ...codeOverrides, [codeFile.path]: codeEditText };
    setCodeOverrides(next);
    try { localStorage.setItem(CODE_OVERRIDES_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setCodeEditing(false);
    setCodeMsg(t.codeSaved);
  }
  function resetCodeFile() {
    if (!codeFile) return;
    const next = { ...codeOverrides };
    delete next[codeFile.path];
    setCodeOverrides(next);
    try { localStorage.setItem(CODE_OVERRIDES_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setCodeEditing(false);
    setCodeMsg(t.codeResetDone);
  }
  function copyCodeText() {
    if (!codeFile) return;
    const text = codeEditing ? codeEditText : (codeFileContent(codeFile.path) || '');
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => setCodeCopied(true)).catch(() => setCodeCopied(false));
    setCodeCopied(true);
  }
  function downloadCodeFile() {
    if (!codeFile) return;
    const blob = new Blob([codeFileContent(codeFile.path) || ''], { type: 'text/plain' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = codeFile.path.split('/').pop();
    a.click();
  }
  function downloadAllCodeEdits() {
    downloadJson('digital-bangla-projukti-code-edits.json', {
      exportedAt: new Date().toISOString(),
      note: 'Apply each file to the same path in the GitHub repo, then push — the next Vercel deploy goes live.',
      edits: Object.entries(codeOverrides).map(([path, content]) => ({ path, content })),
    });
  }

  async function login(e) {
    e.preventDefault();
    const remaining = lockRemainingSec();
    if (remaining > 0) { setLockSec(remaining); setMsg(fmt(t.adminLocked, { n: remaining })); return; }
    const good = await verifyAdminPassword(pw, ADMIN_PASSWORD);
    if (good) {
      resetAdminFails();
      startAdminSession();
      setOk(true); setPw(''); setMsg('');
    } else {
      const l = recordAdminFail();
      const left = MAX_FAILS - (l.fails || 0);
      if (l.lockedUntil > Date.now()) { setLockSec(lockRemainingSec()); setMsg(fmt(t.adminLocked, { n: lockRemainingSec() })); }
      else setMsg(fmt(t.adminFailsLeft, { n: left }));
    }
  }
  function logout() {
    endAdminSession();
    setOk(false); setPw(''); setMsg(t.adminLoggedOut);
  }

  function saveAdditions(list) {
    setItems(list);
    writeList(ADMIN_STORAGE_KEY, list);
  }
  function add(e) {
    e.preventDefault();
    if (!name.trim() || !url.trim()) { setMsg(t.nameUrlRequired); return; }
    const item = {
      kind, name: name.trim(), nameBn: nameBn.trim(), category,
      priceBn: priceBn.trim(), url: url.trim(), descBn: descBn.trim(),
      added: new Date().toISOString().slice(0, 10),
    };
    saveAdditions([item, ...items]);
    setMsg(t.addedMsg);
    setName(''); setNameBn(''); setPriceBn(''); setUrl(''); setDescBn('');
  }
  function downloadJson(filename, data) {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = filename;
    a.click();
  }
  function exportAll() {
    const safeAccounts = loadAccounts().map(({ pwHash, ...rest }) => rest);
    downloadJson('digital-bangla-projukti-full-export.json', {
      exportedAt: new Date().toISOString(), site: SITE.url,
      settings: loadSettings(), theme: loadTheme(), hidden: loadHidden(), overrides: loadOverrides(),
      additions: items, moderation: loadModeration(),
      accounts: safeAccounts, views: loadViews(), searches: loadSearches(),
      scores: loadScores(), shop: loadShop(),
      lists: {
        feedback: readList('dbp-feedback'), newsletter: readList('dbp-newsletter'),
        reviews: readList('dbp-reviews'), submissions: readList('dbp-submissions'), chat: readList('dbp-chat'),
      },
    });
    setMsg(t.adminSaved);
  }
  function resetToSeed() {
    if (!window.confirm(t.adminConfirmReset)) return;
    [SETTINGS_KEY, THEME_KEY, HIDDEN_KEY, OVERRIDES_KEY, MOD_KEY, SHOP_KEY, SCORES_KEY, STREAK_KEY, VIEWS_KEY, SEARCHES_KEY, ADMIN_STORAGE_KEY].forEach((k) => { try { localStorage.removeItem(k); } catch { /* ignore */ } });
    clearCustomPassword();
    loadAll();
    setMsg(t.adminResetDone);
  }
  function clearAllData() {
    if (!window.confirm(t.adminConfirmReset)) return;
    try {
      Object.keys(localStorage).filter((k) => k.startsWith('dbp-')).forEach((k) => localStorage.removeItem(k));
      Object.keys(sessionStorage).filter((k) => k.startsWith('dbp-')).forEach((k) => sessionStorage.removeItem(k));
    } catch { /* ignore */ }
    window.location.reload();
  }

  function updateSettings(patch) {
    const next = { ...settings, ...patch };
    setSettings(next);
    saveSettings(next);
  }
  function updateSection(key, value) {
    updateSettings({ sections: { ...settings.sections, [key]: value } });
  }

  // ---- Theme / template editor ----
  // Visual controls apply live AND persist at once (the whole site updates
  // immediately through the ThemeApplier). The Save button just confirms.
  function applyTheme(next) {
    setThemeState(next);
    saveTheme(next);
    setThemeCode(themeToCss(next));
  }
  function updateTheme(patch) {
    const next = { ...theme, ...patch };
    if (patch.preset) {
      Object.assign(next, THEME_PRESETS[patch.preset]);
      // The Dark preset is a dark colour scheme — turn dark mode on so it
      // is actually visible.
      if (patch.preset === 'dark') {
        try { localStorage.setItem(DARK_KEY, '1'); document.documentElement.classList.add('dark'); } catch { /* ignore */ }
      }
    } else if ('primary' in patch || 'accent' in patch || 'headerBg' in patch || 'buttonBg' in patch || 'pageBg' in patch || 'text' in patch) {
      next.preset = 'custom';
      if (patch.pageBg) next.darkBg = shadeColor(patch.pageBg, 0.14);
    }
    setThemeMsg('');
    setThemeCopied(false);
    applyTheme(next);
  }
  function moveSection(key, dir) {
    const order = [...theme.sectionOrder];
    const i = order.indexOf(key);
    const j = i + dir;
    if (i < 0 || j < 0 || j >= order.length) return;
    [order[i], order[j]] = [order[j], order[i]];
    updateTheme({ sectionOrder: order });
  }
  function resetTheme() {
    if (!window.confirm(t.themeResetConfirm)) return;
    applyTheme({ ...DEFAULT_THEME, sectionOrder: [...DEFAULT_THEME.sectionOrder] });
    setThemeMsg(t.themeResetDone);
  }
  // Code editor: only known --theme-* lines with valid values are applied.
  // Invalid lines are rejected and the last good theme stays — a bad edit
  // can never break the site.
  function saveThemeCode() {
    const res = cssToTheme(themeCode, theme);
    if (!res.theme) { setThemeMsg(t.themeCodeError); return; }
    applyTheme(res.theme);
    setThemeMsg(res.rejected.length ? fmt(t.themeCodePartial, { n: res.rejected.length }) : t.themeCodeSaved);
  }
  function copyThemeCode() {
    if (navigator.clipboard) navigator.clipboard.writeText(themeCode).then(() => setThemeCopied(true)).catch(() => setThemeCopied(false));
    setThemeCopied(true);
  }

  async function changePassword(e) {
    e.preventDefault();
    const good = await verifyAdminPassword(curPw, ADMIN_PASSWORD);
    if (!good) { setSecMsg(t.adminPwWrong); return; }
    if (newPw.length < 6) { setSecMsg(t.adminPwShort); return; }
    if (newPw !== newPw2) { setSecMsg(t.adminPwMismatch); return; }
    await setAdminPassword(newPw);
    setCurPw(''); setNewPw(''); setNewPw2('');
    setCustomPw(true);
    setSecMsg(t.adminPwChanged);
  }

  function fbCaption() {
    const p = POSTS.find((x) => x.slug === fbSlug) || POSTS[0];
    const tags = `#DigitalBanglaProjukti #${p.slug.replace(/-/g, '')} #ProjuktiBangla`;
    return [
      p.titleBn, '', p.bodyBn, '', p.priceBn, '',
      p.titleEn, '', p.bodyEn, '', p.priceEn, '',
      p.titleBl, '', p.bodyBl, '', '',
      `${t.officialLink}: ${p.url}`, '', tags,
    ].join('\n');
  }
  function copyCaption() {
    const text = fbCaption();
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(() => setFbCopied(true)).catch(() => setFbCopied(false));
    setFbCopied(true);
  }

  if (!ok) {
    return (
      <>
        <h1>{t.adminTitle}</h1>
        <p className="muted">{t.adminSub}</p>
        <p className="muted">{t.adminPwNote}</p>
        <form onSubmit={login}>
          <label htmlFor="pw">{t.passwordLabel}</label>
          <input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="current-password" />
          <button className="btn" type="submit" disabled={lockSec > 0}>{t.enterBtn}</button>
        </form>
        {lockSec > 0 && <p>{fmt(t.adminLocked, { n: lockSec })}</p>}
        {msg && <p>{msg}</p>}
      </>
    );
  }

  const seedLists = {
    tools: TOOLS.map((x) => ({ ...applyOverride('tools', x), _seed: true })),
    posts: POSTS.map((x) => ({ ...applyOverride('posts', x), _seed: true })),
    prompts: PROMPTS.map((x) => ({ ...applyOverride('prompts', x), _seed: true })),
    guides: VIDEO_GUIDES.map((x) => ({ ...applyOverride('guides', x), _seed: true })),
  };
  const contentItems = seedLists[contentKind] || [];
  const hiddenCount = (hidden[contentKind] || []).length;
  const totalViews = Object.values(views).reduce((a, b) => a + (b || 0), 0);
  const topPages = Object.entries(views).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const sectionLabel = (id) => t[SECTION_LABELS[id]] || id;

  function openSection(id) {
    setSection(id); setDrawerOpen(false); setMsg('');
    // Keep the URL in sync so every section is directly linkable/shareable.
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('section', id);
      window.history.replaceState(null, '', u.toString());
    } catch { /* ignore */ }
  }

  return (
    <>
      <div className="admin-topbar">
        <button type="button" className="hamburger" onClick={() => setDrawerOpen(true)} aria-label={t.adminMenuOpen}>☰</button>
        <h1>{sectionLabel(section)}</h1>
        <button type="button" className="btn" onClick={logout}>{t.adminLogout}</button>
      </div>
      {/* Admin section tabs — visible on ALL screen sizes. The hamburger
          drawer is mobile-only (hidden by CSS on desktop), so without this
          bar the sections were unreachable on desktop. */}
      <nav className="admin-tabs" aria-label={t.adminTitle}>
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" className={`admin-tab${section === s.id ? ' active' : ''}`} onClick={() => openSection(s.id)} aria-current={section === s.id ? 'page' : undefined}>
            <span className="nav-ico">{s.icon}</span>{sectionLabel(s.id)}
          </button>
        ))}
      </nav>
      <p className="muted">{t.adminSessionNote} · {t.adminLocalNote}</p>
      {msg && <p>{msg}</p>}

      {drawerOpen && (
        <>
          <div className="nav-drawer-overlay" onClick={() => setDrawerOpen(false)} />
          <div className="nav-drawer" role="dialog" aria-label={t.adminTitle}>
            <div className="admin-drawer-head">
              <span>{t.adminTitle} — {SITE.nameBn}</span>
              <button type="button" className="nav-drawer-close" onClick={() => setDrawerOpen(false)} aria-label={t.adminMenuClose}>✕</button>
            </div>
            <div className="nav-drawer-body">
              {['dashboard', 'content', 'site', 'engagement', 'game', 'users', 'system', 'security'].map((g) => (
                <div key={g} className="nav-drawer-group">
                  <h3>{t[`admin${g[0].toUpperCase()}${g.slice(1)}`] || g}</h3>
                  {SECTIONS.filter((s) => s.group === g).map((s) => (
                    <button key={s.id} type="button" className={`nav-drawer-item${section === s.id ? ' active' : ''}`} onClick={() => openSection(s.id)}>
                      <span className="nav-ico">{s.icon}</span>
                      <span className="nav-label">{sectionLabel(s.id)}</span>
                      <span className="nav-chev">›</span>
                    </button>
                  ))}
                </div>
              ))}
            </div>
            <div className="nav-drawer-foot">
              <button type="button" className="btn secondary" onClick={logout}>{t.adminLogout}</button>
            </div>
          </div>
        </>
      )}

      {section === 'dashboard' && (
        <div className="admin-section">
          <div className="admin-grid">
            <div className="stat"><b>{TOOLS.length - (hidden.tools || []).length}/{TOOLS.length}</b><span>{t.tools}</span></div>
            <div className="stat"><b>{POSTS.length - (hidden.posts || []).length}/{POSTS.length}</b><span>{t.posts}</span></div>
            <div className="stat"><b>{PROMPTS.length}</b><span>{t.prompts}</span></div>
            <div className="stat"><b>{VIDEO_GUIDES.length}</b><span>{t.videoGuides}</span></div>
            <div className="stat"><b>{QUIZ.length}</b><span>{t.quiz}</span></div>
            <div className="stat"><b>{accounts.length}</b><span>{t.adminUsers}</span></div>
            <div className="stat"><b>{totalViews}</b><span>{t.adminViews}</span></div>
            <div className="stat"><b>{counts ? counts.newsletter : 0}</b><span>{t.newsletterCount}</span></div>
            <div className="stat"><b>{counts ? counts.feedback : 0}</b><span>{t.feedbackCount}</span></div>
            <div className="stat"><b>{counts ? counts.reviews : 0}</b><span>{t.reviewsCount}</span></div>
            <div className="stat"><b>{counts ? counts.submissions : 0}</b><span>{t.submissionsCount}</span></div>
            <div className="stat"><b>{counts ? counts.chat : 0}</b><span>{t.chatCount}</span></div>
          </div>
          <h2>{t.adminTopPages}</h2>
          {topPages.length === 0 ? <p className="muted">{t.adminNoData}</p> : topPages.map(([p, n]) => (
            <div key={p} className="admin-row"><div className="row-text"><strong>{p}</strong></div><span className="badge">{n} {t.adminViews}</span></div>
          ))}
          <h2>{t.adminTopSearches}</h2>
          {searches.length === 0 ? <p className="muted">{t.adminNoData}</p> : searches.slice(0, 5).map((s, i) => (
            <div key={i} className="admin-row"><div className="row-text">{s.term}<small>{s.date}</small></div></div>
          ))}
        </div>
      )}

      {section === 'content' && (
        <div className="admin-section">
          <p className="muted">{t.adminContentNote}</p>
          <p>
            {['tools', 'posts', 'prompts', 'guides'].map((k) => (
              <button key={k} type="button" className={`btn${contentKind === k ? '' : ' secondary'}`} onClick={() => { setContentKind(k); setEditing(null); }}>
                {k === 'tools' ? t.adminToolsList : k === 'posts' ? t.adminPostsList : k === 'prompts' ? t.adminPromptsList : t.adminGuidesList}
              </button>
            ))}
          </p>
          <p className="muted">{fmt(t.addedTitle, { n: contentItems.length })} · {hiddenCount} {t.adminHidden}</p>
          {contentItems.map((it) => {
            const isHid = isHidden(contentKind, it.slug);
            return (
              <div key={it.slug} className="admin-row">
                <div className="row-text">
                  <strong>{displayName(it, lang)}</strong>
                  {isHid && <span className="badge off">{t.adminHidden}</span>}
                  <small>{it.category || ''}{it.priceBn ? ` — ${pick(lang, it.priceBn, it.priceEn || it.priceBn)}` : ''}</small>
                </div>
                <div className="row-actions">
                  <button type="button" className="btn small secondary" onClick={() => { setHidden(toggleHidden(contentKind, it.slug)); }}>
                    {isHid ? t.adminShow : t.adminHide}
                  </button>
                  {(contentKind === 'tools' || contentKind === 'posts') && (
                    <button type="button" className="btn small secondary" onClick={() => {
                      setEditing(it.slug);
                      setEditFields({ name: it.name || '', nameBn: it.nameBn || '', priceBn: it.priceBn || '', priceEn: it.priceEn || '', descBn: it.descBn || '', descEn: it.descEn || '' });
                    }}>{t.adminEdit}</button>
                  )}
                </div>
                {editing === it.slug && (
                  <div style={{ flexBasis: '100%' }}>
                    <label>{t.nameEnLabel}</label>
                    <input value={editFields.name} onChange={(e) => setEditFields({ ...editFields, name: e.target.value })} />
                    <label>{t.nameBnLabel}</label>
                    <input value={editFields.nameBn} onChange={(e) => setEditFields({ ...editFields, nameBn: e.target.value })} />
                    <label>{t.priceBnLabel}</label>
                    <input value={editFields.priceBn} onChange={(e) => setEditFields({ ...editFields, priceBn: e.target.value })} />
                    <label>Price (English)</label>
                    <input value={editFields.priceEn} onChange={(e) => setEditFields({ ...editFields, priceEn: e.target.value })} />
                    <label>{t.descBnLabel}</label>
                    <textarea rows={2} value={editFields.descBn} onChange={(e) => setEditFields({ ...editFields, descBn: e.target.value })} />
                    <p>
                      <button type="button" className="btn small" onClick={() => { saveOverride(contentKind, it.slug, editFields); setEditing(null); loadAll(); }}>{t.adminSave}</button>
                      {' '}
                      <button type="button" className="btn small secondary" onClick={() => { clearOverride(contentKind, it.slug); setEditing(null); loadAll(); }}>{t.adminCancel}</button>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
          <h2>{t.adminAdditions}</h2>
          {items.length === 0 && <p className="muted">{t.adminNoData}</p>}
          {items.map((it, i) => (
            <div key={i} className="admin-row">
              <div className="row-text"><strong>{it.nameBn || it.name}</strong><small>{it.kind} — {it.category} — {it.priceBn}</small></div>
              <div className="row-actions">
                <button type="button" className="btn small danger secondary" onClick={() => saveAdditions(items.filter((_, j) => j !== i))}>{t.adminDelete}</button>
              </div>
            </div>
          ))}
          {items.length > 0 && <p><button className="btn secondary" type="button" onClick={() => downloadJson('digital-bangla-projukti-admin-additions.json', items)}>{t.downloadJson}</button></p>}
          <p className="muted">{t.adminExportNote}</p>
        </div>
      )}

      {section === 'add' && (
        <div className="admin-section">
          <h2>{t.adminAddTitle}</h2>
          <p className="muted">{t.adminVerifyText}</p>
          <form onSubmit={add}>
            <label htmlFor="kind">{t.typeLabel}</label>
            <select id="kind" value={kind} onChange={(e) => setKind(e.target.value)}>
              <option value="tool">{t.toolOpt}</option>
              <option value="post">{t.postOpt}</option>
            </select>
            <label htmlFor="name">{t.nameEnLabel}</label>
            <input id="name" value={name} onChange={(e) => setName(e.target.value)} />
            <label htmlFor="nameBn">{t.nameBnLabel}</label>
            <input id="nameBn" value={nameBn} onChange={(e) => setNameBn(e.target.value)} />
            <label htmlFor="category">{t.categoryLabel}</label>
            <select id="category" value={category} onChange={(e) => setCategory(e.target.value)}>
              {['Chobi', 'Video', 'Lekha', 'Coding', 'Shikha', 'Prompt', 'Khobor', 'Nirapotta'].map((c) => (
                <option key={c} value={c}>{catName(c, lang)}</option>
              ))}
            </select>
            <label htmlFor="priceBn">{t.priceBnLabel}</label>
            <input id="priceBn" value={priceBn} onChange={(e) => setPriceBn(e.target.value)} placeholder={t.pricePh} />
            <label htmlFor="url">{t.officialLink}</label>
            <input id="url" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://…" />
            <label htmlFor="descBn">{t.descBnLabel}</label>
            <textarea id="descBn" rows={3} value={descBn} onChange={(e) => setDescBn(e.target.value)} />
            <button className="btn" type="submit">{t.addBtn}</button>
          </form>
          {msg && <p>{msg}</p>}
        </div>
      )}

      {section === 'site' && (
        <div className="admin-section">
          <div className="admin-row">
            <div className="row-text"><strong>{t.adminMaintenance}</strong><small>{settings.maintenance ? t.adminMaintenanceOn : ''}</small></div>
            <Toggle checked={settings.maintenance} onChange={(v) => updateSettings({ maintenance: v })} label={t.adminMaintenance} />
          </div>
          <h2>{t.adminSectionsTitle}</h2>
          {SECTION_LIST.map((key) => (
            <div key={key} className="admin-row">
              <div className="row-text"><strong>{t[SECTION_NAME_KEYS[key]] || key}</strong></div>
              <Toggle checked={settings.sections[key] !== false} onChange={(v) => updateSection(key, v)} label={key} />
            </div>
          ))}
          <h2>{t.adminDefaultLang}</h2>
          <select value={settings.defaultLang} onChange={(e) => updateSettings({ defaultLang: e.target.value })}>
            <option value="bn">বাংলা</option>
            <option value="en">English</option>
          </select>
          <div className="admin-row">
            <div className="row-text"><strong>{t.adminDefaultDark}</strong></div>
            <Toggle checked={settings.defaultDark} onChange={(v) => updateSettings({ defaultDark: v })} label={t.adminDefaultDark} />
          </div>
          <label>{t.adminTaglineBn}</label>
          <input value={settings.taglineBn} onChange={(e) => updateSettings({ taglineBn: e.target.value })} placeholder={t.tagline} />
          <label>{t.adminTaglineEn}</label>
          <input value={settings.taglineEn} onChange={(e) => updateSettings({ taglineEn: e.target.value })} placeholder="Learn technology in easy Bangla…" />
          <label>{t.adminFbUrl}</label>
          <input value={settings.facebookUrl} onChange={(e) => updateSettings({ facebookUrl: e.target.value })} />
          <label>{t.adminFooterBn}</label>
          <input value={settings.footerNoteBn} onChange={(e) => updateSettings({ footerNoteBn: e.target.value })} placeholder={t.footerNote} />
          <label>{t.adminFooterEn}</label>
          <input value={settings.footerNoteEn} onChange={(e) => updateSettings({ footerNoteEn: e.target.value })} placeholder={t.footerNote} />
          <p><button type="button" className="btn" onClick={() => setMsg(t.adminSaved)}>{t.adminSave}</button> {msg && <span>{msg}</span>}</p>
        </div>
      )}

      {section === 'theme' && (
        <div className="admin-section">
          <p className="muted">{t.themeSub}</p>
          <p className="muted">{t.themeLocalNote}</p>

          <h2>{t.themePresets}</h2>
          <div className="theme-presets">
            {Object.keys(THEME_PRESETS).map((id) => {
              const p = THEME_PRESETS[id];
              return (
                <button key={id} type="button" className={`theme-preset${theme.preset === id ? ' active' : ''}`} onClick={() => updateTheme({ preset: id })} aria-pressed={theme.preset === id}>
                  <span className="theme-swatches">
                    <span style={{ background: p.primary }} />
                    <span style={{ background: p.accent }} />
                    <span style={{ background: p.headerBg }} />
                    <span style={{ background: p.pageBg, border: '1px solid #ccc' }} />
                  </span>
                  {t[`themePreset${id[0].toUpperCase()}${id.slice(1)}`]}
                </button>
              );
            })}
            {theme.preset === 'custom' && <span className="badge">{t.themePresetCustom}</span>}
          </div>

          <h2>{t.themeColors}</h2>
          <ColorRow label={t.themePrimary} value={theme.primary} onChange={(v) => updateTheme({ primary: v })} />
          <ColorRow label={t.themeAccent} value={theme.accent} onChange={(v) => updateTheme({ accent: v })} />
          <ColorRow label={t.themeHeaderBg} value={theme.headerBg} onChange={(v) => updateTheme({ headerBg: v })} />
          <ColorRow label={t.themeButtonColor} value={theme.buttonBg} onChange={(v) => updateTheme({ buttonBg: v })} />
          <ColorRow label={t.themePageBg} value={theme.pageBg} onChange={(v) => updateTheme({ pageBg: v })} />
          <ColorRow label={t.themeTextColor} value={theme.text} onChange={(v) => updateTheme({ text: v })} />

          <h2>{t.themeFonts}</h2>
          <label>{t.themeFontFamily}</label>
          <Seg value={theme.fontFamily} options={[['default', t.themeFontDefault], ['bangla', t.themeFontBangla], ['system', t.themeFontSystem], ['serif', t.themeFontSerif]]} onChange={(v) => updateTheme({ fontFamily: v })} />
          <label>{t.themeFontSize}</label>
          <Seg value={theme.fontSize} options={[['small', t.themeFontSmall], ['medium', t.themeFontMedium], ['large', t.themeFontLarge]]} onChange={(v) => updateTheme({ fontSize: v })} />

          <h2>{t.themeLayout}</h2>
          <label>{t.themeHeroStyle}</label>
          <Seg value={theme.heroStyle} options={[['gradient', t.themeHeroGradient], ['solid', t.themeHeroSolid], ['minimal', t.themeHeroMinimal]]} onChange={(v) => updateTheme({ heroStyle: v })} />
          <label>{t.themeCardStyle}</label>
          <Seg value={theme.cardStyle} options={[['rounded', t.themeCardRounded], ['flat', t.themeCardFlat], ['bordered', t.themeCardBordered]]} onChange={(v) => updateTheme({ cardStyle: v })} />
          <label>{t.themeToolsLayout}</label>
          <Seg value={theme.toolsLayout} options={[['list', t.themeToolsList], ['grid', t.themeToolsGrid]]} onChange={(v) => updateTheme({ toolsLayout: v })} />
          <label>{t.themeHeaderStyle}</label>
          <Seg value={theme.headerStyle} options={[['gradient', t.themeHeaderGradient], ['solid', t.themeHeaderSolid], ['compact', t.themeHeaderCompact]]} onChange={(v) => updateTheme({ headerStyle: v })} />
          <label>{t.themeFooterStyle}</label>
          <Seg value={theme.footerStyle} options={[['centered', t.themeFooterCentered], ['dark', t.themeFooterDark], ['minimal', t.themeFooterMinimal]]} onChange={(v) => updateTheme({ footerStyle: v })} />

          <h2>{t.themeOrder}</h2>
          <p className="muted">{t.themeOrderSub}</p>
          {theme.sectionOrder.map((key, i) => (
            <div key={key} className="admin-row">
              <div className="row-text"><strong>{t[SECTION_NAME_KEYS[key]] || key}</strong></div>
              <div className="row-actions">
                <button type="button" className="btn small secondary" disabled={i === 0} onClick={() => moveSection(key, -1)}>↑ {t.themeMoveUp}</button>
                <button type="button" className="btn small secondary" disabled={i === theme.sectionOrder.length - 1} onClick={() => moveSection(key, 1)}>↓ {t.themeMoveDown}</button>
              </div>
            </div>
          ))}

          <h2>{t.themeUiUx}</h2>
          <label>{t.themeCardRadius}: {theme.cardRadius}px</label>
          <input type="range" min="0" max="24" value={theme.cardRadius} onChange={(e) => updateTheme({ cardRadius: Number(e.target.value) })} aria-label={t.themeCardRadius} />
          <label>{t.themeButtonStyle}</label>
          <Seg value={theme.buttonStyle} options={[['pill', t.themeBtnPill], ['rounded', t.themeBtnRounded], ['square', t.themeBtnSquare]]} onChange={(v) => updateTheme({ buttonStyle: v })} />
          <div className="admin-row">
            <div className="row-text"><strong>{t.themeShadows}</strong></div>
            <Toggle checked={theme.shadows} onChange={(v) => updateTheme({ shadows: v })} label={t.themeShadows} />
          </div>
          <div className="admin-row">
            <div className="row-text"><strong>{t.adminDefaultDark}</strong></div>
            <Toggle checked={settings.defaultDark} onChange={(v) => updateSettings({ defaultDark: v })} label={t.adminDefaultDark} />
          </div>
          <label>{t.adminDefaultLang}</label>
          <select value={settings.defaultLang} onChange={(e) => updateSettings({ defaultLang: e.target.value })}>
            <option value="bn">বাংলা</option>
            <option value="en">English</option>
          </select>

          <h2>{t.themePreview}</h2>
          <p className="muted">{t.themePreviewSub}</p>
          <div className="theme-preview">
            <div className="theme-preview-head">{lang === 'en' ? SITE.name : SITE.nameBn}</div>
            <div className="theme-preview-body">
              <section className="hero" style={{ marginTop: 0 }}>
                <h3>{t.taglineShort}</h3>
                <p>{t.heroSub}</p>
                <span className="btn">{t.viewToolsBtn}</span>
              </section>
              <article className="card">
                <span className="chip">{t.tools}</span>
                <h3>{t.toolsDirTitle}</h3>
                <p>{t.toolsDirSub}</p>
              </article>
            </div>
          </div>

          <p>
            <button type="button" className="btn" onClick={() => { saveTheme(theme); setThemeMsg(t.themeSaved); }}>{t.themeSave}</button>
            {' '}
            <button type="button" className="btn secondary" onClick={resetTheme}>{t.themeReset}</button>
          </p>
          {themeMsg && <p>{themeMsg}</p>}

          <h2>{t.themeCodeTitle}</h2>
          <p className="muted">{t.themeCodeSub}</p>
          <p className="muted">{t.themeCodeNote}</p>
          <textarea className="theme-code" rows={22} value={themeCode} onChange={(e) => setThemeCode(e.target.value)} spellCheck={false} aria-label={t.themeCodeTitle} />
          <p>
            <button type="button" className="btn" onClick={copyThemeCode}>{t.themeCopyCode}</button>
            {' '}
            <button type="button" className="btn" onClick={saveThemeCode}>{t.themeSaveCode}</button>
            {' '}
            <button type="button" className="btn secondary" onClick={resetTheme}>{t.themeReset}</button>
            {themeCopied && <span> {t.themeCopied}</span>}
          </p>
        </div>
      )}

      {section === 'code' && (
        <div className="admin-section">
          <p className="muted">{t.codeSub}</p>
          <p className="muted"><strong>{t.codeHonest}</strong></p>
          <p className="muted">{t.codeHiddenNote}</p>
          {codeIndexError && <p>{t.codeLoadError}</p>}
          {!codeIndex && !codeIndexError && <p className="muted">{t.codeLoading}</p>}
          {codeIndex && (
            <>
              <p className="muted">{fmt(t.codeFiles, { n: codeIndex.totalFiles })} · {(codeIndex.totalBytes / 1024).toFixed(0)} KB</p>
              <input type="search" value={codeSearch} onChange={(e) => setCodeSearch(e.target.value)} placeholder={t.codeSearch} aria-label={t.codeSearch} />
              <div className="code-layout">
                <div className="code-tree">
                  {(codeSearch.trim()
                    ? [{ folder: '—', files: codeIndex.files.filter((f) => f.path.toLowerCase().includes(codeSearch.trim().toLowerCase())) }]
                    : ['app', 'components', 'lib', 'public', 'root', 'scripts'].map((folder) => ({ folder, files: codeIndex.files.filter((f) => f.folder === folder) })).filter((g) => g.files.length > 0)
                  ).map((g) => (
                    <div key={g.folder}>
                      <button type="button" className="code-folder" onClick={() => { if (g.folder !== '—') loadCodeFolder(g.folder); }}>{g.folder === '—' ? '🔎' : `📁 ${g.folder}`} ({g.files.length})</button>
                      {(codeFolder === g.folder || codeSearch.trim()) && g.files.map((f) => (
                        <button key={f.path} type="button" className={`code-file${codeFile && codeFile.path === f.path ? ' active' : ''}`} onClick={() => selectCodeFile(f)}>
                          <span>{f.path}</span>
                          <small>{(f.size / 1024).toFixed(1)} KB · {f.lines} {lang === 'en' ? 'lines' : 'লাইন'}</small>
                          {codeOverrides[f.path] !== undefined && <span className="badge on">{t.codeEdited}</span>}
                        </button>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="code-view">
                  {!codeFile && <p className="muted">{t.codeNoFile}</p>}
                  {codeFile && codeFile.binary && <p className="muted">{codeFile.path} — {t.codeBinary}</p>}
                  {codeFile && !codeFile.binary && (
                    <>
                      <div className="code-view-head">
                        <strong>{codeFile.path}</strong>
                        {codeOverrides[codeFile.path] !== undefined && <span className="badge on">{t.codeEdited}</span>}
                      </div>
                      <p>
                        <button type="button" className="btn small" onClick={copyCodeText}>{t.codeCopy}</button>
                        {' '}
                        {codeEditing ? (
                          <button type="button" className="btn small" onClick={saveCodeEdit}>{t.codeSave}</button>
                        ) : (
                          <button type="button" className="btn small" onClick={startCodeEdit}>{t.codeEdit}</button>
                        )}
                        {' '}
                        <button type="button" className="btn small secondary" onClick={downloadCodeFile}>{t.codeDownloadFile}</button>
                        {' '}
                        {codeOverrides[codeFile.path] !== undefined && (
                          <button type="button" className="btn small secondary" onClick={resetCodeFile}>{t.codeReset}</button>
                        )}
                        {codeCopied && <span> {t.codeCopied}</span>}
                      </p>
                      {codeEditing ? (
                        <textarea className="code-editor" rows={24} value={codeEditText} onChange={(e) => setCodeEditText(e.target.value)} spellCheck={false} aria-label={codeFile.path} />
                      ) : codeFileContent(codeFile.path) === null ? (
                        <p className="muted">{t.codeLoading}</p>
                      ) : (
                        <div className="code-lines" aria-label={codeFile.path}>
                          {codeFileContent(codeFile.path).split('\n').map((line, i) => (
                            <div key={i} className="code-line"><span className="code-ln">{i + 1}</span><span className="code-tx">{line || ' '}</span></div>
                          ))}
                        </div>
                      )}
                    </>
                  )}
                </div>
              </div>
              {Object.keys(codeOverrides).length > 0 && (
                <>
                  <h2>{fmt(t.codeEditsTitle, { n: Object.keys(codeOverrides).length })}</h2>
                  <p className="muted">{t.codeExportNote}</p>
                  <p>
                    <button type="button" className="btn" onClick={downloadAllCodeEdits}>{t.codeDownloadAll}</button>
                  </p>
                  {Object.keys(codeOverrides).map((p) => (
                    <div key={p} className="admin-row"><div className="row-text"><strong>{p}</strong></div><div className="row-actions"><button type="button" className="btn small secondary" onClick={() => { const f = codeIndex.files.find((x) => x.path === p); if (f) selectCodeFile(f); }}>{t.codeEdit}</button></div></div>
                  ))}
                </>
              )}
              {Object.keys(codeOverrides).length === 0 && <p className="muted">{t.codeNoEdits}</p>}
            </>
          )}
          {codeMsg && <p>{codeMsg}</p>}
        </div>
      )}

      {section === 'engagement' && (
        <div className="admin-section">
          <p>
            {['newsletter', 'feedback', 'reviews', 'submissions', 'chat'].map((k) => (
              <button key={k} type="button" className={`btn${engKind === k ? '' : ' secondary'}`} onClick={() => setEngKind(k)}>
                {k === 'newsletter' ? t.newsletterCount : k === 'feedback' ? t.feedbackCount : k === 'reviews' ? t.reviewsCount : k === 'submissions' ? t.submissionsCount : t.chatCount}
              </button>
            ))}
          </p>
          {lists[engKind].length === 0 && <p className="muted">{t.adminNoData}</p>}
          {lists[engKind].map((it, i) => {
            const status = (mod[engKind] || {})[i];
            const text = it.email || it.text || it.words || it.name || '';
            return (
              <div key={i} className="admin-row">
                <div className="row-text">
                  <strong>{text}</strong>
                  {it.name && it.email !== it.name ? <small>{it.name}{it.rating ? ` — ★${it.rating}` : ''}</small> : null}
                  <small>{it.date || ''}</small>
                  {status === 'approved' && <span className="badge on">{t.adminApproved}</span>}
                  {status === 'hidden' && <span className="badge off">{t.adminRejected}</span>}
                  {!status && <span className="badge">{t.adminPending}</span>}
                </div>
                <div className="row-actions">
                  {engKind !== 'newsletter' && (
                    <>
                      <button type="button" className="btn small secondary" onClick={() => { const m = setMod(engKind, i, 'approved'); setModState(m); }}>{t.adminApprove}</button>
                      <button type="button" className="btn small secondary" onClick={() => { const m = setMod(engKind, i, 'hidden'); setModState(m); }}>{t.adminReject}</button>
                    </>
                  )}
                  <button type="button" className="btn small danger secondary" onClick={() => {
                    const next = lists[engKind].filter((_, j) => j !== i);
                    writeList(`dbp-${engKind}`, next);
                    setLists({ ...lists, [engKind]: next });
                  }}>{t.adminDelete}</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {section === 'facebook' && (
        <div className="admin-section">
          <h2>{t.adminFbGenTitle}</h2>
          <p className="muted">{t.adminFbGenSub}</p>
          <label>{t.adminFbPick}</label>
          <select value={fbSlug} onChange={(e) => setFbSlug(e.target.value)}>
            {POSTS.map((p) => <option key={p.slug} value={p.slug}>{pick(lang, p.titleBn, p.titleEn)}</option>)}
          </select>
          <pre className="admin-json">{fbCaption()}</pre>
          <p>
            <button type="button" className="btn" onClick={copyCaption}>{t.adminFbCopy}</button>
            {' '}{fbCopied && <span>{t.adminFbCopied}</span>}
          </p>
          <p className="muted">{t.adminVerifyText}</p>
        </div>
      )}

      {section === 'game' && (
        <div className="admin-section">
          <h2>{t.adminGameTitle}</h2>
          <label>{t.adminQuizPoints}</label>
          <input type="number" min="0" value={settings.pointsPerQuiz} onChange={(e) => updateSettings({ pointsPerQuiz: Number(e.target.value) || 0 })} />
          <label>{t.adminPostPoints}</label>
          <input type="number" min="0" value={settings.pointsPerPost} onChange={(e) => updateSettings({ pointsPerPost: Number(e.target.value) || 0 })} />
          <label>{t.adminHintCost}</label>
          <input type="number" min="0" value={settings.hintCost} onChange={(e) => updateSettings({ hintCost: Number(e.target.value) || 0 })} />
          <label>{t.adminSkipCost}</label>
          <input type="number" min="0" value={settings.skipCost} onChange={(e) => updateSettings({ skipCost: Number(e.target.value) || 0 })} />
          <div className="admin-row">
            <div className="row-text"><strong>{t.adminShowExplain}</strong></div>
            <Toggle checked={settings.quizShowExplain} onChange={(v) => updateSettings({ quizShowExplain: v })} label={t.adminShowExplain} />
          </div>
          <div className="admin-row">
            <div className="row-text"><strong>{t.adminDailyQuiz}</strong></div>
            <Toggle checked={settings.quizDaily} onChange={(v) => updateSettings({ quizDaily: v })} label={t.adminDailyQuiz} />
          </div>
          <h2>{t.adminGameScores}</h2>
          {scores.length === 0 ? <p className="muted">{t.quizScoresEmpty}</p> : scores.slice(0, 10).map((s, i) => (
            <div key={i} className="admin-row"><div className="row-text"><strong>{s.score}/{s.total}</strong><small>{s.date}</small></div></div>
          ))}
          <p><button type="button" className="btn danger secondary" onClick={() => { try { localStorage.removeItem(SCORES_KEY); } catch { /* ignore */ } setScores([]); }}>{t.adminGameResetScores}</button></p>
          <p>{t.adminSaved}</p>
        </div>
      )}

      {section === 'users' && (
        <div className="admin-section">
          <h2>{t.adminUsersList}</h2>
          <p className="muted">{t.authLocalNote}</p>
          {accounts.length === 0 && <p className="muted">{t.adminNoUsers}</p>}
          {accounts.map((a) => (
            <div key={a.id} className="admin-row">
              <div className="row-text">
                <strong>{a.name}</strong>
                {a.disabled ? <span className="badge off">{t.adminUserDisabled}</span> : <span className="badge on">{t.adminUserActive}</span>}
                <small>{a.email} — {a.created} — {a.points || 0} {t.points} — {t.quizBest}: {a.quizBest || 0}</small>
              </div>
              <div className="row-actions">
                <button type="button" className="btn small secondary" onClick={() => setViewUser(viewUser === a.id ? null : a.id)}>{t.adminUserView}</button>
                <button type="button" className="btn small secondary" onClick={() => { updateVisitor(a.id, { disabled: !a.disabled }); loadAll(); }}>
                  {a.disabled ? t.adminUserEnable : t.adminUserDisable}
                </button>
                <button type="button" className="btn small secondary" onClick={() => { updateVisitor(a.id, { points: 0 }); loadAll(); }}>{t.adminUserResetPoints}</button>
                <button type="button" className="btn small danger secondary" onClick={() => { if (window.confirm(t.adminUserDelete)) { deleteVisitor(a.id); loadAll(); } }}>{t.adminUserDelete}</button>
              </div>
              {viewUser === a.id && (
                <div style={{ flexBasis: '100%' }}>
                  <pre className="admin-json">{JSON.stringify({ id: a.id, name: a.name, email: a.email, created: a.created, disabled: a.disabled, points: a.points, quizBest: a.quizBest }, null, 2)}</pre>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {section === 'system' && (
        <div className="admin-section">
          <h2>{t.adminSystem}</h2>
          <p className="muted">{t.adminExportNote}</p>
          <p><button type="button" className="btn" onClick={exportAll}>{t.adminExportAll}</button></p>
          <p><button type="button" className="btn secondary" onClick={() => downloadJson('digital-bangla-projukti-admin-additions.json', items)}>{t.downloadJson}</button></p>
          <h2>{t.adminHeadersTitle}</h2>
          <p className="muted">{t.adminHeadersText}</p>
          <h2>{t.adminResetSeed}</h2>
          <p><button type="button" className="btn danger secondary" onClick={resetToSeed}>{t.adminResetSeed}</button></p>
          <h2>{t.adminClearLocal}</h2>
          <p><button type="button" className="btn danger" onClick={clearAllData}>{t.adminClearLocal}</button></p>
          {msg && <p>{msg}</p>}
        </div>
      )}

      {section === 'security' && (
        <div className="admin-section">
          <h2>{t.adminSecurity}</h2>
          <p className="muted">{t.adminPwNote}</p>
          <p className="muted">{customPw ? t.adminPwCustom : t.changePwNote}</p>
          <form onSubmit={changePassword}>
            <label htmlFor="curPw">{t.adminPwCurrent}</label>
            <input id="curPw" type="password" value={curPw} onChange={(e) => setCurPw(e.target.value)} autoComplete="current-password" />
            <label htmlFor="newPw">{t.adminPwNew}</label>
            <input id="newPw" type="password" value={newPw} onChange={(e) => setNewPw(e.target.value)} autoComplete="new-password" />
            <label htmlFor="newPw2">{t.adminPwNew2}</label>
            <input id="newPw2" type="password" value={newPw2} onChange={(e) => setNewPw2(e.target.value)} autoComplete="new-password" />
            <button className="btn" type="submit">{t.adminPwChangeTitle}</button>
          </form>
          {secMsg && <p>{secMsg}</p>}
          <h2>{t.adminSessionNote}</h2>
          <p><button type="button" className="btn secondary" onClick={logout}>{t.adminLogout}</button></p>
          <p className="muted">{t.adminSecurityNote}</p>
          <p className="muted">{t.adminHeadersText}</p>
        </div>
      )}
    </>
  );
}
