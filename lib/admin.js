// Admin panel — v1, local-first.
// Nurullah adds a tool or a post in /nurullahlogin; it is saved in his browser
// (localStorage) and can be exported as JSON to paste into lib/data.js.
// The admin password comes ONLY from the NEXT_PUBLIC_ADMIN_PASSWORD
// environment variable set in Vercel (Production + Preview). There is no
// password stored in this repo — if the variable is unset, no password
// can log in. The full database-backed admin comes once the Neon project
// is wired up (see lib/db.js).
export const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || '';
export const ADMIN_STORAGE_KEY = 'dbp-admin-additions-v1';
