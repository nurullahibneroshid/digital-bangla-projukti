# Digital Bangla Projukti — ডিজিটাল বাংলা প্রযুক্তি

Bangla technology education site: verified tool posts, a searchable tool
directory (mood + voice search, favourites, suggestions), a prompt library,
video guides, a quiz game, tool bundles, 7-day learning plans, points,
group learning, workshop registration, progress tracker, spin wheel,
newsletter, feedback, fact cards, story/privacy/terms, sitemap and an admin panel.
Next.js 16 + React 19, Neon (Postgres) + Vercel.

- Live site (intended): https://digitalbanglaprojukti.vercel.app
- Facebook Page: https://www.facebook.com/profile.php?id=61597072573703
  (Digital Bangla Projukti, category Education)

## Accounts

- GitHub: `nurullahibneroshid/digital-bangla-projukti` (same account as Tahnur Nuraiz)
- Vercel: **f0xw0rldwides@gmail.com** — account `f0xw0rldwides-3248`
- Neon: **f0xw0rldwides@gmail.com** — org FoxWorldWide (Free)
- Do NOT use Tahnurnuraiz@gmail.com for Vercel/Neon — it has no Vercel account.
- Do NOT touch the Tahnur Nuraiz Vercel project or its Neon database.

## Content rule

Seed content is ONLY the 10 items that passed the 5-check verification on
9 Dec 2026 (`~/workspace/research_notes/todays-11-ai-posts-verify-20261209-0157/report.md`).
World Labs Atlas FAILED verification and must not be added. No invented
tools, prices or posts. Every post is trilingual: solid Bangla first, then
English, then Banglish.

## Free Resources (`/free-resources`)

A legal-only directory of free things — the site's answer to link-list
sites like FMHY, built 10 Dec 2026 without copying any of their content.
Data lives in `lib/free-resources.json`: 12 categories, 95 entries.
RULE (hard): every entry must be a well-known, genuine, official site —
an official free tier, an established open-source project, a public-domain
library, or an official free course. No pirate streaming/download/torrent
sites, no Z-Library / Anna's Archive / LibGen, no cracked software, no
"free premium" tricks, no lesser-known site whose free/legal status needs
debate — when in doubt, leave it out. The Torrenting category was dropped
entirely. Every URL was verified 10 Dec 2026 (81 returned HTTP 200; the
rest are bot-protected official domains confirmed by browser fetch or
search). Each entry is trilingual (Bangla, English, Banglish) with a
"Free" or "Free tier" label. Linked from the homepage, the drawer and
the sitemap, and included in global search.

## Run locally

```sh
npm install
npm run dev
```

## Deploy

1. Create the Neon project under the FoxWorldWide org (console.neon.tech),
   copy its connection string.
2. Import this repo in Vercel under `f0xw0rldwides-3248`, set env var
   `DATABASE_URL` to the Neon connection string, and deploy.
3. Optional: run the `CREATE TABLE` statements in `lib/db.js` once, then
   posts/tools can live in Neon; until then the site uses the verified
   static seed in `lib/data.js` and builds fine with no database.

## Admin

`/admin` — password is set in `lib/admin.js` (change the default there).
Additions are saved in the browser and exported as JSON to paste into
`lib/data.js`. The database-backed admin comes after the Neon wiring.
