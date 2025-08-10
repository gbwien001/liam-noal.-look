'use client';
import { useEffect, useState } from 'react';

export default function CMPBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const v = typeof window !== 'undefined' ? localStorage.getItem('consent') : 'granted';
    if (!v) setVisible(true);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-x-0 bottom-0 z-50">
      <div className="container">
        <div className="card p-4 flex flex-col md:flex-row items-start md:items-center gap-3">
          <p className="text-sm">
            We use cookies for basic site functionality and affiliate tracking. See our{' '}
            <a className="link" href="/privacy">Privacy</a>.
          </p>
          <div className="ml-auto flex gap-2">
            <button className="btn" onClick={() => { localStorage.setItem('consent', 'granted'); setVisible(false); }}>Accept</button>
            <button className="btn" onClick={() => { localStorage.setItem('consent', 'denied'); setVisible(false); }}>Decline</button>
          </div>
        </div>
      </div>
    </div>
  );
}
