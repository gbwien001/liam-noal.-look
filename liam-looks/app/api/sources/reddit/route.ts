import { NextRequest, NextResponse } from 'next/server';

async function getRedditToken() {
  const id = process.env.REDDIT_CLIENT_ID as string | undefined;
  const secret = process.env.REDDIT_CLIENT_SECRET as string | undefined;
  const ua = process.env.REDDIT_USER_AGENT || 'britpop-looks/0.1';
  if (!id || !secret) return null;
  const creds = Buffer.from(`${id}:${secret}`).toString('base64');
  const res = await fetch('https://www.reddit.com/api/v1/access_token', {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${creds}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': ua as string,
    },
    body: new URLSearchParams({ grant_type: 'client_credentials' }),
  });
  if (!res.ok) return null;
  const data = await res.json();
  return data.access_token as string;
}

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') || '';
  if (!q) return NextResponse.json({ error: 'Missing q' }, { status: 400 });
  try {
    const token = await getRedditToken();
    const ua = process.env.REDDIT_USER_AGENT || 'britpop-looks/0.1';
    if (!token) return NextResponse.json({ results: [], error: 'missing_reddit_keys' });
    const url = new URL('https://oauth.reddit.com/r/oasis/search');
    url.searchParams.set('q', q);
    url.searchParams.set('limit', '10');
    url.searchParams.set('sort', 'relevance');
    url.searchParams.set('restrict_sr', 'true');
    const res = await fetch(url.toString(), { headers: { Authorization: `Bearer ${token}`, 'User-Agent': ua as string }, cache: 'no-store' });
    if (!res.ok) return NextResponse.json({ results: [], error: 'reddit_search_failed' });
    const data = await res.json();
    const children: any[] = data?.data?.children || [];
    const results = children.map((c) => {
      const p = c.data;
      const thumb = p.thumbnail && p.thumbnail.startsWith('http') ? p.thumbnail : (p.url_overridden_by_dest || '');
      return {
        provider: 'reddit',
        title: p.title,
        thumbUrl: thumb,
        pageUrl: `https://www.reddit.com${p.permalink}`,
        attribution: `u/${p.author}`,
        license: 'Reddit user content — respect Reddit API Terms & author rights',
      };
    }).filter((x: any) => x.thumbUrl);
    return NextResponse.json({ results });
  } catch {
    return NextResponse.json({ results: [], error: 'reddit_search_failed' });
  }
}
