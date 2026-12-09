// ViewBeacon — records a page view in this browser only (localStorage
// 'dbp-views-v1'), so the admin dashboard can show the most-viewed pages.
// No data leaves the browser.
'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { recordView } from '../lib/settings';

export default function ViewBeacon() {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname) recordView(pathname);
  }, [pathname]);
  return null;
}
