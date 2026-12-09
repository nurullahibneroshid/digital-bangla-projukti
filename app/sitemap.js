import { SITE, POSTS, TOOLS } from '../lib/data';

export default function sitemap() {
  const base = SITE.url;
  const pages = ['', '/tools', '/free-resources', '/posts', '/prompts', '/video-guides', '/about', '/quiz', '/bundles', '/plans', '/points', '/group', '/events', '/track', '/story', '/privacy', '/terms'];
  const routes = pages.map((p) => ({ url: `${base}${p}`, lastModified: new Date('2026-12-09') }));
  const postRoutes = POSTS.map((p) => ({ url: `${base}/posts/${p.slug}`, lastModified: new Date(p.date) }));
  return [...routes, ...postRoutes];
}
