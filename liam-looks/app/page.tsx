'use client';
import Image from 'next/image';
import { looks } from '@/data/looks';
import LookCard from '@/components/LookCard';

export default function Page() {
  const persona = typeof window !== 'undefined' ? localStorage.getItem('persona') : null;
  const recommended = persona ? looks.filter(l => l.persona === (persona as any)) : [];

  function choose(p: 'liam'|'noel') {
    if (typeof window !== 'undefined') {
      localStorage.setItem('persona', p);
      window.location.reload();
    }
  }

  return (
    <div>
      <section className="mb-8">
        <h1 className="text-3xl font-semibold tracking-tight">Dress like…</h1>
        <p className="mt-2 text-zinc-600 dark:text-zinc-400">Choose a vibe to get curated outfits and shoppable picks.</p>
      </section>

      <div className="grid gap-6 sm:grid-cols-2">
        <button onClick={() => choose('liam')} className="card overflow-hidden text-left hover:shadow-md transition">
          <div className="relative aspect-[3/2]">
            <Image src="/people/liam.jpg" alt="Liam Gallagher thumbnail" fill className="object-cover" />
          </div>
          <div className="p-4">
            <h2 className="text-xl font-semibold">Dress like Liam</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Parka, bold shades, swagger.</p>
          </div>
        </button>
        <button onClick={() => choose('noel')} className="card overflow-hidden text-left hover:shadow-md transition">
          <div className="relative aspect-[3/2]">
            <Image src="/people/noel.jpg" alt="Noel Gallagher thumbnail" fill className="object-cover" />
          </div>
          <div className="p-4">
            <h2 className="text-xl font-semibold">Dress like Noel</h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400">Minimal, clean, classic.</p>
          </div>
        </button>
      </div>

      {recommended.length > 0 && (
        <section className="mt-10">
          <div className="flex items-end justify-between">
            <h3 className="text-2xl font-semibold">Recommended looks</h3>
            <a className="link text-sm" href="/looks">See all looks</a>
          </div>
          <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map(l => (<LookCard key={l.slug} look={l} />))}
          </div>
        </section>
      )}
    </div>
  );
}
