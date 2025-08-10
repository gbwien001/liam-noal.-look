'use client';
import { useEffect, useState } from 'react';

type Provider = 'google' | 'reddit' | 'shutterstock';

type Candidate = {
  provider: Provider;
  title: string;
  thumbUrl: string;
  pageUrl: string;
  attribution?: string;
  license?: string;
};

export default function SourceSearch() {
  const [provider, setProvider] = useState<Provider>('google');
  const [q, setQ] = useState('dress like liam gallagher');
  const [results, setResults] = useState<Candidate[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run() {
    if (!q) return;
    setLoading(true); setError(null);
    try {
      const res = await fetch(`/api/sources/${provider}?q=${encodeURIComponent(q)}`);
      const data = await res.json();
      setResults(data.results || []);
      if (data.error) setError(data.error);
    } catch (e: any) {
      setError('search_failed');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    run();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [provider]);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 items-center">
        <select value={provider} onChange={e => setProvider(e.target.value as Provider)} className="iconbtn">
          <option value="google">Google Images (CSE)</option>
          <option value="reddit">Reddit (r/oasis)</option>
          <option value="shutterstock">Shutterstock</option>
        </select>
        <input value={q} onChange={e => setQ(e.target.value)} placeholder="Search query" className="iconbtn w-full sm:w-96" />
        <button onClick={run} className="btn">Search</button>
      </div>
      {loading && <p className="text-sm text-zinc-500">Searching…</p>}
      {error && <p className="text-sm text-red-500">Error: {error}</p>}
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {results.map((r, idx) => (
          <li key={idx} className="card overflow-hidden">
            {r.thumbUrl && (
              // Using native img here to avoid Next Image domain restrictions for unknown hosts
              <img src={r.thumbUrl} alt={r.title} className="w-full h-48 object-cover" />
            )}
            <div className="p-4 space-y-2">
              <div className="text-sm font-medium line-clamp-2">{r.title}</div>
              <div className="text-xs text-zinc-500">{r.attribution || r.provider}</div>
              {r.license && <div className="text-xs text-zinc-500">{r.license}</div>}
              <div className="flex gap-2">
                <a className="iconbtn" href={r.pageUrl} target="_blank" rel="noopener noreferrer">Open source</a>
                <button className="iconbtn" onClick={async () => { await navigator.clipboard.writeText(r.thumbUrl); }}>
                  Copy image URL
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="text-xs text-zinc-500">
        Results are for <strong>research & curation</strong>. Validate license/permissions before publishing. For Shutterstock, purchase a license before using non-watermarked assets.
      </div>
    </div>
  );
}
