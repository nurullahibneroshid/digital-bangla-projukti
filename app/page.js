'use client';
import { Fragment } from 'react';
import Link from 'next/link';
import { POSTS, NEWS, TOOLS, PROMPTS, VIDEO_GUIDES, SITE, CATEGORIES } from '../lib/data';
import frData from '../lib/free-resources.json';
import { useLang } from '../components/LanguageProvider';
import { pick, catName, newsCatName, fmt, readMinutes } from '../lib/i18n';
import { SECTION_LIST, useSiteSettings, leaderboard, isHidden, applyOverride } from '../lib/settings';
import { useTheme } from '../lib/theme';
import { SpinWheel, NewsletterSignup, FeedbackForm, FactCards } from '../components/engagement';
import { RecentlyViewed } from '../components/RecentlyViewed';
import ChatBox from '../components/ChatBox';

export default function Home() {
  const { lang, t } = useLang();
  const settings = useSiteSettings();
  const theme = useTheme();
  const sec = settings.sections;
  const tagline = lang === 'en' ? (settings.taglineEn || t.tagline) : (settings.taglineBn || t.tagline);
  // Homepage shows verified posts only — unverified posts live under the
  // /posts Unverified tab and must never be presented as verified.
  const visiblePosts = POSTS.filter((p) => p.verified !== false && !isHidden('posts', p.slug)).map((p) => applyOverride('posts', p));
  const visibleTools = TOOLS.filter((x) => !isHidden('tools', x.slug)).map((x) => applyOverride('tools', x));
  const latest = visiblePosts.slice(0, 4);
  // Homepage "Ajker Tech Khobor": the latest 3 news items by date
  // (breaking first). News has no daily cap, so this always shows the
  // newest stories, whatever the date.
  const latestNews = [...NEWS]
    .filter((n) => !isHidden('news', n.slug))
    .sort((a, b) => {
      if ((b.breaking ? 1 : 0) !== (a.breaking ? 1 : 0)) return (b.breaking ? 1 : 0) - (a.breaking ? 1 : 0);
      return String(b.date).localeCompare(String(a.date));
    })
    .slice(0, 3);
  const editorsPickPost = visiblePosts[0];
  const week = Math.floor(Date.now() / (7 * 86400000));
  const focusPost = visiblePosts.length ? visiblePosts[week % visiblePosts.length] : null;
  const topVisitors = leaderboard().slice(0, 3);
  const stats = [
    { n: visibleTools.length, label: t.statsTools },
    { n: visiblePosts.length, label: t.statsPosts },
    { n: PROMPTS.length, label: t.statsPrompts },
    { n: VIDEO_GUIDES.length, label: t.statsGuides },
    { n: frData.resources.length, label: t.statsFreeResources },
    { n: CATEGORIES.length - 1, label: t.statsCats },
  ];

  if (settings.maintenance) {
    return (
      <section className="hero">
        <h1>{t.maintenanceTitle}</h1>
        <p>{t.adminMaintenanceMsg}</p>
        <p>{t.maintenanceSub}</p>
      </section>
    );
  }

  // Homepage sections render in the order chosen in /nurullahlogin > Theme /
  // Template (theme.sectionOrder); any section missing from the saved
  // order is appended at the end. The weekly focus always follows
  // Today's Pick and the leaderboard always follows the tools directory.
  const order = [...(theme.sectionOrder || [])].filter((k) => SECTION_LIST.includes(k));
  SECTION_LIST.forEach((k) => { if (!order.includes(k)) order.push(k); });

  function block(key) {
    switch (key) {
      case 'hero':
        return sec.hero ? (
          <section className="hero">
            <h1>{pick(lang, SITE.nameBn, SITE.name)}</h1>
            <p>{tagline}</p>
            <p>{t.heroSub}</p>
            <Link href="/tools" className="btn">{t.viewToolsBtn}</Link>
            <Link href="/free-resources" className="btn secondary">{t.viewFreeResourcesBtn}</Link>
            <Link href="/posts" className="btn secondary">{t.todaysPostsBtn}</Link>
          </section>
        ) : null;
      case 'stats':
        return sec.stats ? (
          <section>
            <h2>{t.statsTitle}</h2>
            <div className="stats-grid">
              {stats.map((s) => (
                <div key={s.label} className="stat"><b>{s.n}</b><span>{s.label}</span></div>
              ))}
            </div>
          </section>
        ) : null;
      case 'todaysPick':
        return (
          <>
            {sec.todaysPick && editorsPickPost && (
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
            )}
            {focusPost && focusPost !== editorsPickPost && (
              <section>
                <h2>{t.seasonalTitle}</h2>
                <article className="card">
                  <span className="chip">{catName(focusPost.category, lang)}</span>
                  <span className="chip">{focusPost.source}</span>
                  <h3><Link href={`/posts/${focusPost.slug}`}>{pick(lang, focusPost.titleBn, focusPost.titleEn)}</Link></h3>
                  <p>{pick(lang, focusPost.angleBn, focusPost.angleEn)}</p>
                </article>
              </section>
            )}
          </>
        );
      case 'recent':
        return sec.recent ? (
          <section>
            <h2>{t.recentTitle}</h2>
            <RecentlyViewed />
          </section>
        ) : null;
      case 'latestPosts':
        return sec.latestPosts ? (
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
        ) : null;
      case 'news':
        return sec.news && latestNews.length ? (
          <section>
            <h2>{t.newsToday}</h2>
            <p className="muted">{t.newsTodaySub}</p>
            {latestNews.map((n) => (
              <article key={n.slug} className="card">
                <span className="chip">{newsCatName(n.category, lang)}</span>
                <span className="chip">{n.source}</span>
                <span className="muted">{n.date}</span>
                <span className="muted"> · {fmt(t.newsReadTime, { n: readMinutes(pick(lang, n.bodyBn, n.bodyEn)) })}</span>
                {n.breaking && (
                  <span className="badge breaking">{t.newsBreaking}</span>
                )}
                {n.trending && (
                  <span className="badge trending">{t.newsTrending}</span>
                )}
                {n.verified === false && (
                  <span className="badge unverified">{t.unverifiedBadge}</span>
                )}
                <h3><Link href={`/news/${n.slug}`}>{pick(lang, n.titleBn, n.titleEn)}</Link></h3>
                <p>{pick(lang, n.whyBn, n.whyEn)}</p>
              </article>
            ))}
            <p><Link href="/news" className="btn">{t.newsAllBtn}</Link></p>
          </section>
        ) : null;
      case 'toolsDir':
        return (
          <>
            {sec.toolsDir && (
              <section>
                <h2>{t.toolsDirTitle}</h2>
                <p className="muted">{t.toolsDirSub}</p>
                <div className="tools-grid-list">
                  {visibleTools.slice(0, 4).map((tool) => (
                    <article key={tool.slug} className="card">
                      <h3>{pick(lang, `${tool.nameBn} (${tool.name})`, tool.name)}</h3>
                      <p>{pick(lang, tool.descBn, tool.descEn)}</p>
                      <p className="price">{pick(lang, tool.priceBn, tool.priceEn)}</p>
                    </article>
                  ))}
                </div>
                <p><Link href="/tools" className="btn">{t.allToolsBtn}</Link></p>
              </section>
            )}
            <section>
              <h2>{t.homeLeaderboard}</h2>
              {topVisitors.length === 0 ? (
                <p className="muted">{t.leaderboardEmpty}</p>
              ) : (
                <table className="leaderboard-table">
                  <thead><tr><th>{t.leaderboardRank}</th><th>{t.leaderboardVisitor}</th><th>{t.leaderboardPoints}</th></tr></thead>
                  <tbody>
                    {topVisitors.map((v, i) => (
                      <tr key={v.id}><td>{i + 1}</td><td>{v.name}</td><td>{v.points}</td></tr>
                    ))}
                  </tbody>
                </table>
              )}
              <p><Link href="/leaderboard" className="btn secondary">{t.leaderboardTitle}</Link></p>
            </section>
          </>
        );
      case 'prompts':
        return sec.prompts ? (
          <section>
            <h2>{t.promptsLibTitle}</h2>
            <p>{PROMPTS.length}{t.promptsLibSuffix}</p>
            <p><Link href="/prompts" className="btn">{t.viewPromptsBtn}</Link></p>
          </section>
        ) : null;
      case 'guides':
        return sec.guides ? (
          <section>
            <h2>{t.guidesTitle}</h2>
            <p>{VIDEO_GUIDES.length}{t.guidesSuffix}</p>
            <p><Link href="/video-guides" className="btn">{t.viewGuidesBtn}</Link></p>
          </section>
        ) : null;
      case 'quiz':
        return sec.quiz ? (
          <section>
            <h2>{t.quizTitle}</h2>
            <p>{t.quizHomeSub}</p>
            <p><Link href="/quiz" className="btn">{t.playQuizBtn}</Link></p>
          </section>
        ) : null;
      case 'bundles':
        return sec.bundles ? (
          <>
            <section>
              <h2>{t.bundlesPlansTitle}</h2>
              <p>{t.bundlesPlansSub}</p>
              <p>
                <Link href="/bundles" className="btn">{t.viewBundlesBtn}</Link>
                <Link href="/plans" className="btn secondary">{t.viewPlansBtn}</Link>
              </p>
            </section>
            <section>
              <h2>{t.freeResourcesHomeTitle}</h2>
              <p>{t.freeResourcesHomeSub}</p>
              <p><Link href="/free-resources" className="btn">{t.viewFreeResourcesBtn}</Link></p>
            </section>
          </>
        ) : null;
      case 'group':
        return sec.group ? (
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
        ) : null;
      case 'facts':
        return sec.facts ? (
          <section>
            <h2>{t.factsTitle}</h2>
            <FactCards />
          </section>
        ) : null;
      case 'chat':
        return sec.chat ? (
          <section id="chat">
            <ChatBox />
          </section>
        ) : null;
      case 'spin':
        return sec.spin ? <SpinWheel /> : null;
      case 'newsletter':
        return sec.newsletter ? <NewsletterSignup /> : null;
      case 'feedback':
        return sec.feedback ? <FeedbackForm /> : null;
      default:
        return null;
    }
  }

  return (
    <>
      {order.map((k) => <Fragment key={k}>{block(k)}</Fragment>)}
    </>
  );
}
