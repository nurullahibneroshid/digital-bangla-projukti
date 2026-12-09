// Recently viewed (client-only: reads localStorage after mount).
'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { readRecent, recordRecent } from '../lib/recent';

export function RecentlyViewed() {
  const [items, setItems] = useState([]);
  useEffect(() => { setItems(readRecent()); }, []);
  if (!items.length) return <p className="muted">এখনো কিছু দেখা হয়নি — টুল বা পোস্ট খুললে এখানে দেখা যাবে।</p>;
  return (
    <ul>
      {items.map((it) => (
        <li key={it.href}><Link href={it.href}>{it.title}</Link></li>
      ))}
    </ul>
  );
}

// Records one view on mount (render inside a post/tool detail page).
export function RecordRecent({ item }) {
  useEffect(() => {
    recordRecent(item);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return null;
}
