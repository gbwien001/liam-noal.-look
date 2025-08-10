import Image from 'next/image';
import Link from 'next/link';
import { Look } from '@/types';

export default function LookCard({ look }: { look: Look }) {
  return (
    <Link href={`/look/${look.slug}`} className="block card overflow-hidden hover:shadow-md transition">
      <div className="relative aspect-[4/3]">
        <Image src={look.coverImage} alt={look.title} fill className="object-cover" />
      </div>
      <div className="p-4">
        <div className="text-xs uppercase tracking-wide text-zinc-500">{look.persona} • {look.era}</div>
        <h3 className="mt-1 text-lg font-semibold">{look.title}</h3>
        <p className="mt-1 text-sm line-clamp-2 text-zinc-600 dark:text-zinc-400">{look.description}</p>
      </div>
    </Link>
  );
}
