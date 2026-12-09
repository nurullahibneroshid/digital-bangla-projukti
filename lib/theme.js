// Digital Bangla Projukti — visual theme / template settings (browser-local).
// Everything here lives in this browser's localStorage only ('dbp-theme-v1').
// The theme is applied site-wide through CSS variables + classes on <html>
// (see components/ThemeApplier.js). The theme can be changed with visual
// controls in /nurullahlogin, and it can ALSO be viewed, copied and edited as plain
// CSS there — cssToTheme() only accepts known --theme-* variables with
// validated values, so a bad edit can never break the site: invalid lines
// are rejected and the last good theme stays.
'use client';

import { useEffect, useState } from 'react';
import { SECTION_LIST } from './settings';

export const THEME_KEY = 'dbp-theme-v1';

// Ready presets. darkBg / darkText are the colours used while dark mode
// is on; the light pageBg / text are used in light mode.
export const THEME_PRESETS = {
  blue: {
    primary: '#0b3d91', accent: '#0e9a8b', headerBg: '#082a66',
    buttonBg: '#0b3d91', pageBg: '#f2f6fc', text: '#14213d',
    darkBg: '#0a1526', darkText: '#e8eef7',
  },
  green: {
    primary: '#166534', accent: '#65a30d', headerBg: '#14532d',
    buttonBg: '#166534', pageBg: '#f0fdf4', text: '#14532d',
    darkBg: '#0a1f14', darkText: '#dcfce7',
  },
  purple: {
    primary: '#6b21a8', accent: '#db2777', headerBg: '#4c1d95',
    buttonBg: '#6b21a8', pageBg: '#faf5ff', text: '#2e1065',
    darkBg: '#1e1033', darkText: '#f3e8ff',
  },
  dark: {
    primary: '#38bdf8', accent: '#2dd4bf', headerBg: '#0f172a',
    buttonBg: '#0284c7', pageBg: '#0f172a', text: '#f1f5f9',
    darkBg: '#0f172a', darkText: '#f1f5f9',
  },
};

export const DEFAULT_SECTION_ORDER = [...SECTION_LIST];

export const DEFAULT_THEME = {
  preset: 'blue',
  ...THEME_PRESETS.blue,
  fontFamily: 'default', // default | bangla | system | serif
  fontSize: 'medium', // small | medium | large
  heroStyle: 'gradient', // gradient | solid | minimal
  cardStyle: 'rounded', // rounded | flat | bordered
  toolsLayout: 'list', // list | grid
  headerStyle: 'gradient', // gradient | solid | compact
  footerStyle: 'centered', // centered | dark | minimal
  cardRadius: 14, // 0 - 24 (px)
  buttonStyle: 'pill', // pill | rounded | square
  shadows: true,
  sectionOrder: [...DEFAULT_SECTION_ORDER],
};

const COLOR_KEYS = ['primary', 'accent', 'headerBg', 'buttonBg', 'pageBg', 'text', 'darkBg', 'darkText'];
const ENUMS = {
  fontFamily: ['default', 'bangla', 'system', 'serif'],
  fontSize: ['small', 'medium', 'large'],
  heroStyle: ['gradient', 'solid', 'minimal'],
  cardStyle: ['rounded', 'flat', 'bordered'],
  toolsLayout: ['list', 'grid'],
  headerStyle: ['gradient', 'solid', 'compact'],
  footerStyle: ['centered', 'dark', 'minimal'],
  buttonStyle: ['pill', 'rounded', 'square'],
};

function isHexColor(v) {
  return typeof v === 'string' && /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(v.trim());
}
function normColor(v) {
  const s = v.trim();
  if (/^#[0-9a-fA-F]{3}$/.test(s)) return `#${[...s.slice(1)].map((c) => c + c).join('')}`.toLowerCase();
  return s.toLowerCase();
}

// Darken a hex colour by factor f (0-1) — used to derive a dark-mode page
// background from a custom light one.
export function shadeColor(hex, f) {
  if (!isHexColor(hex)) return DEFAULT_THEME.darkBg;
  const n = parseInt(normColor(hex).slice(1), 16);
  const r = Math.round(((n >> 16) & 255) * f);
  const g = Math.round(((n >> 8) & 255) * f);
  const b = Math.round((n & 255) * f);
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function sanitizeOrder(list) {
  const out = [];
  if (Array.isArray(list)) {
    for (const k of list) if (SECTION_LIST.includes(k) && !out.includes(k)) out.push(k);
  }
  for (const k of SECTION_LIST) if (!out.includes(k)) out.push(k);
  return out;
}

// Validate a raw theme object (from storage, from code, from anywhere):
// every field is checked, bad values fall back to the default, so a bad
// theme can never break the site.
export function validateTheme(raw) {
  const t = { ...DEFAULT_THEME, ...(raw || {}) };
  for (const k of COLOR_KEYS) t[k] = isHexColor(t[k]) ? normColor(t[k]) : DEFAULT_THEME[k];
  for (const k in ENUMS) if (!ENUMS[k].includes(t[k])) t[k] = DEFAULT_THEME[k];
  const r = parseInt(t.cardRadius, 10);
  t.cardRadius = Number.isNaN(r) ? DEFAULT_THEME.cardRadius : Math.max(0, Math.min(24, r));
  t.shadows = t.shadows !== false;
  t.preset = THEME_PRESETS[t.preset] ? t.preset : 'custom';
  t.sectionOrder = sanitizeOrder(t.sectionOrder);
  return t;
}

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}

export function loadTheme() {
  return validateTheme(readJson(THEME_KEY, {}));
}

export function saveTheme(next) {
  const good = validateTheme(next);
  try {
    localStorage.setItem(THEME_KEY, JSON.stringify(good));
    window.dispatchEvent(new Event('dbp-theme-changed'));
  } catch { /* ignore */ }
  return good;
}

export function useTheme() {
  const [theme, setTheme] = useState(DEFAULT_THEME);
  useEffect(() => {
    const load = () => setTheme(loadTheme());
    load();
    window.addEventListener('dbp-theme-changed', load);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener('dbp-theme-changed', load);
      window.removeEventListener('storage', load);
    };
  }, []);
  return theme;
}

// ---- Applying the theme to the page ----
const THEME_CLASS_PREFIXES = [
  'theme-font-', 'theme-fontsize-', 'theme-hero-', 'theme-card-',
  'theme-tools-', 'theme-header-', 'theme-footer-', 'theme-btn-',
];

export function applyThemeToDom(theme) {
  try {
    const t = validateTheme(theme);
    const d = document.documentElement;
    const set = (k, v) => d.style.setProperty(k, v);
    set('--theme-primary', t.primary);
    set('--theme-accent', t.accent);
    set('--theme-header', t.headerBg);
    set('--theme-btn', t.buttonBg);
    set('--theme-bg', t.pageBg);
    set('--theme-text', t.text);
    set('--theme-bg-dark', t.darkBg);
    set('--theme-text-dark', t.darkText);
    set('--radius', `${t.cardRadius}px`);
    [...d.classList].forEach((c) => {
      if (c === 'theme-no-shadow' || THEME_CLASS_PREFIXES.some((p) => c.startsWith(p))) d.classList.remove(c);
    });
    d.classList.add(
      `theme-font-${t.fontFamily}`,
      `theme-fontsize-${t.fontSize}`,
      `theme-hero-${t.heroStyle}`,
      `theme-card-${t.cardStyle}`,
      `theme-tools-${t.toolsLayout}`,
      `theme-header-${t.headerStyle}`,
      `theme-footer-${t.footerStyle}`,
      `theme-btn-${t.buttonStyle}`,
    );
    if (!t.shadows) d.classList.add('theme-no-shadow');
  } catch { /* never break the page for a theme */ }
}

// ---- Theme as code: CSS in, CSS out ----
// The code editor in /nurullahlogin shows this text. Editing it is safe: only
// --theme-* lines are read, each value is validated, unknown or invalid
// lines are reported and ignored, and the last good theme stays if
// nothing valid was found.
export function themeToCss(theme) {
  const t = validateTheme(theme);
  return [
    '/* Digital Bangla Projukti — theme (browser-local) */',
    '/* Edit a value, then press "Save code". Only --theme-* lines are read. */',
    ':root {',
    `  --theme-primary: ${t.primary};`,
    `  --theme-accent: ${t.accent};`,
    `  --theme-header-bg: ${t.headerBg};`,
    `  --theme-button: ${t.buttonBg};`,
    `  --theme-page-bg: ${t.pageBg};`,
    `  --theme-text: ${t.text};`,
    `  --theme-dark-bg: ${t.darkBg};`,
    `  --theme-dark-text: ${t.darkText};`,
    `  --theme-font-family: ${t.fontFamily};   /* default | bangla | system | serif */`,
    `  --theme-font-size: ${t.fontSize};     /* small | medium | large */`,
    `  --theme-hero-style: ${t.heroStyle};  /* gradient | solid | minimal */`,
    `  --theme-card-style: ${t.cardStyle};  /* rounded | flat | bordered */`,
    `  --theme-card-radius: ${t.cardRadius}px;  /* 0 - 24 */`,
    `  --theme-button-style: ${t.buttonStyle}; /* pill | rounded | square */`,
    `  --theme-tools-layout: ${t.toolsLayout}; /* list | grid */`,
    `  --theme-header-style: ${t.headerStyle}; /* gradient | solid | compact */`,
    `  --theme-footer-style: ${t.footerStyle}; /* centered | dark | minimal */`,
    `  --theme-shadows: ${t.shadows ? 'on' : 'off'};`,
    '}',
  ].join('\n');
}

const VAR_MAP = {
  primary: 'primary', accent: 'accent', 'header-bg': 'headerBg', button: 'buttonBg',
  'page-bg': 'pageBg', text: 'text', 'dark-bg': 'darkBg', 'dark-text': 'darkText',
  'font-family': 'fontFamily', 'font-size': 'fontSize', 'hero-style': 'heroStyle',
  'card-style': 'cardStyle', 'card-radius': 'cardRadius', 'button-style': 'buttonStyle',
  'tools-layout': 'toolsLayout', 'header-style': 'headerStyle', 'footer-style': 'footerStyle',
  shadows: 'shadows',
};

// Parse edited theme CSS back into a theme object.
// Returns { theme, applied, rejected }. theme is null when no valid
// --theme-* line was found — the caller must then keep the current theme.
export function cssToTheme(cssText, base) {
  const applied = [];
  const rejected = [];
  const patch = {};
  const re = /--theme-([a-z-]+)\s*:\s*([^;}\n]+)/g;
  let m;
  while ((m = re.exec(String(cssText || '')))) {
    const name = m[1].trim();
    const raw = m[2].trim();
    const field = VAR_MAP[name];
    if (!field) { rejected.push({ name, value: raw, reason: 'unknown' }); continue; }
    if (COLOR_KEYS.includes(field)) {
      if (!isHexColor(raw)) { rejected.push({ name, value: raw, reason: 'color' }); continue; }
      patch[field] = normColor(raw);
    } else if (field === 'cardRadius') {
      const n = parseInt(raw, 10);
      if (Number.isNaN(n) || n < 0 || n > 24) { rejected.push({ name, value: raw, reason: 'radius' }); continue; }
      patch[field] = n;
    } else if (field === 'shadows') {
      if (raw !== 'on' && raw !== 'off') { rejected.push({ name, value: raw, reason: 'shadows' }); continue; }
      patch[field] = raw === 'on';
    } else if (ENUMS[field]) {
      if (!ENUMS[field].includes(raw)) { rejected.push({ name, value: raw, reason: 'value' }); continue; }
      patch[field] = raw;
    }
    applied.push(name);
  }
  if (!applied.length) return { theme: null, applied, rejected };
  // Only a real colour change (different from the current theme) makes
  // the theme "custom" — saving the generated code unchanged keeps the
  // preset it came from.
  const colorChanged = COLOR_KEYS.some((k) => k in patch && patch[k] !== (base && base[k]));
  const next = validateTheme({
    ...(base || {}),
    ...patch,
    preset: colorChanged ? 'custom' : (base && base.preset),
  });
  return { theme: next, applied, rejected };
}
