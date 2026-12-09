import { POSTS, TOOLS, PROMPTS } from '../../../lib/data';

export async function GET(req) {
  const q = (new URL(req.url).searchParams.get('q') || '').trim().toLowerCase();
  if (!q) {
    return Response.json({ ok: true, posts: [], tools: [], prompts: [] });
  }
  const haystack = (values) =>
    values
      .filter(Boolean)
      .map((v) => String(v).toLowerCase())
      .some((v) => v.includes(q));
  const posts = POSTS.filter((p) =>
    haystack([p.titleBn, p.titleEn, p.titleBl, p.category, p.source])
  );
  const tools = TOOLS.filter((t) =>
    haystack([t.name, t.nameBn, t.category, t.maker])
  );
  const prompts = PROMPTS.filter((p) =>
    haystack([p.titleBn, p.titleEn, p.tool, p.slug])
  );
  return Response.json({ ok: true, posts, tools, prompts });
}
