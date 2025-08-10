import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CMPBanner from '@/components/CMPBanner';

export const metadata: Metadata = {
  title: 'Liam Looks — Get the Liam/Noel Inspired Fit',
  description: 'Outfits curated in the style of Liam and Noel Gallagher. Shop primary picks and budget alternatives. Not affiliated.',
  openGraph: {
    title: 'Liam Looks',
    description: 'Get the look — Liam/Noel inspired outfits',
    type: 'website',
  },
  metadataBase: new URL('https://example.com'), // TODO: set to your deployed domain for accurate OG URLs
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Header />
        <main className="container py-8">{children}</main>
        <Footer />
        <CMPBanner />
      </body>
    </html>
  );
}
