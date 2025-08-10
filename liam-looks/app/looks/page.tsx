import { looks } from '@/data/looks';
import LookCard from '@/components/LookCard';

export default function LooksPage() {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">All Looks</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">Browse every curated outfit. Use the Home screen to filter by persona.</p>
      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {looks.map(l => (<LookCard key={l.slug} look={l} />))}
      </div>
    </div>
  );
}
