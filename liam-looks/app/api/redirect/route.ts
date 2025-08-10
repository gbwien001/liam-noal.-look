import { NextRequest, NextResponse } from 'next/server';

function isSafeUrl(url: string) {
  try {
    const u = new URL(url);
    return ['http:', 'https:'].includes(u.protocol);
  } catch {
    return false;
  }
}

export async function GET(req: NextRequest) {
  const to = req.nextUrl.searchParams.get('to') ?? '';
  const look = req.nextUrl.searchParams.get('look') ?? '';
  const id = req.nextUrl.searchParams.get('id') ?? '';

  if (!to) return NextResponse.json({ error: 'Missing to' }, { status: 400 });
  if (!isSafeUrl(to)) return NextResponse.json({ error: 'Invalid url' }, { status: 400 });

  // Basic event log (replace with real analytics or a SaaS endpoint)
  console.log({ type: 'click', at: new Date().toISOString(), to, look, id, ua: req.headers.get('user-agent') });

  return NextResponse.redirect(to, { status: 302 });
}
