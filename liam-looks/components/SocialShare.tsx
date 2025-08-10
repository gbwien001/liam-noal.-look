'use client';
import { useState } from 'react';

export default function SocialShare({ title, url }: { title: string; url: string }) {
  const [copied, setCopied] = useState(false);
  const shareUrl = url || (typeof window !== 'undefined' ? window.location.href : '');

  async function doShare() {
    try {
      if (navigator.share) {
        await navigator.share({ title, url: shareUrl });
      } else {
        await navigator.clipboard.writeText(shareUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
      }
    } catch {/* cancelled */}
  }

  const fbHref = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      <button className="iconbtn" onClick={doShare}>
        <span>Share</span>
      </button>
      <a className="iconbtn" href={fbHref} target="_blank" rel="noopener noreferrer">Share on Facebook</a>
      <button className="iconbtn" onClick={async () => { await navigator.clipboard.writeText(shareUrl); setCopied(true); setTimeout(()=>setCopied(false),1500); }}>
        {copied ? 'Copied!' : 'Copy Link'}
      </button>
      {/* Instagram: no official web share. Users can paste the copied link into bio/stories; ensure OG tags are set for previews. */}
    </div>
  );
}
