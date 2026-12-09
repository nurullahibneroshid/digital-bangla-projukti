// Digital Bangla Projukti — applies the saved theme site-wide, on every
// page, before first paint (ThemeScript in <head>) and live afterwards
// (ThemeApplier re-applies whenever the theme changes in /nurullahlogin).
// The theme lives in localStorage only ('dbp-theme-v1'); see lib/theme.js.
'use client';

import { useEffect } from 'react';
import { loadTheme, applyThemeToDom, THEME_KEY } from '../lib/theme';

export function ThemeApplier() {
  useEffect(() => {
    const apply = () => applyThemeToDom(loadTheme());
    apply();
    window.addEventListener('dbp-theme-changed', apply);
    window.addEventListener('storage', apply);
    return () => {
      window.removeEventListener('dbp-theme-changed', apply);
      window.removeEventListener('storage', apply);
    };
  }, []);
  return null;
}

// No-flash script: same variables + classes as applyThemeToDom, inlined
// so the saved theme is on <html> before the page paints.
export function ThemeScript() {
  const code = `(function(){try{var t=JSON.parse(localStorage.getItem('${THEME_KEY}')||'null')||{};var d=document.documentElement;var s=function(k,v){d.style.setProperty(k,v)};s('--theme-primary',t.primary||'#0b3d91');s('--theme-accent',t.accent||'#0e9a8b');s('--theme-header',t.headerBg||'#082a66');s('--theme-btn',t.buttonBg||'#0b3d91');s('--theme-bg',t.pageBg||'#f2f6fc');s('--theme-text',t.text||'#14213d');s('--theme-bg-dark',t.darkBg||'#0a1526');s('--theme-text-dark',t.darkText||'#e8eef7');s('--radius',(t.cardRadius==null?14:t.cardRadius)+'px');var c=['theme-font-'+(t.fontFamily||'default'),'theme-fontsize-'+(t.fontSize||'medium'),'theme-hero-'+(t.heroStyle||'gradient'),'theme-card-'+(t.cardStyle||'rounded'),'theme-tools-'+(t.toolsLayout||'list'),'theme-header-'+(t.headerStyle||'gradient'),'theme-footer-'+(t.footerStyle||'centered'),'theme-btn-'+(t.buttonStyle||'pill')];if(t.shadows===false)c.push('theme-no-shadow');c.forEach(function(x){d.classList.add(x)});}catch(e){}})();`;
  return <script dangerouslySetInnerHTML={{ __html: code }} />;
}
