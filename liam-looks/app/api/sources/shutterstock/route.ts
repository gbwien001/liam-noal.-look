import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing q' }, { status: 400 });
  try {
    const id = process.env.SHUTTERSTOCK_CLIENT_ID;
    const secret = process.env.SHUTTERSTOCK_CLIENT_SECRET;
    if (!id || !secret) return NextResponse.json({ results: [], error: 'missing_shutterstock_keys' });
    const creds = Buffer.from(`${id}:${secret}`).toString('base64');
    const url = new URL('https://api.shutterstock.com/v2/images/search');
    url.searchParams.set('query', q);
    url.searchParams.set('per_page', '12');
    const res = await fetch(url.toString(), { headers: { Authorization: `Basic ${creds}` }, cache: 'no-store' });
    if (!res.ok) return NextResponse.json({ results: [], error: 'shutterstock_search_failed' });
    const data = await res.json();
    const imgs: any[] = data?.data || [];
    const results = imgs.map((img: any) => ({
      provider: 'shutterstock',
      title: img.description || `Shutterstock #${img.id}`,
      thumbUrl: img.assets?.preview?.url || img.assets?.small_thumb?.url || '',
      pageUrl: `https://www.shutterstock.com/image-photo/${img.id}`,
      attribution: '© Shutterstock',
      license: 'Preview only — license required for use',
    })).filter((x: any) => x.thumbUrl);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [], error: 'shutterstock_search_failed' });
  }
}
