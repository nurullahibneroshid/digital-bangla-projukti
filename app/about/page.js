'use client';
import Link from 'next/link';
import { SITE, POSTS, TOOLS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';


export default function AboutPage() {
  const { lang, t } = useLang();
  const p2 = t.aboutP2.split('Digital Bangla Projukti');
  return (
    <>
      <h1>{t.aboutTitle}</h1>
      <p>
        <strong>{SITE.nameBn}</strong> {t.aboutP1}
      </p>
      <p>
        {p2[0]}<a href={SITE.facebook} target="_blank" rel="noreferrer">Digital Bangla Projukti</a>{p2[1]}
      </p>
      <h2>{t.whatTitle}</h2>
      <ul>
        <li>{TOOLS.length}{lang === 'en' ? ' ' : ''}{t.whatTools}</li>
        <li>{POSTS.length}{lang === 'en' ? ' ' : ''}{t.whatPosts}</li>
        <li>{t.whatPrompts}</li>
        <li>{t.whatGuides}</li>
      </ul>
      <h2>{t.verifyTitle}</h2>
      <p>{t.verifyText}</p>
      <p><Link href="/tools" className="btn">{t.viewToolsBtn}</Link></p>
    </>
  );
}
