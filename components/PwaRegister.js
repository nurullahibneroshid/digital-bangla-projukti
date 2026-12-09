// Registers the service worker so visitors can "Add to Home Screen".
// Runs once per page load; failures are silent (the site works fine
// without the service worker).
'use client';

import { useEffect } from 'react';

export default function PwaRegister() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('serviceWorker' in navigator)) return;
    navigator.serviceWorker.register('/sw.js').catch(() => {});
  }, []);
  return null;
}
