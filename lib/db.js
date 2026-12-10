// Neon (Postgres) access for Digital Bangla Projukti.
// Works exactly like the Tahnur Nuraiz site: if DATABASE_URL is not set
// (local build, or before the Neon project exists), every function falls
// back to the static seed data in lib/data.js and the build never fails.
// The Neon project lives under the FoxWorldWide org (f0xw0rldwides@gmail.com).
// Set DATABASE_URL in the Vercel project env vars — never in the repo.
import { POSTS, NEWS } from './data';

let sql = null;
async function getSql() {
  if (sql) return sql;
  if (!process.env.DATABASE_URL) return null;
  try {
    const mod = await import('@vercel/postgres');
    sql = mod.sql;
    return sql;
  } catch {
    return null;
  }
}

// Posts stored in Neon (table `posts`) win over the static seed when the
// database is reachable; otherwise the verified seed posts are used.
export async function getPosts() {
  try {
    const client = await getSql();
    if (!client) return POSTS;
    const { rows } = await client`SELECT * FROM posts ORDER BY date DESC`;
    if (!rows || rows.length === 0) return POSTS;
    return rows.map((r) => ({
      slug: r.slug,
      date: r.date,
      category: r.category,
      source: r.source,
      url: r.url,
      // A post is verified unless the row says verified = false, so rows
      // written before the verified column existed stay verified.
      verified: r.verified !== false && r.verified !== 'false',
      verifyNote: r.verify_note || null,
      priceBn: r.price_bn,
      priceEn: r.price_en,
      titleBn: r.title_bn,
      titleEn: r.title_en,
      titleBl: r.title_bl,
      bodyBn: r.body_bn,
      bodyEn: r.body_en,
      bodyBl: r.body_bl,
      angleBn: r.angle_bn,
      angleEn: r.angle_en,
    }));
  } catch {
    return POSTS;
  }
}

// News stored in Neon (table `news`) win over the static seed when the
// database is reachable; otherwise the seed NEWS in lib/data.js are used.
// No daily cap — the table can hold as many items as are found.
export async function getNews() {
  try {
    const client = await getSql();
    if (!client) return NEWS;
    const { rows } = await client`SELECT * FROM news ORDER BY date DESC`;
    if (!rows || rows.length === 0) return NEWS;
    return rows.map((r) => ({
      slug: r.slug,
      date: r.date,
      category: r.category,
      source: r.source,
      url: r.url,
      verified: r.verified !== false && r.verified !== 'false',
      verifyNote: r.verify_note || null,
      breaking: r.breaking === true || r.breaking === 'true',
      trending: r.trending === true || r.trending === 'true',
      titleBn: r.title_bn,
      titleEn: r.title_en,
      titleBl: r.title_bl,
      bodyBn: r.body_bn,
      bodyEn: r.body_en,
      bodyBl: r.body_bl,
      whyBn: r.why_bn,
      whyEn: r.why_en,
    }));
  } catch {
    return NEWS;
  }
}
//   CREATE TABLE IF NOT EXISTS posts (
//     slug TEXT PRIMARY KEY, date TEXT, category TEXT, source TEXT, url TEXT,
//     verified BOOLEAN DEFAULT TRUE, verify_note TEXT,
//     price_bn TEXT, price_en TEXT, title_bn TEXT, title_en TEXT, title_bl TEXT,
//     body_bn TEXT, body_en TEXT, body_bl TEXT, angle_bn TEXT, angle_en TEXT
//   );
//   CREATE TABLE IF NOT EXISTS news (
//     slug TEXT PRIMARY KEY, date TEXT, category TEXT, source TEXT, url TEXT,
//     verified BOOLEAN DEFAULT TRUE, verify_note TEXT,
//     breaking BOOLEAN DEFAULT FALSE, trending BOOLEAN DEFAULT FALSE,
//     title_bn TEXT, title_en TEXT, title_bl TEXT,
//     body_bn TEXT, body_en TEXT, body_bl TEXT, why_bn TEXT, why_en TEXT
//   );
//   CREATE TABLE IF NOT EXISTS tools (
//     slug TEXT PRIMARY KEY, name TEXT, name_bn TEXT, category TEXT,
//     maker TEXT, price_bn TEXT, price_en TEXT, url TEXT,
//     desc_bn TEXT, desc_en TEXT, post_slug TEXT
//   );
export async function dbReady() {
  const client = await getSql();
  if (!client) return false;
  try {
    await client`SELECT 1`;
    return true;
  } catch {
    return false;
  }
}
