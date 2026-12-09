import { POSTS } from '../../../lib/data';

export async function GET() {
  return Response.json({ ok: true, posts: POSTS });
}
