// Build-time code index for the admin "Site Code" section.
// Run automatically before `next build` (package.json "prebuild") and by
// `node scripts/build-code-index.mjs` directly.
//
// What it does:
// - Walks the project source (app/, components/, lib/, public/ + root config
//   files) and writes a manifest (public/code-index.json) plus one content
//   file per folder (public/code/<folder>.json). The admin panel fetches the
//   manifest first and loads a folder's contents only when that folder is
//   opened, so the whole codebase is never downloaded at once.
// - Binary files (images) are listed with size only — no content.
// - Root files are included too (.gitignore and the three root images, which
//   are byte-identical copies of the public/ assets), so every file a site
//   link points to — and every other tracked repo file — shows in Site Code.
// - NEVER included: node_modules, .next, .git, the generated index itself,
//   lib/admin.js (it holds the admin password constant), any .env* file
//   (including .env.example, which names secret keys), *.pem / *.key /
//   *credentials* files, and package-lock.json.
//   If a file ever looks like it holds a secret, add its path to EXCLUDED.
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'public', 'code');

const TEXT_EXTS = new Set(['.js', '.mjs', '.css', '.json', '.md', '.txt']);
const ROOT_FILES = [
  'package.json', 'next.config.js', 'vercel.json', 'README.md', '.gitignore',
  'scripts/build-code-index.mjs',
  // Root images — byte-identical copies of the public/ assets (OG image,
  // PWA icons, post image). Listed as binary, size only, no content.
  'cover.jpg', 'profile.jpg', 'nano-banana-3-gemini-free-photo-bangla.jpg',
];
const FOLDERS = ['app', 'components', 'lib', 'public'];
// Exact relative paths that must never appear in the index.
const EXCLUDED = new Set([
  'lib/admin.js', // holds the admin password constant
  'public/code-index.json',
  'package-lock.json',
]);
const EXCLUDED_PREFIXES = ['public/code/', '.next/', 'node_modules/', '.git/'];

function isExcluded(rel) {
  if (EXCLUDED.has(rel)) return true;
  if (EXCLUDED_PREFIXES.some((p) => rel.startsWith(p))) return true;
  const base = path.basename(rel);
  if (base.startsWith('.env')) return true; // any .env file
  if (/\.(pem|key)$/i.test(base)) return true;
  if (/credentials/i.test(base)) return true;
  return false;
}

function langOf(rel) {
  if (rel.endsWith('.js') || rel.endsWith('.mjs')) return 'js';
  if (rel.endsWith('.css')) return 'css';
  if (rel.endsWith('.json')) return 'json';
  if (rel.endsWith('.md')) return 'md';
  return 'text';
}

async function walk(dir, relBase, out) {
  let entries;
  try {
    entries = await fs.readdir(dir, { withFileTypes: true });
  } catch {
    return;
  }
  for (const e of entries) {
    const full = path.join(dir, e.name);
    const rel = path.posix.join(relBase, e.name);
    if (isExcluded(rel)) continue;
    if (e.isDirectory()) {
      if (['node_modules', '.next', '.git'].includes(e.name)) continue;
      await walk(full, rel, out);
    } else if (e.isFile()) {
      const stat = await fs.stat(full);
      const ext = path.extname(e.name).toLowerCase();
      // Extensionless files (.gitignore, LICENSE, …) are text; only files
      // with a non-text extension are treated as binary.
      const binary = ext !== '' && !TEXT_EXTS.has(ext);
      let lines = 0;
      let content = null;
      if (!binary) {
        content = await fs.readFile(full, 'utf8');
        lines = content.split('\n').length;
      }
      out.push({ path: rel, size: stat.size, lines, lang: langOf(rel), binary, content });
    }
  }
}

const files = [];
for (const f of ROOT_FILES) {
  const full = path.join(root, f);
  try {
    const stat = await fs.stat(full);
    const ext = path.extname(f).toLowerCase();
    const binary = ext !== '' && !TEXT_EXTS.has(ext);
    const content = binary ? null : await fs.readFile(full, 'utf8');
    files.push({ path: f, size: stat.size, lines: binary ? 0 : content.split('\n').length, lang: langOf(f), binary, content });
  } catch { /* root file missing — skip */ }
}
for (const folder of FOLDERS) {
  await walk(path.join(root, folder), folder, files);
}

files.sort((a, b) => (a.path < b.path ? -1 : 1));
const totalBytes = files.reduce((s, f) => s + f.size, 0);
const generatedAt = new Date().toISOString();

await fs.mkdir(outDir, { recursive: true });
// Manifest: file list only, no contents — fetched first by the admin panel.
const manifest = {
  generatedAt,
  totalFiles: files.length,
  totalBytes,
  excludedNote: 'lib/admin.js and any .env / key files are never included (they may hold secrets).',
  files: files.map(({ path: p, size, lines, lang, binary }) => ({
    path: p,
    folder: p.includes('/') ? p.split('/')[0] : 'root',
    size,
    lines,
    lang,
    binary,
  })),
};
await fs.writeFile(path.join(root, 'public', 'code-index.json'), JSON.stringify(manifest, null, 2));
// Contents, split by top-level folder — loaded on demand per folder.
const byFolder = {};
for (const f of files) {
  const folder = f.path.includes('/') ? f.path.split('/')[0] : 'root';
  (byFolder[folder] ||= []).push(f.binary ? { path: f.path, binary: true, content: null } : { path: f.path, content: f.content });
}
for (const [folder, list] of Object.entries(byFolder)) {
  await fs.writeFile(path.join(outDir, `${folder}.json`), JSON.stringify({ folder, generatedAt, files: list }));
}
console.log(`code-index: ${files.length} files, ${(totalBytes / 1024).toFixed(0)} KB, ${Object.keys(byFolder).length} folders -> public/code-index.json + public/code/*.json`);
