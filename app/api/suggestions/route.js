import { TOOLS, POSTS } from '../../../lib/data';

export async function GET() {
  return Response.json({
    ok: true,
    tools: TOOLS.slice(0, 3),
    posts: POSTS.slice(0, 3),
  });
}
