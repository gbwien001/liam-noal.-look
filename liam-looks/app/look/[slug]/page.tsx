import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { looks } from '@/data/looks';
import LookDetail from '@/components/LookDetail';

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const look = looks.find(l => l.slug === params.slug);
  if (!look) return {};
  return {
    title: `${look.title} — Liam Looks`,
    description: look.description,
    openGraph: {
      title: look.title,
      description: look.description,
      images: [{ url: look.coverImage }],
    },
  };
}

export default function LookPage({ params }: { params: { slug: string } }) {
  const look = looks.find(l => l.slug === params.slug);
  if (!look) return notFound();
  return <LookDetail look={look} />;
}
