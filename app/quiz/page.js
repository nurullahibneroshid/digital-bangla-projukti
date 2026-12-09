'use client';
import { useState } from 'react';
import Link from 'next/link';
import { QUIZ } from '../../lib/extra';

export default function QuizPage() {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[idx];

  function pick(i) {
    if (picked !== null) return;
    setPicked(i);
    if (i === q.answer) {
      setScore((s) => s + 1);
      try {
        const cur = Number(localStorage.getItem('dbp-points') || 0);
        localStorage.setItem('dbp-points', String(cur + 10));
      } catch { /* points optional */ }
    }
  }
  function next() {
    if (idx + 1 >= QUIZ.length) setDone(true);
    else { setIdx(idx + 1); setPicked(null); }
  }
  function restart() { setIdx(0); setPicked(null); setScore(0); setDone(false); }

  return (
    <>
      <h1>প্রযুক্তি কুইজ</h1>
      <p className="muted">যাচাই করা ১০টি পোস্ট থেকে ৮টি প্রশ্ন — সঠিক উত্তরে ১০ পয়েন্ট করে। কোনো টাকা বা পুরস্কার নয়, শুধু শেখার পয়েন্ট।</p>
      {done ? (
        <div className="card">
          <h2>শেষ! আপনার স্কোর: {score} / {QUIZ.length}</h2>
          <p>{score === QUIZ.length ? 'দারুণ! সবগুলো সঠিক হয়েছে।' : score >= 5 ? 'ভালো হয়েছে! ভুলগুলো পোস্ট পড়ে শিখে নিন।' : 'আবার চেষ্টা করুন — পোস্টগুলো পড়ে নিলে সহজ হবে।'}</p>
          <p><button className="btn" type="button" onClick={restart}>আবার খেলুন</button></p>
          <p><Link href="/posts" className="btn secondary">পোস্ট পড়ুন</Link></p>
        </div>
      ) : (
        <div className="card">
          <p className="muted">প্রশ্ন {idx + 1} / {QUIZ.length} · স্কোর: {score}</p>
          <h2>{q.qBn}</h2>
          <p className="muted">{q.qEn}</p>
          {q.optionsBn.map((opt, i) => (
            <p key={i}>
              <button
                className="btn secondary"
                type="button"
                onClick={() => pick(i)}
                style={picked === i ? { background: i === q.answer ? '#0e9a8b' : '#c0392b', color: '#fff', borderColor: 'transparent' } : undefined}
              >
                {opt}
              </button>
            </p>
          ))}
          {picked !== null && (
            <>
              <p>{picked === q.answer ? '✅ সঠিক!' : '❌ ভুল হয়েছে।'}</p>
              <p>{q.explainBn}</p>
              <p><button className="btn" type="button" onClick={next}>{idx + 1 >= QUIZ.length ? 'ফলাফল দেখুন' : 'পরের প্রশ্ন'}</button></p>
            </>
          )}
        </div>
      )}
    </>
  );
}
