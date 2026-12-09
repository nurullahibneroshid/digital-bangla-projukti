'use client';
import { useState } from 'react';
import Link from 'next/link';
import { QUIZ } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt } from '../../lib/i18n';

export default function QuizPage() {
  const { lang, t } = useLang();
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[idx];
  const options = pick(lang, q.optionsBn, q.optionsEn);

  function choose(i) {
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
      <h1>{t.quizPageTitle}</h1>
      <p className="muted">{t.quizPageSub}</p>
      {done ? (
        <div className="card">
          <h2>{t.quizDone} {score} / {QUIZ.length}</h2>
          <p>{score === QUIZ.length ? t.quizPerfect : score >= 5 ? t.quizGood : t.quizRetry}</p>
          <p><button className="btn" type="button" onClick={restart}>{t.playAgain}</button></p>
          <p><Link href="/posts" className="btn secondary">{t.readPostsBtn}</Link></p>
        </div>
      ) : (
        <div className="card">
          <p className="muted">{fmt(t.questionOf, { n: idx + 1, m: QUIZ.length, s: score })}</p>
          <h2>{pick(lang, q.qBn, q.qEn)}</h2>
          {options.map((opt, i) => (
            <p key={i}>
              <button
                className="btn secondary"
                type="button"
                onClick={() => choose(i)}
                style={picked === i ? { background: i === q.answer ? '#0e9a8b' : '#c0392b', color: '#fff', borderColor: 'transparent' } : undefined}
              >
                {opt}
              </button>
            </p>
          ))}
          {picked !== null && (
            <>
              <p>{picked === q.answer ? t.correct : t.wrong}</p>
              <p>{pick(lang, q.explainBn, q.explainEn)}</p>
              <p><button className="btn" type="button" onClick={next}>{idx + 1 >= QUIZ.length ? t.seeResult : t.nextQ}</button></p>
            </>
          )}
        </div>
      )}
    </>
  );
}
