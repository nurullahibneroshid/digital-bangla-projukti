import { NextResponse } from 'next/server';

// Newsletter / feedback — accepted and acknowledged here. There is no
// server-side list yet (no Neon project); the browser also saves the
// submission locally. Once Neon is wired up, this is where rows are inserted.
export async function POST(req) {
  try {
    const body = await req.json().catch(() => ({}));
    if (body.email && !String(body.email).includes('@')) {
      return NextResponse.json({ ok: false, error: 'ভুল ইমেইল।' }, { status: 400 });
    }
    return NextResponse.json({ ok: true, stored: 'browser-only' });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}
