import { TOOLS } from '../../../lib/data';

export async function GET() {
  return Response.json({ ok: true, tools: TOOLS });
}
