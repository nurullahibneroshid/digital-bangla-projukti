// Digital Bangla Projukti — browser-local site settings + admin state.
// Everything here lives in this browser's localStorage only (the Neon DB
// was never seeded, so there is no server save yet). Nothing in this file
// contains a secret: the admin password is NEVER stored in plain text —
// a changed password is stored as a SHA-256 hash, and the starter password
// in lib/admin.js is only a fallback until the owner changes it in /nurullahlogin.
'use client';

export const SETTINGS_KEY = 'dbp-site-settings-v1';
export const HIDDEN_KEY = 'dbp-hidden-v1';
export const OVERRIDES_KEY = 'dbp-overrides-v1';
export const MOD_KEY = 'dbp-moderation-v1';
export const PW_HASH_KEY = 'dbp-admin-pw-hash-v1';
export const SESSION_KEY = 'dbp-admin-session-v1';
export const LOCK_KEY = 'dbp-admin-lock-v1';
export const VIEWS_KEY = 'dbp-views-v1';
export const SEARCHES_KEY = 'dbp-searches-v1';
export const SCORES_KEY = 'dbp-quiz-scores-v1';
export const STREAK_KEY = 'dbp-quiz-streak-v1';
export const SHOP_KEY = 'dbp-shop-v1';

export const DEFAULT_SETTINGS = {
  maintenance: false,
  sections: {
    hero: true, stats: true, todaysPick: true, recent: true, latestPosts: true,
    news: true, toolsDir: true, prompts: true, guides: true, quiz: true, bundles: true,
    group: true, facts: true, chat: true, spin: true, newsletter: true, feedback: true,
  },
  defaultLang: 'bn',
  defaultDark: false,
  taglineBn: '',
  taglineEn: '',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61597072573703',
  footerNoteBn: '',
  footerNoteEn: '',
  pointsPerQuiz: 10,
  pointsPerPost: 5,
  hintCost: 20,
  skipCost: 30,
  quizShowExplain: true,
  quizDaily: true,
};

export const SECTION_LIST = [
  'hero', 'stats', 'todaysPick', 'recent', 'latestPosts', 'news', 'toolsDir',
  'prompts', 'guides', 'quiz', 'bundles', 'group', 'facts', 'chat',
  'spin', 'newsletter', 'feedback',
];

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
}
function writeJson(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
}

export function loadSettings() {
  const saved = readJson(SETTINGS_KEY, {});
  return {
    ...DEFAULT_SETTINGS,
    ...saved,
    sections: { ...DEFAULT_SETTINGS.sections, ...(saved.sections || {}) },
  };
}
export function saveSettings(next) {
  writeJson(SETTINGS_KEY, next);
  try { window.dispatchEvent(new Event('dbp-settings-changed')); } catch { /* ignore */ }
}

import { useEffect, useState } from 'react';
export function useSiteSettings() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  useEffect(() => {
    const load = () => setSettings(loadSettings());
    load();
    window.addEventListener('dbp-settings-changed', load);
    window.addEventListener('storage', load);
    return () => {
      window.removeEventListener('dbp-settings-changed', load);
      window.removeEventListener('storage', load);
    };
  }, []);
  return settings;
}

// ---- Content visibility + overrides (admin content controls) ----
export function loadHidden() {
  return readJson(HIDDEN_KEY, { tools: [], posts: [], prompts: [], guides: [] });
}
export function saveHidden(hidden) { writeJson(HIDDEN_KEY, hidden); }
export function isHidden(kind, slug) {
  const h = loadHidden();
  return (h[kind] || []).includes(slug);
}
export function toggleHidden(kind, slug) {
  const h = loadHidden();
  const list = h[kind] || [];
  h[kind] = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
  saveHidden(h);
  return h;
}
export function loadOverrides() { return readJson(OVERRIDES_KEY, { tools: {}, posts: {}, prompts: {}, guides: {} }); }
export function saveOverride(kind, slug, patch) {
  const o = loadOverrides();
  o[kind] = o[kind] || {};
  o[kind][slug] = { ...(o[kind][slug] || {}), ...patch };
  writeJson(OVERRIDES_KEY, o);
}
export function clearOverride(kind, slug) {
  const o = loadOverrides();
  if (o[kind]) delete o[kind][slug];
  writeJson(OVERRIDES_KEY, o);
}
export function applyOverride(kind, item) {
  const o = loadOverrides();
  const patch = (o[kind] || {})[item.slug];
  return patch ? { ...item, ...patch } : item;
}

// ---- Moderation (reviews / submissions / feedback / chat) ----
export function loadModeration() {
  return readJson(MOD_KEY, { reviews: {}, submissions: {}, feedback: {}, chat: {}, newsletter: {} });
}
export function setMod(kind, idx, status) {
  const m = loadModeration();
  m[kind] = m[kind] || {};
  if (status) m[kind][idx] = status; else delete m[kind][idx];
  writeJson(MOD_KEY, m);
  return m;
}

// ---- Admin password: stored as a hash, never plain text ----
export async function sha256(str) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(str));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
  } catch {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return `fnv-${(h >>> 0).toString(16)}`;
  }
}
export async function verifyAdminPassword(input, fallbackPassword) {
  const stored = (() => { try { return localStorage.getItem(PW_HASH_KEY); } catch { return null; } })();
  const hash = await sha256(`dbp-admin:${input}`);
  if (stored) return hash === stored;
  return input === fallbackPassword;
}
export async function setAdminPassword(next) {
  const hash = await sha256(`dbp-admin:${next}`);
  try { localStorage.setItem(PW_HASH_KEY, hash); } catch { /* ignore */ }
}
export function hasCustomPassword() {
  try { return Boolean(localStorage.getItem(PW_HASH_KEY)); } catch { return false; }
}
export function clearCustomPassword() {
  try { localStorage.removeItem(PW_HASH_KEY); } catch { /* ignore */ }
}

// ---- Admin session (60 min) + lockout after wrong attempts ----
export const SESSION_MINUTES = 60;
export const MAX_FAILS = 5;
export const LOCK_MINUTES = 5;
export function startAdminSession() {
  try { sessionStorage.setItem(SESSION_KEY, String(Date.now() + SESSION_MINUTES * 60 * 1000)); } catch { /* ignore */ }
}
export function adminSessionValid() {
  try {
    const until = Number(sessionStorage.getItem(SESSION_KEY) || 0);
    return until > Date.now();
  } catch { return false; }
}
export function endAdminSession() {
  try { sessionStorage.removeItem(SESSION_KEY); } catch { /* ignore */ }
}
export function loadLock() { return readJson(LOCK_KEY, { fails: 0, lockedUntil: 0 }); }
export function recordAdminFail() {
  const l = loadLock();
  l.fails = (l.fails || 0) + 1;
  if (l.fails >= MAX_FAILS) { l.lockedUntil = Date.now() + LOCK_MINUTES * 60 * 1000; l.fails = 0; }
  writeJson(LOCK_KEY, l);
  return l;
}
export function resetAdminFails() { writeJson(LOCK_KEY, { fails: 0, lockedUntil: 0 }); }
export function lockRemainingSec() {
  const l = loadLock();
  return Math.max(0, Math.ceil((l.lockedUntil - Date.now()) / 1000));
}

// ---- Local analytics: page views + searches (this browser) ----
export function recordView(path) {
  try {
    const v = readJson(VIEWS_KEY, {});
    v[path] = (v[path] || 0) + 1;
    writeJson(VIEWS_KEY, v);
  } catch { /* ignore */ }
}
export function loadViews() { return readJson(VIEWS_KEY, {}); }
export function recordSearch(term) {
  try {
    const list = readJson(SEARCHES_KEY, []);
    list.unshift({ term, date: new Date().toISOString().slice(0, 10) });
    writeJson(SEARCHES_KEY, list.slice(0, 50));
  } catch { /* ignore */ }
}
export function loadSearches() { return readJson(SEARCHES_KEY, []); }

// ---- Quiz scores, streak, titles ----
export function loadScores() { return readJson(SCORES_KEY, []); }
export function recordQuizScore(score, total) {
  const list = loadScores();
  list.unshift({ score, total, date: new Date().toISOString().slice(0, 10) });
  writeJson(SCORES_KEY, list.slice(0, 30));
  return list;
}
export function loadStreak() { return readJson(STREAK_KEY, { lastDate: '', streak: 0 }); }
export function updateStreak() {
  const today = new Date().toISOString().slice(0, 10);
  const s = loadStreak();
  if (s.lastDate === today) return s;
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  const next = { lastDate: today, streak: s.lastDate === yesterday ? (s.streak || 0) + 1 : 1 };
  writeJson(STREAK_KEY, next);
  return next;
}
export const QUIZ_TITLES = [
  { min: 0, bn: 'শিক্ষার্থী', en: 'Learner' },
  { min: 50, bn: 'প্রযুক্তি বন্ধু', en: 'Tech Friend' },
  { min: 150, bn: 'টুল জানা', en: 'Tool Knower' },
  { min: 300, bn: 'প্রযুক্তি গুরু', en: 'Tech Guru' },
  { min: 500, bn: 'ডিজিটাল মাস্টার', en: 'Digital Master' },
];
export function quizTitleFor(points) {
  let title = QUIZ_TITLES[0];
  for (const t of QUIZ_TITLES) if (points >= t.min) title = t;
  return title;
}

// ---- Visitor accounts (browser-local only) ----
// Accounts live in this browser's localStorage only — they do NOT sync
// across devices and there is no server login. Passwords are stored as
// salted hashes, never plain text.
export const ACCOUNTS_KEY = 'dbp-accounts-v1';
export const VISITOR_KEY = 'dbp-visitor-session-v1';
export function loadAccounts() { return readJson(ACCOUNTS_KEY, []); }
function saveAccounts(list) { writeJson(ACCOUNTS_KEY, list); }
export async function signupVisitor(name, email, pw) {
  const cleanEmail = (email || '').trim().toLowerCase();
  if (!name.trim() || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(cleanEmail) || (pw || '').length < 6) {
    return { ok: false, error: 'invalid' };
  }
  const list = loadAccounts();
  if (list.some((a) => a.email === cleanEmail)) return { ok: false, error: 'exists' };
  const hash = await sha256(`dbp-user:${cleanEmail}:${pw}`);
  const acc = {
    id: `u-${Date.now().toString(36)}`, name: name.trim(), email: cleanEmail,
    pwHash: hash, created: new Date().toISOString().slice(0, 10),
    disabled: false, points: 0, quizBest: 0,
  };
  list.push(acc);
  saveAccounts(list);
  try { sessionStorage.setItem(VISITOR_KEY, acc.id); } catch { /* ignore */ }
  setPoints(0);
  return { ok: true, account: acc };
}
export async function signinVisitor(email, pw) {
  const cleanEmail = (email || '').trim().toLowerCase();
  const list = loadAccounts();
  const acc = list.find((a) => a.email === cleanEmail);
  if (!acc) return { ok: false, error: 'notfound' };
  if (acc.disabled) return { ok: false, error: 'disabled' };
  const hash = await sha256(`dbp-user:${cleanEmail}:${pw}`);
  if (hash !== acc.pwHash) return { ok: false, error: 'wrong' };
  try { sessionStorage.setItem(VISITOR_KEY, acc.id); } catch { /* ignore */ }
  setPoints(acc.points || 0);
  return { ok: true, account: acc };
}
export function currentVisitor() {
  try {
    const id = sessionStorage.getItem(VISITOR_KEY);
    if (!id) return null;
    return loadAccounts().find((a) => a.id === id) || null;
  } catch { return null; }
}
export function signoutVisitor() {
  const v = currentVisitor();
  if (v) {
    const list = loadAccounts();
    const acc = list.find((a) => a.id === v.id);
    if (acc) { acc.points = getPoints(); saveAccounts(list); }
  }
  try { sessionStorage.removeItem(VISITOR_KEY); } catch { /* ignore */ }
  setPoints(0);
}
// Keep the signed-in visitor's stored points in sync with live points.
export function syncVisitorPoints() {
  const v = currentVisitor();
  if (!v) return;
  const list = loadAccounts();
  const acc = list.find((a) => a.id === v.id);
  if (acc) { acc.points = getPoints(); saveAccounts(list); }
}
export function syncVisitorQuizBest(score) {
  const v = currentVisitor();
  if (!v) return;
  const list = loadAccounts();
  const acc = list.find((a) => a.id === v.id);
  if (acc) { acc.quizBest = Math.max(acc.quizBest || 0, score); acc.points = getPoints(); saveAccounts(list); }
}
export function updateVisitor(id, patch) {
  const list = loadAccounts();
  const acc = list.find((a) => a.id === id);
  if (!acc) return null;
  Object.assign(acc, patch);
  saveAccounts(list);
  return acc;
}
export function deleteVisitor(id) {
  saveAccounts(loadAccounts().filter((a) => a.id !== id));
  const v = currentVisitor();
  if (v && v.id === id) { try { sessionStorage.removeItem(VISITOR_KEY); } catch { /* ignore */ } }
}
export function leaderboard() {
  const me = currentVisitor();
  const list = loadAccounts().map((a) => ({
    ...a,
    points: me && a.id === me.id ? getPoints() : (a.points || 0),
  }));
  return list
    .filter((a) => !a.disabled)
    .sort((x, y) => (y.points - x.points) || (y.quizBest - x.quizBest))
    .slice(0, 20);
}

// ---- Points shop (hints / skips, bought with points) ----
export function loadShop() { return readJson(SHOP_KEY, { hints: 0, skips: 0 }); }
export function saveShop(shop) { writeJson(SHOP_KEY, shop); }
export function getPoints() {
  try { return Number(localStorage.getItem('dbp-points') || 0); } catch { return 0; }
}
export function setPoints(n) {
  try {
    localStorage.setItem('dbp-points', String(n));
    window.dispatchEvent(new Event('dbp-points-changed'));
  } catch { /* ignore */ }
}
export function addPoints(n) { setPoints(getPoints() + n); }
