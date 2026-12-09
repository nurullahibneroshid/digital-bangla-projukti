'use client';
import Link from 'next/link';
import { POSTS, TOOLS, PROMPTS, VIDEO_GUIDES, SITE, CATEGORIES } from '../lib/data';
import { useLang } from '../components/LanguageProvider';
import { pick, catName } from '../lib/i18n';
import { SpinWheel, NewsletterSignup, FeedbackForm, FactCards } from '../components/engagement';
import { RecentlyViewed } from '../components/RecentlyViewed';
import ChatBox from '../components/ChatBox';

export default function Home() {
  const { lang, t } = useLang();
  const latest = POSTS.slice(0, 4);
  const editorsPickPost = POSTS[0];
  const stats = [
    { n: TOOLS.length, label: t.statsTools },
    { n: POSTS.length, label: t.statsPosts },
    { n: PROMPTS.length, label: t.statsPrompts },
    { n: VIDEO_GUIDES.length, label: t.statsGuides },
    { n: CATEGORIES.length - 1, label: t.statsCats },
  ];
  return (
    <>
      <section className="hero">
        <h1>{SITE.nameBn}</h1>
        <p>{t.tagline}</p>
        <p>{t.heroSub}</p>
        <Link href="/tools" className="btn">{t.viewToolsBtn}</Link>
        <Link href="/posts" className="btn secondary">{t.todaysPostsBtn}</Link>
      </section>

      <section>
        <h2>{t.statsTitle}</h2>
        <div className="stats-grid">
          {stats.map((s) => (
            <div key={s.label} className="stat"><b>{s.n}</b><span>{s.label}</span></div>
          ))}
        </div>
      </section>

      <section>
        <h2>{t.editorsPick}</h2>
        <p className="muted">{t.editorsPickSub}</p>
        <article className="card">
          <span className="chip">{catName(editorsPickPost.category, lang)}</span>
          <span className="chip">{editorsPickPost.source}</span>
          <h3><Link href={`/posts/${editorsPickPost.slug}`}>{pick(lang, editorsPickPost.titleBn, editorsPickPost.titleEn)}</Link></h3>
          <p>{pick(lang, editorsPickPost.angleBn, editorsPickPost.angleEn)}</p>
          <p className="price">{pick(lang, editorsPickPost.priceBn, editorsPickPost.priceEn)}</p>
        </article>
      </section>

      <section>
        <h2>{t.recentTitle}</h2>
        <RecentlyViewed />
      </section>

      <section>
        <h2>{t.latestPosts}</h2>
        <p className="muted">{t.latestPostsSub}</p>
        {latest.map((p) => (
          <article key={p.slug} className="card">
            <span className="chip">{catName(p.category, lang)}</span>
            <span className="chip">{p.source}</span>
            <span className="muted">{p.date}</span>
            <h3><Link href={`/posts/${p.slug}`}>{pick(lang, p.titleBn, p.titleEn)}</Link></h3>
            <p>{pick(lang, p.angleBn, p.angleEn)}</p>
            <p className="price">{pick(lang, p.priceBn, p.priceEn)}</p>
          </article>
        ))}
        <p><Link href="/posts" className="btn">{t.allPostsBtn}</Link></p>
      </section>

      <section>
        <h2>{t.toolsDirTitle}</h2>
        <p className="muted">{t.toolsDirSub}</p>
        {TOOLS.slice(0, 4).map((tool) => (
          <article key={tool.slug} className="card">
            <h3>{pick(lang, `${tool.nameBn} (${tool.name})`, tool.name)}</h3>
            <p>{pick(lang, tool.descBn, tool.descEn)}</p>
            <p className="price">{pick(lang, tool.priceBn, tool.priceEn)}</p>
          </article>
        ))}
        <p><Link href="/tools" className="btn">{t.allToolsBtn}</Link></p>
      </section>

      <section>
        <h2>{t.promptsLibTitle}</h2>
        <p>{PROMPTS.length}{t.promptsLibSuffix}</p>
        <p><Link href="/prompts" className="btn">{t.viewPromptsBtn}</Link></p>
      </section>

      <section>
        <h2>{t.guidesTitle}</h2>
        <p>{VIDEO_GUIDES.length}{t.guidesSuffix}</p>
        <p><Link href="/video-guides" className="btn">{t.viewGuidesBtn}</Link></p>
      </section>

      <section>
        <h2>{t.quizTitle}</h2>
        <p>{t.quizHomeSub}</p>
        <p><Link href="/quiz" className="btn">{t.playQuizBtn}</Link></p>
      </section>

      <section>
        <h2>{t.bundlesPlansTitle}</h2>
        <p>{t.bundlesPlansSub}</p>
        <p>
          <Link href="/bundles" className="btn">{t.viewBundlesBtn}</Link>
          <Link href="/plans" className="btn secondary">{t.viewPlansBtn}</Link>
        </p>
      </section>

      <section>
        <h2>{t.groupHomeTitle}</h2>
        <p>{t.groupHomeSub}</p>
        <p>
          <Link href="/group" className="btn">{t.createGroupBtn}</Link>
          <Link href="/events" className="btn secondary">{t.workshopBtn}</Link>
          <Link href="/track" className="btn secondary">{t.viewProgressBtn}</Link>
          <Link href="/points" className="btn secondary">{t.pointsBtn}</Link>
        </p>
      </section>

      <section>
        <h2>{t.factsTitle}</h2>
        <FactCards />
      </section>

      <section id="chat">
        <ChatBox />
      </section>

      <SpinWheel />
      <NewsletterSignup />
      <FeedbackForm />
    </>
  );
}
