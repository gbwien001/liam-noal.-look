import SourceSearch from '@/components/SourceSearch';

export const metadata = {
  title: 'Sources — Admin',
  robots: { index: false, follow: false },
};

export default function AdminSourcesPage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold">Content Sourcing (Admin)</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">
        Use official APIs to discover references for outfits. Do not scrape HTML pages. Always check licensing/permissions.
      </p>
      <div className="mt-6">
        <SourceSearch />
      </div>
    </div>
  );
}
