'use client';
import { useEffect, useState } from 'react';

export default function EventsPage() {
  const [name, setName] = useState('');
  const [done, setDone] = useState(false);
  const [regs, setRegs] = useState([]);
  useEffect(() => {
    try { setRegs(JSON.parse(localStorage.getItem('dbp-events') || '[]')); } catch { /* empty */ }
  }, []);
  function register(e) {
    e.preventDefault();
    if (!name.trim()) return;
    const next = [{ name: name.trim(), date: new Date().toISOString().slice(0, 10) }, ...regs];
    setRegs(next);
    localStorage.setItem('dbp-events', JSON.stringify(next));
    setDone(true);
  }
  return (
    <>
      <h1>ওয়ার্কশপ ও অনুষ্ঠান</h1>
      <div className="card">
        <h2>আসন্ন ওয়ার্কশপ</h2>
        <p>এই মুহূর্তে কোনো নির্ধারিত ওয়ার্কশপ নেই। তারিখ ঠিক হলে এখানে ও ফেসবুক পেজে জানানো হবে — কোনো তারিখ বানিয়ে দেওয়া হয়নি।</p>
      </div>
      <form className="card" onSubmit={register}>
        <h2>আগ্রহ জানান</h2>
        <p className="muted">পরের ওয়ার্কশপের খবর পেতে নাম লিখে রাখুন — এটি শুধু আপনার ব্রাউজারে থাকে।</p>
        <label htmlFor="ev-name">আপনার নাম</label>
        <input id="ev-name" value={name} onChange={(e) => setName(e.target.value)} />
        <button className="btn" type="submit">আগ্রহ জানান</button>
      </form>
      {done && <p>ধন্যবাদ! আপনার আগ্রহ সংরক্ষিত হয়েছে।</p>}
      {regs.length > 0 && <p className="muted">আগ্রহ জানিয়েছেন: {regs.length} জন (এই ব্রাউজারে)।</p>}
    </>
  );
}
