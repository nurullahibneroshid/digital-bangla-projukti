'use client';
import { useEffect, useState } from 'react';

const KEY = 'dbp-chat';
const FACEBOOK = 'https://www.facebook.com/profile.php?id=61597072573703';

export default function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      setMessages(JSON.parse(localStorage.getItem(KEY) || '[]'));
      setName(localStorage.getItem('dbp-profile') || '');
    } catch { /* empty */ }
  }, []);

  function submit(e) {
    e.preventDefault();
    if (!name.trim() || !text.trim()) return;
    const next = [
      ...messages,
      { name: name.trim(), text: text.trim(), date: new Date().toISOString().slice(0, 10) },
    ];
    setMessages(next);
    try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setText('');
    setSent(true);
  }

  return (
    <div className="card">
      <h3>আমাদের সঙ্গে কথা বলুন</h3>
      <p className="muted">আপনার বার্তাটি এই ব্রাউজারে সংরক্ষিত হয়। মালিক ফেসবুক পেজে উত্তর দেন — <a href={FACEBOOK} target="_blank" rel="noreferrer">ফেসবুক পেজে যান</a>।</p>
      <form onSubmit={submit}>
        <label htmlFor="cb-name">আপনার নাম</label>
        <input id="cb-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="আপনার নাম" required />
        <label htmlFor="cb-msg">বার্তা</label>
        <textarea id="cb-msg" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder="আপনার বার্তা লিখুন…" required />
        <button className="btn" type="submit">বার্তা পাঠান</button>
        {sent && <p>ধন্যবাদ! বার্তাটি সংরক্ষিত হয়েছে — দ্রুত উত্তরের জন্য ফেসবুক পেজে মেসেজ করুন।</p>}
      </form>
      {messages.length > 0 && (
        <div>
          <h4>আপনার বার্তাগুলো</h4>
          {messages.map((m, i) => (
            <p key={i}><strong>{m.name}</strong> <span className="muted">({m.date})</span>: {m.text}</p>
          ))}
        </div>
      )}
    </div>
  );
}
