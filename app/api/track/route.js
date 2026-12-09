import { POSTS, TOOLS } from '../../../lib/data';

export async function GET() {
  return Response.json({
    ok: true,
    total_posts: POSTS.length,
    total_tools: TOOLS.length,
  });
}
