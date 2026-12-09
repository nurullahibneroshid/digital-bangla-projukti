'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { QUIZ, FACTS } from '../../lib/extra';
import { useLang } from '../../components/LanguageProvider';
import { pick, fmt } from '../../lib/i18n';
import { getPoints, addPoints, syncVisitorPoints, useSiteSettings } from '../../lib/settings';

const SIZE = 24;
const QUIZ_SQUARES = [3, 7, 11, 15, 19];
const FACT_SQUARES = [2, 6, 10, 14, 18, 22];
const AHEAD_SQUARES = { 5: 2, 13: 2 };
const BACK_SQUARES = { 9: 2, 17: 2 };
const FINISH = SIZE - 1;

function squareKind(pos) {
  if (pos === FINISH) return 'finish';
  if (QUIZ_SQUARES.includes(pos)) return 'quiz';
  if (FACT_SQUARES.includes(pos)) return 'fact';
  if (AHEAD_SQUARES[pos]) return 'ahead';
  if (BACK_SQUARES[pos]) return 'back';
  return 'plain';
}

export default function BoardPage() {
  const { lang, t } = useLang();
  const settings = useSiteSettings();
  const [pos, setPos] = useState(0);
  const [dice, setDice] = useState(null);
  const [earned, setEarned] = useState(0);
  const [points, setPoints] = useState(0);
  const [won, setWon] = useState(false);
  const [msg, setMsg] = useState('');
  const [fact, setFact] = useState(null);
  const [question, setQuestion] = useState(null);
  const [picked, setPicked] = useState(null);
  const [qNum, setQNum] = useState(0);

  useEffect(() => {
    setPoints(getPoints());
    const onPts = () => setPoints(getPoints());
    window.addEventListener('dbp-points-changed', onPts);
    return () => window.removeEventListener('dbp-points-changed', onPts);
  }, []);

  function award(n) {
    addPoints(n);
    syncVisitorPoints();
    setEarned((e) => e + n);
  }

  function land(nextPos) {
    const kind = squareKind(nextPos);
    if (kind === 'finish') {
      setWon(true);
      setMsg('');
      return;
    }
    if (kind === 'quiz') {
      const qq = QUIZ[(nextPos + qNum) % QUIZ.length];
      setQNum((n) => n + 1);
      setQuestion(qq);
      setPicked(null);
      setFact(null);
      setMsg(t.boardQuestion);
      return;
    }
    if (kind === 'fact') {
      setFact(FACTS[nextPos % FACTS.length]);
      setQuestion(null);
      setMsg(t.boardFact);
      return;
    }
    if (kind === 'ahead') {
      const jump = AHEAD_SQUARES[nextPos];
      const dest = Math.min(nextPos + jump, FINISH);
      setMsg(`${t.boardMove} +${jump}`);
      setFact(null);
      setQuestion(null);
      setPos(dest);
      if (dest === FINISH) setWon(true);
      return;
    }
    if (kind === 'back') {
      const jump = BACK_SQUARES[nextPos];
      const dest = Math.max(nextPos - jump, 0);
      setMsg(`${t.boardBack} -${jump}`);
      setFact(null);
      setQuestion(null);
      setPos(dest);
      return;
    }
    setFact(null);
    setQuestion(null);
    setMsg('');
  }

  function roll() {
    if (won || question) return;
    const d = 1 + Math.floor(Math.random() * 6);
    setDice(d);
    const dest = Math.min(pos + d, FINISH);
    setPos(dest);
    land(dest);
  }

  function answer(i) {
    if (picked !== null || !question) return;
    setPicked(i);
    if (i === question.answer) award(settings.pointsPerQuiz);
  }

  function restart() {
    setPos(0); setDice(null); setEarned(0); setWon(false);
    setMsg(''); setFact(null); setQuestion(null); setPicked(null);
  }

  const qOptions = question ? pick(lang, question.optionsBn, question.optionsEn) : [];

  return (
    <>
      <h1>{t.boardTitle}</h1>
      <p className="muted">{t.boardSub}</p>
      <p className="muted">{t.points}: <strong>{points}</strong></p>

      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
          {Array.from({ length: SIZE }, (_, i) => {
            const kind = squareKind(i);
            const here = i === pos;
            return (
              <div
                key={i}
                style={{
                  border: here ? '2px solid #0e9a8b' : '1px solid #ccc',
                  borderRadius: 8, padding: '10px 4px', textAlign: 'center',
                  background: here ? '#e6f7f4' : kind === 'quiz' ? '#fff3d6' : kind === 'fact' ? '#e8eefc' : kind === 'finish' ? '#d9f2d9' : 'transparent',
                }}
              >
                <strong>{i + 1}</strong>
                <div style={{ fontSize: 12 }}>
                  {kind === 'quiz' ? '?' : kind === 'fact' ? 'i' : kind === 'ahead' ? '→' : kind === 'back' ? '←' : kind === 'finish' ? '★' : '·'}
                </div>
                {here && <div style={{ fontSize: 11 }}>{t.boardYouAreHere}</div>}
              </div>
            );
          })}
        </div>
        <p>
          <button className="btn" type="button" onClick={roll} disabled={won || Boolean(question)}>
            {t.boardRoll}{dice !== null ? ` — ${dice}` : ''}
          </button>
          {' '}
          <button className="btn secondary" type="button" onClick={restart}>{t.boardRestart}</button>
        </p>
        {msg && <p>{msg}</p>}
        {won && (
          <div className="card">
            <h2>{fmt(t.boardWin, { n: earned })}</h2>
            <p><button className="btn" type="button" onClick={restart}>{t.boardRestart}</button></p>
            <p><Link href="/quiz">{t.playQuizBtn}</Link></p>
          </div>
        )}
        {fact && (
          <div className="card">
            <h3>{t.boardFact}</h3>
            <p>{pick(lang, fact.bn, fact.en)}</p>
          </div>
        )}
        {question && (
          <div className="card">
            <h3>{t.boardQuestion}</h3>
            <p><strong>{pick(lang, question.qBn, question.qEn)}</strong></p>
            {qOptions.map((opt, i) => (
              <p key={i}>
                <button
                  className="btn secondary"
                  type="button"
                  onClick={() => answer(i)}
                  disabled={picked !== null}
                  style={picked === i ? { background: i === question.answer ? '#0e9a8b' : '#c0392b', color: '#fff', borderColor: 'transparent' } : undefined}
                >
                  {opt}
                </button>
              </p>
            ))}
            {picked !== null && (
              <>
                <p>{picked === question.answer ? t.correct : t.wrong}</p>
                {settings.quizShowExplain && <p>{pick(lang, question.explainBn, question.explainEn)}</p>}
                <p><button className="btn" type="button" onClick={() => { setQuestion(null); setPicked(null); setMsg(''); }}>{t.boardRoll}</button></p>
              </>
            )}
          </div>
        )}
      </div>
    </>
  );
}
