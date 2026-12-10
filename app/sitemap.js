import { SITE, POSTS, NEWS, TOOLS } from '../lib/data';

export default function sitemap() {
  const base = SITE.url;
  const pages = ['', '/tools', '/free-resources', '/posts', '/news', '/prompts', '/video-guides', '/about', '/quiz', '/bundles', '/plans', '/points', '/group', '/events', '/track', '/story', '/privacy', '/terms'];
  const routes = pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date('2026-12-09') }));
  const postRoutes = POSTS.map((p) => ({ url: `${base}/posts/${p.slug}`, lastModified: new Date(p.date) }));
  const newsRoutes = NEWS.map((n) => ({ url: `${base}/news/${n.slug}`, lastModified: new Date(n.date) }));
  return [...routes, ...postRoutes, ...newsRoutes];
}
