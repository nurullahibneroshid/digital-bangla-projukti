export async function POST(req) {
  await req.json().catch(() => ({}));
  return Response.json({ ok: true });
}
