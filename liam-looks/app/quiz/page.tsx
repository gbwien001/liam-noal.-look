'use client';
import { useMemo, useState } from 'react';
import { looks } from '@/data/looks';
import LookCard from '@/components/LookCard';

export default function QuizPage() {
  const [answer, setAnswer] = useState<string | null>(typeof window !== 'undefined' ? localStorage.getItem('persona') : null);

  const recommended = useMemo(() => {
    if (!answer) return [];
    return looks.filter(l => l.persona === (answer as any));
  }, [answer]);

  function choose(p: 'liam'|'noel'|'hybrid') {
    setAnswer(p);
    if (typeof window !== 'undefined') localStorage.setItem('persona', p);
  }

  return (
    <div>
      <h1 className="text-2xl font-semibold">Find My Vibe</h1>
      <p className="mt-2 text-zinc-600 dark:text-zinc-400">Pick the statement that fits you best. We’ll suggest looks.</p>

      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <button className="btn" onClick={() => choose('liam')}>Parka, bold shades, swagger</button>
        <button className="btn" onClick={() => choose('noel')}>Minimal, clean, classic</button>
        <button className="btn" onClick={() => choose('hybrid')}>Bit of both</button>
      </div>

      {answer && (
        <div className="mt-8">
          <h2 className="text-lg font-semibold capitalize">Recommended for: {answer}</h2>
          <div className="mt-3 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recommended.map(l => (<LookCard key={l.slug} look={l} />))}
          </div>
        </div>
      )}
    </div>
  );
}
