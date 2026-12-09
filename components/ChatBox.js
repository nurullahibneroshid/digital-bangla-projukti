'use client';
import { useEffect, useState } from 'react';
import { useLang } from './LanguageProvider';

const KEY = 'dbp-chat';
const FACEBOOK = 'https://www.facebook.com/profile.php?id=61597072573703';

export default function ChatBox() {
  const { t } = useLang();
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
      <h3>{t.chatTitle}</h3>
      <p className="muted">{t.chatSub} <a href={FACEBOOK} target="_blank" rel="noreferrer">{t.fbPageLink}</a></p>
      <form onSubmit={submit}>
        <label htmlFor="cb-name">{t.yourName}</label>
        <input id="cb-name" value={name} onChange={(e) => setName(e.target.value)} placeholder={t.yourNamePh} required />
        <label htmlFor="cb-msg">{t.messageLabel}</label>
        <textarea id="cb-msg" rows={3} value={text} onChange={(e) => setText(e.target.value)} placeholder={t.messagePh} required />
        <button className="btn" type="submit">{t.sendMsg}</button>
        {sent && <p>{t.thanksChat}</p>}
      </form>
      {messages.length > 0 && (
        <div>
          <h4>{t.yourMessages}</h4>
          {messages.map((m, i) => (
            <p key={i}><strong>{m.name}</strong> <span className="muted">({m.date})</span>: {m.text}</p>
          ))}
        </div>
      )}
    </div>
  );
}
