'use client';
import Image from 'next/image';

export default function PersonaSelect({ onChoose }: { onChoose: (p: 'liam'|'noel') => void }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <button onClick={() => onChoose('liam')} className="card overflow-hidden text-left hover:shadow-md transition">
        <div className="relative aspect-[3/2]">
          <Image src="/people/liam.jpg" alt="Liam Gallagher thumbnail" fill className="object-cover" />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-semibold">Dress like Liam</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Parka, bold shades, swagger.</p>
        </div>
      </button>
      <button onClick={() => onChoose('noel')} className="card overflow-hidden text-left hover:shadow-md transition">
        <div className="relative aspect-[3/2]">
          <Image src="/people/noel.jpg" alt="Noel Gallagher thumbnail" fill className="object-cover" />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-semibold">Dress like Noel</h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Minimal, clean, classic.</p>
        </div>
      </button>
    </div>
  );
}
