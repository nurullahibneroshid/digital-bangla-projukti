'use client';
import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { QUIZ } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt } from '../../lib/i18n';
import {
  loadScores, recordQuizScore, loadStreak, updateStreak,
  quizTitleFor, loadShop, saveShop, getPoints, addPoints,
  syncVisitorPoints, syncVisitorQuizBest, useSiteSettings,
} from '../../lib/settings';

// Daily quiz: the same 3 questions for everyone on a given date,
// picked deterministically from the date so it changes daily.
function dailyQuestions() {
  const d = new Date();
  let seed = d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate();
  const idxs = QUIZ.map((_, i) => i);
  for (let i = idxs.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [idxs[i], idxs[j]] = [idxs[j], idxs[i]];
  }
  return idxs.slice(0, 3).map((i) => QUIZ[i]);
}

export default function QuizPage() {
  const { lang, t } = useLang();
  const settings = useSiteSettings();
  const [mode, setMode] = useState('full');
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);
  const [streak, setStreak] = useState({ lastDate: '', streak: 0 });
  const [best, setBest] = useState(null);
  const [points, setPoints] = useState(0);
  const [shop, setShop] = useState({ hints: 0, skips: 0 });
  const [hiddenOpts, setHiddenOpts] = useState([]);
  const [note, setNote] = useState('');
  const [scores, setScores] = useState([]);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => (mode === 'daily' ? dailyQuestions() : QUIZ), [mode]);
  const q = questions[idx];
  const options = q ? pick(lang, q.optionsBn, q.optionsEn) : [];

  useEffect(() => {
    setStreak(updateStreak());
    try {
      const b = localStorage.getItem('dbp-quiz-best');
      setBest(b === null || b === '' ? null : Number(b));
    } catch { /* empty */ }
    setPoints(getPoints());
    setShop(loadShop());
    setScores(loadScores());
    const onPts = () => setPoints(getPoints());
    window.addEventListener('dbp-points-changed', onPts);
    return () => window.removeEventListener('dbp-points-changed', onPts);
  }, []);

  useEffect(() => {
    if (settings.quizDaily) setMode('daily');
  }, [settings.quizDaily]);

  function finish(finalScore) {
    setDone(true);
    if (finished) return;
    setFinished(true);
    recordQuizScore(finalScore, questions.length);
    setScores(loadScores());
    try {
      const prev = Number(localStorage.getItem('dbp-quiz-best') || 0);
      const nextBest = Math.max(prev, finalScore);
      localStorage.setItem('dbp-quiz-best', String(nextBest));
      setBest(nextBest);
      syncVisitorQuizBest(finalScore);
    } catch { /* best optional */ }
  }

  function choose(i) {
    if (picked !== null || !q) return;
    setPicked(i);
    if (i === q.answer) {
      const nextScore = score + 1;
      setScore(nextScore);
      addPoints(settings.pointsPerQuiz);
      syncVisitorPoints();
    }
  }

  function next() {
    if (idx + 1 >= questions.length) finish(score);
    else { setIdx(idx + 1); setPicked(null); setHiddenOpts([]); setNote(''); }
  }

  function useHint() {
    if (picked !== null) return;
    const s = loadShop();
    if ((s.hints || 0) <= 0) { setNote(t.quizNoHint); return; }
    const wrong = options.map((_, i) => i).filter((i) => i !== q.answer && !hiddenOpts.includes(i));
    if (!wrong.length) return;
    const remove = wrong[Math.floor(Math.random() * wrong.length)];
    const nextShop = { ...s, hints: s.hints - 1 };
    saveShop(nextShop);
    setShop(nextShop);
    setHiddenOpts([...hiddenOpts, remove]);
    setNote(t.quizHintUsed);
  }

  function useSkip() {
    const s = loadShop();
    if ((s.skips || 0) <= 0) { setNote(t.quizNoSkip); return; }
    const nextShop = { ...s, skips: s.skips - 1 };
    saveShop(nextShop);
    setShop(nextShop);
    if (idx + 1 >= questions.length) finish(score);
    else { setIdx(idx + 1); setPicked(null); setHiddenOpts([]); setNote(''); }
  }

  function restart(nextMode) {
    const m = nextMode || mode;
    setMode(m);
    setIdx(0); setPicked(null); setScore(0); setDone(false);
    setHiddenOpts([]); setNote(''); setFinished(false);
  }

  const title = quizTitleFor(points);

  return (
    <>
      <h1>{t.quizPageTitle}</h1>
      <p className="muted">{t.quizPageSub}</p>
      <p className="muted">
        {t.quizStreak}: <strong>{streak.streak} {t.quizDays}</strong>
        {' · '}{t.quizBest}: <strong>{best === null ? t.notPlayed : best}</strong>
        {' · '}{t.quizTitleLabel}: <strong>{pick(lang, title.bn, title.en)}</strong>
        {' · '}{t.points}: <strong>{points}</strong>
      </p>
      {settings.quizDaily && (
        <p>
          <button className={mode === 'daily' ? 'btn' : 'btn secondary'} type="button" onClick={() => restart('daily')}>{t.quizDailyTitle}</button>
          {' '}
          <button className={mode === 'full' ? 'btn' : 'btn secondary'} type="button" onClick={() => restart('full')}>{t.quizPageTitle}</button>
        </p>
      )}
      {done ? (
        <div className="card">
          <h2>{t.quizDone} {score} / {questions.length}</h2>
          <p>{score === questions.length ? t.quizPerfect : score >= Math.ceil(questions.length * 0.6) ? t.quizGood : t.quizRetry}</p>
          <p><button className="btn" type="button" onClick={() => restart()}>{t.playAgain}</button></p>
          <p><Link href="/posts" className="btn secondary">{t.readPostsBtn}</Link></p>
        </div>
      ) : q ? (
        <div className="card">
          <p className="muted">{fmt(t.questionOf, { n: idx + 1, m: questions.length, s: score })}</p>
          <h2>{pick(lang, q.qBn, q.qEn)}</h2>
          {options.map((opt, i) => (
            hiddenOpts.includes(i) ? null : (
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
            )
          ))}
          {picked === null && (
            <p>
              <button className="btn secondary" type="button" onClick={useHint}>{t.quizUseHint} ({shop.hints || 0})</button>
              {' '}
              <button className="btn secondary" type="button" onClick={useSkip}>{t.quizUseSkip} ({shop.skips || 0})</button>
            </p>
          )}
          {note && <p className="muted">{note}</p>}
          {picked !== null && (
            <>
              <p>{picked === q.answer ? t.correct : t.wrong}</p>
              {settings.quizShowExplain && <p>{pick(lang, q.explainBn, q.explainEn)}</p>}
              <p><button className="btn" type="button" onClick={next}>{idx + 1 >= questions.length ? t.seeResult : t.nextQ}</button></p>
            </>
          )}
        </div>
      ) : null}

      <h2>{t.quizLeaderboard}</h2>
      {scores.length === 0 ? (
        <p>{t.quizScoresEmpty}</p>
      ) : (
        <ul>
          {scores.map((s, i) => (
            <li key={i}>{s.date} — {s.score} / {s.total}</li>
          ))}
        </ul>
      )}
    </>
  );
}
