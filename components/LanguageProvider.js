// Digital Bangla Projukti — language + theme state, site-wide.
// Default language is Bangla; the toggle switches EN/BN and is saved in
// localStorage ('dbp-lang'). Dark mode is saved in 'dbp-dark' and applied
// as a `dark` class on <html> (see ThemeApplier for the no-flash script).
'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { LANG_KEY, DARK_KEY, getStrings } from '../lib/i18n';
import { loadSettings } from '../lib/settings';

const LangContext = createContext({ lang: 'bn', t: getStrings('bn'), setLang: () => {}, dark: false, toggleDark: () => {} });

export function useLang() {
  return useContext(LangContext);
}

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState('bn');
  const [dark, setDark] = useState(false);

  useEffect(() => {
    try {
      const defaults = loadSettings();
      const saved = window.localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'bn') setLangState(saved);
      else if (defaults.defaultLang === 'en' || defaults.defaultLang === 'bn') setLangState(defaults.defaultLang);
      const savedDark = window.localStorage.getItem(DARK_KEY);
      setDark(savedDark === null ? Boolean(defaults.defaultDark) : savedDark === '1');
    } catch { /* keep defaults */ }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    try { window.localStorage.setItem(DARK_KEY, dark ? '1' : '0'); } catch { /* ignore */ }
  }, [dark]);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  function setLang(next) {
    setLangState(next);
    try { window.localStorage.setItem(LANG_KEY, next); } catch { /* ignore */ }
  }

  return (
    <LangContext.Provider value={{ lang, t: getStrings(lang), setLang, dark, toggleDark: () => setDark((d) => !d) }}>
      {children}
    </LangContext.Provider>
  );
}

// Applies the saved dark mode before first paint, so the page never
// flashes light on a dark-mode visit. Rendered in <head> by layout.
export function DarkModeScript() {
  const code = `(function(){try{var d=localStorage.getItem('${DARK_KEY}');if(d==='1')document.documentElement.classList.add('dark');}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
