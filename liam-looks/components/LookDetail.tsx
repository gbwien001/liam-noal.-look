'use client';
import Image from 'next/image';
import { Look } from '@/types';
import SocialShare from '@/components/SocialShare';
import { useEffect, useState } from 'react';

export default function LookDetail({ look }: { look: Look }) {
  const primary = look.items.filter(i => i.tier === 'primary');
  const budget = look.items.filter(i => i.tier === 'budget');
  const [shareUrl, setShareUrl] = useState<string>('');

  useEffect(() => {
    if (typeof window !== 'undefined') {
      setShareUrl(window.location.href);
    }
  }, []);

  function shopHref(url: string, id: string) {
    const params = new URLSearchParams({ to: url, look: look.slug, id });
    return `/api/redirect?${params.toString()}`;
  }

  return (
    <div className="grid md:grid-cols-5 gap-8">
      <div className="md:col-span-2 card overflow-hidden">
        <div className="relative aspect-[4/5]">
          <Image src={look.coverImage} alt={look.title} fill className="object-cover" />
        </div>
      </div>
      <div className="md:col-span-3">
        <h1 className="text-2xl font-semibold">{look.title}</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">{look.description}</p>

        <SocialShare title={look.title} url={shareUrl} />

        {primary.length > 0 && (
          <section className="mt-6">
            <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-500">Primary Picks</h2>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2">
              {primary.map(p => (
                <li key={p.id} className="card overflow-hidden">
                  <div className="relative aspect-video">
                    <Image src={p.image} alt={p.name} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-zinc-500">{p.brand ?? '—'}{p.price ? ` • ${p.price} ${p.currency ?? ''}` : ''}</div>
                    <a className="btn mt-3 w-full" href={shopHref(p.affiliateUrl, p.id)}>Shop</a>
                    {p.imageCredit && (
                      <p className="mt-2 text-xs text-zinc-500">Image: {p.imageCredit}{p.imageLicense ? ` • ${p.imageLicense}` : ''}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {budget.length > 0 && (
          <section className="mt-8">
            <h2 className="text-sm font-semibold tracking-wide uppercase text-zinc-500">Budget Alternatives</h2>
            <ul className="mt-3 grid gap-4 sm:grid-cols-2">
              {budget.map(p => (
                <li key={p.id} className="card overflow-hidden">
                  <div className="relative aspect-video">
                    <Image src={p.image} alt={p.name} fill className="object-cover" />
                  </div>
                  <div className="p-4">
                    <div className="font-medium">{p.name}</div>
                    <div className="text-sm text-zinc-500">{p.brand ?? '—'}{p.price ? ` • ${p.price} ${p.currency ?? ''}` : ''}</div>
                    <a className="btn mt-3 w-full" href={shopHref(p.affiliateUrl, p.id)}>Shop</a>
                    {p.imageCredit && (
                      <p className="mt-2 text-xs text-zinc-500">Image: {p.imageCredit}{p.imageLicense ? ` • ${p.imageLicense}` : ''}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}

        {look.sources && look.sources.length > 0 && (
          <section className="mt-10">
            <h3 className="text-sm font-semibold uppercase text-zinc-500">References</h3>
            <ul className="mt-2 list-disc pl-5 text-sm">
              {look.sources.map((s, i) => (
                <li key={i}>
                  <a className="link" href={s.url} target="_blank" rel="noopener noreferrer">{s.title}</a>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
