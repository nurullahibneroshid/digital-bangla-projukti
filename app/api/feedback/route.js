export async function GET() {
  return Response.json({
    ok: true,
    note: 'Feedback is saved in the visitor browser for now.',
  });
}

export async function POST(req) {
  await req.json().catch(() => ({}));
  return Response.json({
    ok: true,
    saved: false,
    note: 'Feedback is not stored on the server yet — it is saved in the visitor browser for now.',
  });
}
