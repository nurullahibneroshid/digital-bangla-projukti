'use client';
import Link from 'next/link';
import { SITE, POSTS } from '../../lib/data';
import { useLang } from '../../components/LanguageProvider';


export default function StoryPage() {
  const { lang, t } = useLang();
  return (
    <>
      <h1>{t.storyTitle}</h1>
      <p>
        <strong>{SITE.nameBn}</strong> {t.storyP1}
      </p>
      <p>{t.storyP2}</p>
      <p>{t.storyP3Pre} {POSTS.length}{lang === 'en' ? ' ' : ''}{t.storyP3}</p>
      <p><Link href="/posts" className="btn">{t.readPostsBtn}</Link></p>
    </>
  );
}
