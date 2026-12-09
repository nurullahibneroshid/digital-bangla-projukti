'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useLang } from '../../components/LanguageProvider';
import { leaderboard } from '../../lib/settings';

export default function LeaderboardPage() {
  const { t } = useLang();
  const [rows, setRows] = useState([]);

  useEffect(() => {
    setRows(leaderboard());
  }, []);

  return (
    <>
      <h1>{t.leaderboardTitle}</h1>
      <p className="muted">{t.leaderboardSub}</p>
      {rows.length === 0 ? (
        <p>{t.leaderboardEmpty}</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>{t.leaderboardRank}</th>
              <th>{t.leaderboardVisitor}</th>
              <th>{t.leaderboardPoints}</th>
              <th>{t.leaderboardQuiz}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((a, i) => (
              <tr key={a.id}>
                <td>{i + 1}</td>
                <td><Link href={`/u/${encodeURIComponent(a.name)}`}>{a.name}</Link></td>
                <td>{a.points || 0}</td>
                <td>{a.quizBest || 0}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </>
  );
}
