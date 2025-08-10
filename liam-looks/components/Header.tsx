'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import BrandBadge from '@/components/BrandBadge';

export default function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-40 backdrop-blur bg-white/70 dark:bg-zinc-950/70 border-b border-zinc-200 dark:border-zinc-800">
      <div className="container flex h-14 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <BrandBadge />
          <Link href="/" className="font-semibold tracking-tight">Liam Looks</Link>
        </div>
        <nav className="flex items-center gap-4 text-sm">
          <Link className={`hover:underline ${pathname==='/'?'font-semibold':''}`} href="/">Home</Link>
          <Link className={`hover:underline ${pathname?.startsWith('/looks')?'font-semibold':''}`} href="/looks">Looks</Link>
          <Link className={`hover:underline ${pathname?.startsWith('/quiz')?'font-semibold':''}`} href="/quiz">Quiz</Link>
          <Link className={`hover:underline ${pathname?.startsWith('/privacy')?'font-semibold':''}`} href="/privacy">Privacy</Link>
        </nav>
      </div>
    </header>
  );
}
