'use client';
import { useEffect, useState } from 'react';
import { POINT_RULES } from '../../lib/extra';

export default function PointsPage() {
  const [points, setPoints] = useState(0);
  useEffect(() => {
    const read = () => setPoints(Number(localStorage.getItem('dbp-points') || 0));
    read();
    window.addEventListener('dbp-points-changed', read);
    return () => window.removeEventListener('dbp-points-changed', read);
  }, []);
  return (
    <>
      <h1>পয়েন্ট ও পুরস্কার</h1>
      <p>আপনার পয়েন্ট (এই ব্রাউজারে): <strong>{points}</strong></p>
      <h2>পয়েন্ট পাওয়ার নিয়ম</h2>
      <ul>
        {POINT_RULES.map((r, i) => (
          <li key={i}>{r.actionBn} ({r.actionEn}) — {r.points} পয়েন্ট</li>
        ))}
      </ul>
      <div className="card">
        <h2>দোকান</h2>
        <p>
          এখানে এখনো কেনার মতো কোনো জিনিস নেই — পয়েন্ট দিয়ে কিছু কেনা যায় না। কোনো আসল
          পুরস্কার বা ছাড় দেওয়ার কথা বলা হয় না। নতুন কিছু এলে এখানেই জানানো হবে।
        </p>
      </div>
    </>
  );
}
