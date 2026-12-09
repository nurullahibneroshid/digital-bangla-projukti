export async function GET() {
  return Response.json({
    ok: true,
    reviews: [],
    note: 'No published reviews yet.',
  });
}
