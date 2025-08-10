'use client';
import { useEffect, useState } from 'react';

/**
 * BrandBadge conditionally shows a user-supplied Oasis wordmark if present at /public/brand/oasis-wordmark.svg.
 * If the asset is missing or fails to load, it quietly renders nothing.
 */
export default function BrandBadge() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch('/brand/oasis-wordmark.svg', { method: 'HEAD' });
        if (!cancelled && res.ok) setShow(true);
      } catch { /* no-op */ }
    })();
    return () => { cancelled = true; };
  }, []);

  if (!show) return null;

  return (
    <img
      src="/brand/oasis-wordmark.svg"
      alt="Oasis wordmark (PD‑textlogo; may be a trademark — identification only)"
      className="h-6 w-auto object-contain"
      height={24}
      title="Oasis wordmark (source: Wikimedia Commons; PD‑textlogo). Trademark rights may apply."
    />
  );
}
