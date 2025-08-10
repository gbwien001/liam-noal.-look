import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing q' }, { status: 400 });
  try {
    const cx = process.env.GOOGLE_CSE_ID;
    const key = process.env.GOOGLE_API_KEY;
    if (!cx || !key) return NextResponse.json({ results: [], error: 'missing_google_keys' });
    const url = new URL('https://www.googleapis.com/customsearch/v1');
    url.searchParams.set('key', String(key));
    url.searchParams.set('cx', String(cx));
    url.searchParams.set('q', q);
    url.searchParams.set('searchType', 'image');
    url.searchParams.set('num', '10');
    const res = await fetch(url.toString(), { cache: 'no-store' });
    if (!res.ok) return NextResponse.json({ results: [], error: 'google_search_failed' });
    const data: any = await res.json();
    const items = (data.items || []) as any[];
    const results = items.map((it) => ({
      provider: 'google',
      title: it.title,
      thumbUrl: it.link,
      pageUrl: it.image?.contextLink || it.image?.source || it.link,
      attribution: it.displayLink,
      license: 'Check source site; Google CSE does not grant rights.',
    }));
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [], error: 'google_search_failed' });
  }
}
